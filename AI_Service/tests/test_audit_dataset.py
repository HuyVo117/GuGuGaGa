import json
import tempfile
import unittest
from contextlib import redirect_stdout
from io import StringIO
from pathlib import Path

from PIL import Image

from audit_dataset import SPLITS, audit_dataset, main
from food_labels import CLASSES


def make_dataset(root):
    for split_index, split in enumerate(SPLITS):
        for label_index, label in enumerate(CLASSES):
            path = root / split / label / "sample.PNG"
            path.parent.mkdir(parents=True)
            with Image.new("RGB", (16, 12), (split_index, label_index, 0)) as image:
                image.save(path)


class DatasetAuditTests(unittest.TestCase):
    def setUp(self):
        directory = tempfile.TemporaryDirectory()
        self.addCleanup(directory.cleanup)
        self.root = Path(directory.name) / "dataset"
        make_dataset(self.root)

    def test_clean_dataset_produces_reusable_json(self):
        output = self.root.parent / "reports" / "audit.json"
        with redirect_stdout(StringIO()):
            self.assertEqual(main(["--data-dir", str(self.root), "--out", str(output)]), 0)
        report = json.loads(output.read_text())
        self.assertEqual(report["issues"], [])
        self.assertEqual(report["splits"]["test"]["images_per_class"], dict.fromkeys(CLASSES, 1))

    def test_reports_corruption_and_cross_split_duplicates(self):
        label = CLASSES[0]
        train = self.root / "train" / label / "sample.PNG"
        (self.root / "test" / label / "sample.PNG").write_bytes(train.read_bytes())
        (self.root / "val" / label / "sample.PNG").write_bytes(b"not an image")
        report = audit_dataset(self.root)
        self.assertEqual(report["issues"], [
            {"type": "unreadable_image", "path": f"val/{label}/sample.PNG"},
            {"type": "cross_split_duplicate", "path": f"test/{label}/sample.PNG",
             "matches": f"train/{label}/sample.PNG"},
        ])
        with redirect_stdout(StringIO()):
            self.assertEqual(main(["--data-dir", str(self.root)]), 1)

    def test_reports_missing_and_empty_class_folders(self):
        missing = self.root / "train" / CLASSES[0]
        (missing / "sample.PNG").unlink()
        missing.rmdir()
        (self.root / "train" / CLASSES[1] / "sample.PNG").unlink()
        (self.root / "train" / "Typo").mkdir()
        issues = audit_dataset(self.root, ("train",))["issues"]
        self.assertEqual({(item["type"], item["path"]) for item in issues}, {
            ("missing_class", f"train/{CLASSES[0]}"),
            ("empty_class", f"train/{CLASSES[1]}"),
            ("unexpected_class", "train/Typo"),
            ("empty_class", "train/Typo"),
        })

    def test_does_not_follow_a_symlink_loop(self):
        directory = self.root / "train" / CLASSES[0]
        (directory / "loop").symlink_to(directory, target_is_directory=True)
        report = audit_dataset(self.root, ("train",))
        self.assertEqual(report["issues"], [{"type": "symlink", "path": f"train/{CLASSES[0]}/loop"}])
