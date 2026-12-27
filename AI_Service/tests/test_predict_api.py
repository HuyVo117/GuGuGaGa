import importlib
import io
import os
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

import torch
from PIL import Image

from food_labels import CLASSES
from model_pipeline import build_food_classifier


class PredictionApiTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        work = tempfile.TemporaryDirectory()
        cls.addClassCleanup(work.cleanup)
        missing = Path(work.name) / "missing.pth"
        with patch.dict(os.environ, {"AI_MODEL_PATH": str(missing), "AI_ALLOW_IMAGENET_FALLBACK": "0"}):
            cls.service = importlib.import_module("app")
        cls.client = cls.service.app.test_client()

    def post(self, data, filename):
        return self.client.post("/predict", data={"image": (io.BytesIO(data), filename)})

    def test_missing_or_unreadable_upload_returns_json_400(self):
        broken = io.BytesIO()
        Image.new("RGB", (32, 24)).save(broken, "PNG")
        for response in [
            self.client.post("/predict"),
            self.post(b"", ""),
            self.post(b"a PDF or other unsupported file", "image.jpg"),
            self.post(broken.getvalue()[:24], "broken.png"),
        ]:
            self.assertEqual(response.status_code, 400)
            self.assertIs(response.json["success"], False)

    def test_large_upload_returns_json_413(self):
        response = self.client.post(
            "/predict", data=b"x" * (6 * 1024 * 1024 + 1),
            content_type="multipart/form-data; boundary=test",
        )
        self.assertEqual(response.status_code, 413)
        self.assertIs(response.json["success"], False)

    def test_valid_image_is_unavailable_without_a_model(self):
        response = self.client.get("/health")
        self.assertEqual(response.status_code, 503)
        self.assertIsNone(response.json["model"])
        stream = io.BytesIO()
        Image.new("RGB", (24, 32)).save(stream, "PNG")
        self.assertEqual(self.post(stream.getvalue(), "image.png").status_code, 503)

    def test_local_state_dict_serves_the_existing_prediction_contract(self):
        with tempfile.TemporaryDirectory() as directory:
            checkpoint = Path(directory) / "test.pth"
            model = build_food_classifier()
            with torch.no_grad():
                model.classifier[1].weight.zero_()
                model.classifier[1].bias.copy_(torch.arange(len(CLASSES)))
            torch.save(model.state_dict(), checkpoint)
            with (
                patch.object(self.service, "model_path", checkpoint),
                patch.object(self.service, "custom_model", None),
            ):
                self.service.init_models()
                self.assertEqual(self.client.get("/health").json["model"], "custom")
                image = io.BytesIO()
                Image.new("RGB", (32, 24)).save(image, "JPEG")
                response = self.post(image.getvalue(), "image.jpg")
        self.assertEqual(response.status_code, 200)
        self.assertIs(response.json["success"], True)
        self.assertEqual(response.json["raw_class"], "Xoi xeo")
        self.assertEqual(response.json["class_name"], "Xôi Xéo")
        self.assertGreater(response.json["confidence"], 0)
        self.assertEqual([entry["class"] for entry in response.json["top3"]], list(reversed(CLASSES[-3:])))
