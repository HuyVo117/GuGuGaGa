"""
Đánh giá mô hình food_classifier.pth trên tập kiểm thử (test set) — tạo bằng chứng cho
tiêu chí nghiệm thu WBS 1.6.2 (Top-1 >= 80%, Top-3 >= 92%, latency CPU <= 500ms/ảnh).

Cách dùng:
    python evaluate.py --data-dir <dataset> [--split test] [--weights models/food_classifier.pth]

<dataset>/<split>/ phải có cấu trúc ImageFolder (mỗi lớp một thư mục, cùng thứ tự với train).
Kết quả được ghi ra models/eval_report.json để đưa vào báo cáo.
"""
import argparse
import hashlib
import json
import math
import os
import platform
import time
from datetime import datetime, timezone
from pathlib import Path

import torch
from torchvision import datasets

from food_labels import require_food_labels
from report_io import write_json
from model_pipeline import DEFAULT_CHECKPOINT, inference_transform, load_food_classifier


def parse_args(argv=None):
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--data-dir", required=True, type=Path)
    parser.add_argument("--split", default="test")
    parser.add_argument("--weights", type=Path, default=DEFAULT_CHECKPOINT)
    parser.add_argument("--out", type=Path, default=DEFAULT_CHECKPOINT.with_name("eval_report.json"))
    parser.add_argument("--warmup", type=int, default=3, help="Unmeasured CPU passes (default: 3)")
    parser.add_argument("--strict", action="store_true", help="Exit with status 1 if an acceptance threshold fails")
    args = parser.parse_args(argv)
    if args.warmup < 0:
        parser.error("--warmup must be zero or greater")
    if args.split in {"", ".", ".."} or Path(args.split).name != args.split:
        parser.error("--split must be the name of one folder")
    if not (args.data_dir / args.split).is_dir():
        parser.error(f"Dataset split not found: {args.data_dir / args.split}")
    if not args.weights.is_file():
        parser.error(f"Checkpoint not found: {args.weights}")
    if args.out.resolve() == args.weights.resolve() or (
        args.out.exists() and args.out.samefile(args.weights)
    ):
        parser.error("--out cannot point to the checkpoint")
    return args


def main(argv=None):
    args = parse_args(argv)
    device = torch.device("cpu")  # đo latency trên CPU theo tiêu chí nghiệm thu
    dataset = datasets.ImageFolder(args.data_dir / args.split, inference_transform())
    require_food_labels(dataset.classes, args.split)
    with args.weights.open("rb") as checkpoint:
        weights_sha256 = hashlib.file_digest(checkpoint, "sha256").hexdigest()
        weight_bytes = os.fstat(checkpoint.fileno()).st_size
        checkpoint.seek(0)
        model = load_food_classifier(checkpoint, device)

    top1 = top3 = 0
    latencies = []
    per_class = {c: {"images": 0, "top1_correct": 0, "top3_correct": 0} for c in dataset.classes}
    with torch.inference_mode():
        for index, (img, label) in enumerate(dataset):
            batch = img.unsqueeze(0)
            if index == 0:
                for _ in range(args.warmup):
                    model(batch)
            start = time.perf_counter()
            logits = model(batch)
            latencies.append((time.perf_counter() - start) * 1000)
            top = logits.topk(3, dim=1).indices[0].tolist()
            cls = dataset.classes[label]
            per_class[cls]["images"] += 1
            if top[0] == label:
                top1 += 1
                per_class[cls]["top1_correct"] += 1
            if label in top:
                top3 += 1
                per_class[cls]["top3_correct"] += 1

    n = len(dataset)
    latencies.sort()
    latency_p95 = latencies[math.ceil(0.95 * n) - 1]
    report = {
        "evaluated_at": datetime.now(timezone.utc).isoformat(),
        "weights": str(args.weights),
        "weights_size_mb": round(weight_bytes / 1e6, 2),
        "weights_sha256": weights_sha256,
        "split": args.split,
        "num_images": n,
        "environment": {"machine": platform.machine(), "torch": torch.__version__, "threads": torch.get_num_threads()},
        "top1_accuracy": round(top1 / n, 4),
        "top3_accuracy": round(top3 / n, 4),
        "latency_ms_cpu": {
            "scope": "model_forward_only",
            "batch_size": 1,
            "warmup_passes": args.warmup,
            "mean": round(sum(latencies) / n, 1),
            "p95": round(latency_p95, 1),
        },
        "per_class_top1": {
            name: round(stats["top1_correct"] / stats["images"], 4)
            for name, stats in per_class.items()
        },
        "per_class_counts": per_class,
        "acceptance": {
            "top1_ge_80": top1 / n >= 0.80,
            "top3_ge_92": top3 / n >= 0.92,
            "size_le_15mb": weight_bytes <= 15e6,
            "latency_p95_le_500ms": latency_p95 <= 500,
        },
    }
    write_json(args.out, report)
    print(json.dumps({k: v for k, v in report.items() if k not in {"per_class_top1", "per_class_counts"}}, ensure_ascii=False, indent=2))
    return int(args.strict and not all(report["acceptance"].values()))


if __name__ == "__main__":
    raise SystemExit(main())
