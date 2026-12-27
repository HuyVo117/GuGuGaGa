import hashlib
import json
import tempfile
import unittest
from contextlib import redirect_stdout, redirect_stderr
from io import StringIO
from pathlib import Path

from PIL import Image
import torch

from evaluate import main
from food_labels import CLASSES
from model_pipeline import build_food_classifier


class EvaluationTests(unittest.TestCase):
    def test_report_counts_thresholds_and_checkpoint_fingerprint(self):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            for label in CLASSES:
                path = root / "test" / label / "image.png"
                path.parent.mkdir(parents=True)
                Image.new("RGB", (32, 24)).save(path)
            model = build_food_classifier()
            with torch.no_grad():
                model.classifier[1].weight.zero_()
                model.classifier[1].bias.copy_(torch.arange(len(CLASSES)))
            weights = root / "fixture.pth"
            output = root / "reports" / "result.json"
            torch.save(model.state_dict(), weights)
            args = ["--data-dir", str(root), "--weights", str(weights)]

            with redirect_stdout(StringIO()):
                result = main([*args, "--out", str(output), "--warmup", "1", "--strict"])
            report = json.loads(output.read_text())
            self.assertEqual(result, 1)
            self.assertEqual(report["num_images"], len(CLASSES))
            self.assertEqual(report["top1_accuracy"], round(1 / len(CLASSES), 4))
            self.assertEqual(report["top3_accuracy"], round(3 / len(CLASSES), 4))
            self.assertEqual(report["weights_sha256"], hashlib.sha256(weights.read_bytes()).hexdigest())
            self.assertEqual(report["latency_ms_cpu"]["scope"], "model_forward_only")
            self.assertEqual(report["per_class_counts"][CLASSES[-1]], {
                "images": 1, "top1_correct": 1, "top3_correct": 1,
            })
            self.assertFalse(report["acceptance"]["top1_ge_80"])
            with redirect_stderr(StringIO()), self.assertRaisesRegex(SystemExit, "2"):
                main([*args, "--out", str(weights)])

            # A renamed directory must fail even if the number of classes is unchanged.
            (root / "test" / CLASSES[0]).rename(root / "test" / "Wrong label")
            with self.assertRaisesRegex(ValueError, "missing: Banh beo"):
                main([*args, "--out", str(output)])
