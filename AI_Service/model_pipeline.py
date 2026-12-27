"""Shared MobileNetV2 architecture and inference preprocessing."""

from pathlib import Path

import torch
from torch import nn
from torchvision import transforms
from torchvision.models import mobilenet_v2

from food_labels import CLASSES

DEFAULT_CHECKPOINT = Path(__file__).resolve().parent / "models" / "food_classifier.pth"


def build_food_classifier(weights=None):
    model = mobilenet_v2(weights=weights)
    num_features = model.classifier[1].in_features
    model.classifier = nn.Sequential(
        nn.Dropout(p=0.3),
        nn.Linear(num_features, len(CLASSES)),
    )
    return model


def inference_transform():
    return transforms.Compose([
        transforms.Resize(256),
        transforms.CenterCrop(224),
        transforms.ToTensor(),
        transforms.Normalize([0.485, 0.456, 0.406], [0.229, 0.224, 0.225]),
    ])



def load_food_classifier(checkpoint, device):
    model = build_food_classifier()
    state_dict = torch.load(checkpoint, map_location="cpu", weights_only=True)
    model.load_state_dict(state_dict)
    return model.to(device).eval()
