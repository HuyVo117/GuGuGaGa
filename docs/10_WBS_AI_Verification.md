# Bổ sung WBS — Kiểm chứng bộ phân loại món ăn

Bản bổ sung đề xuất cho các gói hiện có `1.6.1`–`1.6.3` và `1.7.1`. Các mã bên dưới là mã tác vụ cấp 4 phục vụ một PR, không làm thay đổi phạm vi MVP hay ước tính đã lập. Người phụ trách tác vụ đề xuất: `giabaoqh`.

| Mã tác vụ | Hạng mục | Tiêu chí nghiệm thu |
| --- | --- | --- |
| `1.6.1.1` | Kiểm tra bộ dữ liệu trước huấn luyện và đánh giá | Bộ kiểm tra báo lớp thiếu/thừa, ảnh lỗi và ảnh giống hệt nhau giữa các tập `train`, `val`, `test`. Chạy trên bộ ảnh giả lập mà không cần tải mô hình. |
| `1.6.2.1` | Đồng bộ pipeline huấn luyện, đánh giá và phục vụ | Ba nơi dùng cùng danh sách nhãn, cùng kiến trúc classifier và cùng tiền xử lý khi đánh giá. Có kiểm thử khả năng nạp `state_dict` tương thích. |
| `1.6.2.2` | Tạo bằng chứng đánh giá có thể lặp lại | Báo cáo chỉ rõ tập đánh giá, số ảnh, chỉ số Top-1/Top-3, phạm vi đo latency và kích thước checkpoint. Có tùy chọn cho script trả mã lỗi nếu không đạt ngưỡng. |
| `1.6.3.1` | Kiểm tra hợp đồng Flask `/predict` | Ảnh lỗi hoặc sai định dạng trả HTTP 400 dưới dạng JSON. Phản hồi thành công giữ các trường mà backend sử dụng. |
| `1.7.1.1` | Kiểm thử tự động phần AI | Kiểm thử chạy trên CPU, dùng dữ liệu tạo cục bộ, không cần dataset thật, checkpoint đã huấn luyện, Gemini hoặc Firestore. |

Tại thời điểm đối chiếu, repo có script đánh giá nhưng không kèm tập kiểm thử thực và checkpoint đã huấn luyện. Số đo nghiệm thu chất lượng cần bộ dữ liệu riêng của nhóm. Theo dõi ở [issue #34](https://github.com/MinhELY1402/GuGuGaGa-F-B/issues/34).

## Đối chiếu đầu ra và bằng chứng

| Mã tác vụ | Đầu ra trong repo | Bằng chứng cần có khi nghiệm thu |
| --- | --- | --- |
| `1.6.1.1` | [Bộ audit dữ liệu](../AI_Service/audit_dataset.py) | Chạy với dữ liệu nhóm và lưu `audit_report.json`. Giải quyết các lỗi được báo trước khi đo. |
| `1.6.2.1` | [Pipeline dùng chung](../AI_Service/model_pipeline.py) | Kiểm thử nạp checkpoint và phân loại thành công qua Flask; có thể chạy bằng trọng số mẫu. |
| `1.6.2.2` | [Script đánh giá](../AI_Service/evaluate.py) | Lưu `eval_report.json` từ checkpoint đã huấn luyện và tập `test` thật. Ghi rõ máy chạy đo. |
| `1.6.3.1` | [Kiểm thử Flask](../AI_Service/tests/test_predict_api.py) | Bài kiểm thử ảnh hỏng trả 400; ảnh hợp lệ trả tên lớp và độ tin cậy. Đo thời gian HTTP riêng nếu dùng để nghiệm thu API. |
| `1.7.1.1` | [CI](../.github/workflows/ci.yml) | Kết quả job `AI Verification (CPU)` trên pull request. |

Lệnh chạy và cách đọc báo cáo được mô tả trong [hướng dẫn AI](../AI_Service/README.md).
