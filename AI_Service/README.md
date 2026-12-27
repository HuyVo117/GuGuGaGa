# Kiểm tra bộ phân loại món ăn

Chạy các lệnh sau trong thư mục `AI_Service/`, với Python 3.12 và các thư viện trong `requirements.txt`.

## Kiểm tra bộ dữ liệu

Mỗi tập `train`, `val`, `test` chứa thư mục theo đúng 30 tên trong [food_labels.py](food_labels.py). Sau khi chuẩn bị bộ dữ liệu, chạy:

```bash
python audit_dataset.py --data-dir dataset --out models/audit_report.json
```

Audit báo lớp thiếu, lớp thừa, lớp rỗng, ảnh không đọc được, đường dẫn liên kết và ảnh giống hệt nhau giữa các tập. Phép so sánh SHA-256 tìm các bản sao có byte giống nhau. Ảnh đã đổi kích cỡ, nén lại hoặc cắt có thể cần kiểm tra bổ sung. Lệnh trả mã 1 nếu có lỗi. Dùng `--splits train val` khi chỉ muốn kiểm tra hai tập dùng để huấn luyện.

## Đo chất lượng của checkpoint

```bash
python evaluate.py --data-dir dataset --weights models/food_classifier.pth --strict
```

Dùng tập `test` độc lập với huấn luyện. Báo cáo mặc định là `models/eval_report.json`, gồm SHA-256 của trọng số, Top-1/Top-3, số mẫu từng lớp, kích thước mô hình và thời gian chạy CPU. Latency đo phần chạy mô hình với batch 1, sau ba lượt làm nóng mặc định. Để nghiệm thu thời gian phản hồi API, cần đo riêng qua HTTP vì số đo này chưa bao gồm giải mã ảnh hay truyền dữ liệu. `--strict` vẫn ghi báo cáo và trả mã 1 nếu có tiêu chí không đạt.

Để thử nghiệm mà giữ riêng trọng số đang phục vụ, chạy `python train.py --data_dir dataset --weights models/experiment.pth` và đánh giá bằng cách truyền cùng đường dẫn vào `--weights`.

## Chạy dịch vụ và kiểm thử

```bash
python app.py
python -m unittest discover -s tests -v
```

Dịch vụ đọc checkpoint mặc định từ `models/food_classifier.pth`. Dùng biến môi trường `AI_MODEL_PATH` để chọn checkpoint khác. ImageNet vẫn là chế độ dự phòng mặc định. Đặt `AI_ALLOW_IMAGENET_FALLBACK=0` khi chạy ngoại tuyến để tránh tải trọng số ImageNet. `GET /health` trả 503 khi cả hai mô hình đều chưa sẵn sàng. `POST /predict` nhận multipart với trường `image`, trả 400 cho file ảnh không đọc được và 413 nếu request vượt 6 MiB.

Bộ kiểm thử tạo ảnh và trọng số mẫu cục bộ để kiểm tra pipeline và hợp đồng API, không cần Gemini, Firestore hoặc dataset của nhóm. Dùng dataset và checkpoint thật để cung cấp [bằng chứng nghiệm thu WBS](../docs/10_WBS_AI_Verification.md).
