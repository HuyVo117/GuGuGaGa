import os
import torch
from torchvision.models import mobilenet_v2, MobileNet_V2_Weights
from PIL import Image, ImageOps
from flask import Flask, request, jsonify
from werkzeug.exceptions import RequestEntityTooLarge

from food_labels import CLASSES
from model_pipeline import DEFAULT_CHECKPOINT, inference_transform, load_food_classifier

app = Flask(__name__)
# Backend accepts 5 MiB files; leave room for the multipart envelope.
app.config["MAX_CONTENT_LENGTH"] = 6 * 1024 * 1024


@app.errorhandler(RequestEntityTooLarge)
def image_too_large(_error):
    return jsonify({"success": False, "message": "Image request is too large"}), 413


DISPLAY_NAMES = {
    "Banh beo": "Bánh Bèo",
    "Banh bot loc": "Bánh Bột Lọc",
    "Banh can": "Bánh Căn",
    "Banh canh": "Bánh Canh",
    "Banh chung": "Bánh Chưng",
    "Banh cuon": "Bánh Cuốn",
    "Banh duc": "Bánh Đúc",
    "Banh gio": "Bánh Giò",
    "Banh khot": "Bánh Khọt",
    "Banh mi": "Bánh Mì",
    "Banh pia": "Bánh Pía",
    "Banh tet": "Bánh Tét",
    "Banh trang nuong": "Bánh Tráng Nướng",
    "Banh xeo": "Bánh Xèo",
    "Bun bo Hue": "Bún Bò Huế",
    "Bun dau mam tom": "Bún Đậu Mắm Tôm",
    "Bun mam": "Bún Mắm",
    "Bun rieu": "Bún Riêu",
    "Bun thit nuong": "Bún Thịt Nướng",
    "Ca kho to": "Cá Kho Tộ",
    "Canh chua": "Canh Chua",
    "Cao lau": "Cao Lầu",
    "Chao long": "Cháo Lòng",
    "Com tam": "Cơm Tấm",
    "Goi cuon": "Gỏi Cuốn",
    "Hu tieu": "Hủ Tiếu",
    "Mi quang": "Mỳ Quảng",
    "Nem chua": "Nem Chua",
    "Pho": "Phở",
    "Xoi xeo": "Xôi Xéo",
}

preprocess = inference_transform()

# Global state
device = torch.device("cuda:0" if torch.cuda.is_available() else "cpu")
custom_model = None
fallback_model = None
fallback_categories = None
model_path = os.environ.get("AI_MODEL_PATH") or DEFAULT_CHECKPOINT

def map_imagenet_to_menu(class_name):
    """
    Fallback mapper: Maps ImageNet classes to closest matching Vietnamese food categories
    """
    class_lower = class_name.lower()
    
    if any(k in class_lower for k in ["noodle", "spaghetti", "carbonara", "ramen"]):
        return "Phở", "Pho"
    if any(k in class_lower for k in ["bread", "bun", "sandwich", "bagel", "pretzel"]):
        return "Bánh Mì", "Banh mi"
    if any(k in class_lower for k in ["soup", "bowl", "consomme"]):
        return "Bún Bò Huế", "Bun bo Hue"
    if any(k in class_lower for k in ["rice", "plate", "fried rice"]):
        return "Cơm Tấm", "Com tam"
    if any(k in class_lower for k in ["pancake", "waffle", "crepe"]):
        return "Bánh Xèo", "Banh xeo"
    if any(k in class_lower for k in ["dumpling", "wonton"]):
        return "Bánh Cuốn", "Banh cuon"
    if any(k in class_lower for k in ["spring roll", "burrito", "wrap"]):
        return "Gỏi Cuốn", "Goi cuon"
    if any(k in class_lower for k in ["fish", "seafood"]):
        return "Cá Kho Tộ", "Ca kho to"
        
    return "Phở", "Pho"

def init_models():
    global custom_model, fallback_model, fallback_categories
    print(f"[*] Initializing AI Models. Device: {device}")
    
    # 1. Try to load custom trained model
    if os.path.exists(model_path):
        try:
            print(f"[*] Found custom model weights at {model_path}. Loading custom model...")
            custom_model = load_food_classifier(model_path, device)
            print(f"[+] Custom food classifier model loaded successfully! ({len(CLASSES)} classes)")
            return
        except Exception as e:
            print(f"[!] Error loading custom model: {e}")
            
    if os.environ.get("AI_ALLOW_IMAGENET_FALLBACK") == "0":
        app.logger.info("ImageNet fallback disabled")
        return

    # 2. Load Fallback ImageNet Model
    print("[*] Loading Fallback ImageNet model...")
    try:
        weights = MobileNet_V2_Weights.DEFAULT
        model = mobilenet_v2(weights=weights)
        model = model.to(device)
        model.eval()
        fallback_model = model
        fallback_categories = weights.meta["categories"]
        print("[+] Fallback ImageNet model loaded successfully!")
    except Exception as e:
        print(f"[!] Critical Error loading fallback model: {e}")

# Initialize models on import/startup
init_models()

@app.route("/health", methods=["GET"])
def health():
    model = "custom" if custom_model is not None else "imagenet" if fallback_model is not None else None
    return jsonify({
        "status": "healthy" if model else "unavailable",
        "custom_model_loaded": model == "custom",
        "model": model,
        "num_classes": len(CLASSES),
        "device": str(device),
    }), 200 if model else 503


@app.route("/predict", methods=["POST"])
def predict():
    if "image" not in request.files:
        return jsonify({"success": False, "message": "No image file provided"}), 400
        
    file = request.files["image"]
    if file.filename == "":
        return jsonify({"success": False, "message": "No image file provided"}), 400
        
    try:
        with Image.open(file.stream) as uploaded:
            image = ImageOps.exif_transpose(uploaded).convert("RGB")
    except (OSError, ValueError, Image.DecompressionBombError):
        return jsonify({"success": False, "message": "Invalid or unsupported image"}), 400

    if custom_model is None and fallback_model is None:
        return jsonify({"success": False, "message": "No models are loaded"}), 503

    try:
        tensor = preprocess(image).unsqueeze(0).to(device)
        
        predictor = custom_model if custom_model is not None else fallback_model
        with torch.inference_mode():
            probabilities = torch.softmax(predictor(tensor), dim=1)[0]
            confidence, class_idx = torch.max(probabilities, dim=0)

        if custom_model is not None:
            top3_prob, top3_idx = torch.topk(probabilities, 3)
            raw_class = CLASSES[class_idx.item()]
            display_name = DISPLAY_NAMES.get(raw_class, raw_class)
            conf_val = float(confidence.item())
            
            top3 = [
                {"class": CLASSES[idx.item()], "confidence": float(prob.item())}
                for prob, idx in zip(top3_prob, top3_idx)
            ]
            
            print(f"[Custom AI] Detected: {raw_class} ({conf_val:.2f}) | Top3: {top3}")
            return jsonify({
                "success": True,
                "raw_class": raw_class,
                "class_name": display_name,
                "confidence": conf_val,
                "top3": top3
            })
            
        else:
            imagenet_class = fallback_categories[class_idx.item()]
            display_name, raw_class = map_imagenet_to_menu(imagenet_class)
            conf_val = float(confidence.item())
            
            print(f"[Fallback AI] Detected: {imagenet_class} ({conf_val:.2f}) -> Mapped to: {raw_class}")
            return jsonify({
                "success": True,
                "raw_class": raw_class,
                "class_name": display_name,
                "confidence": conf_val
            })
            
    except Exception:
        app.logger.exception("Food prediction failed")
        return jsonify({"success": False, "message": "Food prediction failed"}), 500

if __name__ == "__main__":
    print("[*] Starting local AI Service on port 8000...")
    app.run(host="0.0.0.0", port=8000)
