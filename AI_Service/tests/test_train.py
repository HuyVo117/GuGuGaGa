import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

import torch

from model_pipeline import build_food_classifier, load_food_classifier
from train import save_checkpoint


class TrainingCheckpointTests(unittest.TestCase):
    def test_interrupted_save_keeps_the_last_usable_checkpoint(self):
        with tempfile.TemporaryDirectory() as directory:
            path = Path(directory) / "food_classifier.pth"
            model = build_food_classifier()
            with torch.no_grad():
                model.classifier[1].bias.fill_(1)
            save_checkpoint(model, path)
            with torch.no_grad():
                model.classifier[1].bias.fill_(2)

            def interrupted_save(_state, stream):
                stream.write(b"partial")
                raise OSError("disk error")

            with patch("train.torch.save", side_effect=interrupted_save):
                with self.assertRaisesRegex(OSError, "disk error"):
                    save_checkpoint(model, path)
            restored = load_food_classifier(path, torch.device("cpu"))
            torch.testing.assert_close(
                restored.classifier[1].bias, torch.ones_like(restored.classifier[1].bias),
            )
            self.assertEqual(list(path.parent.iterdir()), [path])
