"""Check Vietnamese food ImageFolder splits without loading a model."""

import argparse
import hashlib
import json
import os
from pathlib import Path

from PIL import Image

from food_labels import CLASSES
from report_io import write_json

SPLITS = ("train", "val", "test")
# Match the extensions supported by torchvision.datasets.ImageFolder.
IMAGE_EXTENSIONS = {".jpg", ".jpeg", ".png", ".ppm", ".bmp", ".pgm", ".tif", ".tiff", ".webp"}


def image_paths(directory, root, issues):
    def report_walk_error(error):
        path = Path(error.filename).relative_to(root).as_posix()
        issues.append({"type": "unreadable_directory", "path": path})

    for folder, folders, files in os.walk(directory, onerror=report_walk_error):
        base = Path(folder)
        folders.sort()
        for name in folders[:]:
            path = base / name
            if path.is_symlink():
                issues.append({"type": "symlink", "path": path.relative_to(root).as_posix()})
                folders.remove(name)
        for name in sorted(files):
            path = base / name
            if path.suffix.lower() not in IMAGE_EXTENSIONS:
                continue
            if path.is_symlink():
                issues.append({"type": "symlink", "path": path.relative_to(root).as_posix()})
            elif path.is_file():
                yield path


def file_digest(path):
    with path.open("rb") as stream:
        return hashlib.file_digest(stream, "sha256").hexdigest()


def audit_dataset(root, splits=SPLITS):
    report = {"splits": {}, "issues": []}
    first_by_hash = {}
    for split in splits:
        directory = root / split
        counts = {}
        report["splits"][split] = {"images_per_class": counts}
        if directory.is_symlink():
            report["issues"].append({"type": "symlink", "path": split})
            continue
        if not directory.is_dir():
            report["issues"].append({"type": "missing_split", "path": split})
            continue

        try:
            entries = sorted(directory.iterdir())
        except OSError:
            report["issues"].append({"type": "unreadable_directory", "path": split})
            continue
        found = set()
        for path in entries:
            if path.is_symlink():
                report["issues"].append({"type": "symlink", "path": f"{split}/{path.name}"})
            elif path.is_dir():
                found.add(path.name)
        for label in sorted(set(CLASSES) - found):
            report["issues"].append({"type": "missing_class", "path": f"{split}/{label}"})
        for label in sorted(found - set(CLASSES)):
            report["issues"].append({"type": "unexpected_class", "path": f"{split}/{label}"})
        for label in sorted(found):
            counts[label] = 0
            for path in image_paths(directory / label, root, report["issues"]):
                counts[label] += 1
                relative = path.relative_to(root).as_posix()
                try:
                    digest = file_digest(path)
                    with Image.open(path) as image:
                        image.load()
                except (OSError, ValueError, Image.DecompressionBombError):
                    report["issues"].append({
                        "type": "unreadable_image", "path": relative,
                    })
                    continue
                first_split, first_path = first_by_hash.setdefault(digest, (split, relative))
                if first_split != split:
                    report["issues"].append({
                        "type": "cross_split_duplicate", "path": relative, "matches": first_path,
                    })
            if not counts[label]:
                report["issues"].append({"type": "empty_class", "path": f"{split}/{label}"})
    return report


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--data-dir", required=True, type=Path)
    parser.add_argument("--splits", nargs="+", choices=SPLITS, default=SPLITS)
    parser.add_argument("--out", type=Path, help="Optional JSON report path")
    args = parser.parse_args(argv)
    if len(set(args.splits)) != len(args.splits):
        parser.error("--splits cannot contain duplicate names")
    if not args.data_dir.is_dir():
        parser.error(f"Dataset directory does not exist: {args.data_dir}")
    report = audit_dataset(args.data_dir, args.splits)
    output = json.dumps(report, indent=2, ensure_ascii=False)
    if args.out:
        write_json(args.out, report)
    print(output)
    return int(bool(report["issues"]))


if __name__ == "__main__":
    raise SystemExit(main())
