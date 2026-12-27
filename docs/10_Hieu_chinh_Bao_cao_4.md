# HIỆU CHỈNH BÁO CÁO 4 — FINAL REPORT & EVIDENCE PACKAGE (BẢN PDF 28 TRANG)

**Dự án:** GuGuGaGa · **Đối chiếu ngày:** 23/11/2026 · **Nguồn đối chiếu:** GitHub API, `git log` của nhánh `main`, mã nguồn và kết quả chạy thật.

Tài liệu này liệt kê các chỗ trong bản PDF cần sửa. Chia làm ba mức:
- **A. Sai sự thật:** báo cáo nói khác với dữ liệu kiểm chứng được. Phải sửa trước khi nộp.
- **B. Số liệu cũ:** đúng vào 15/11 nhưng nay đã khác.
- **C. Nội dung cần bổ sung.**

---

## A. SAI SỰ THẬT (BẮT BUỘC SỬA)

| # | Vị trí (trang) | Báo cáo đang ghi | Thực tế kiểm chứng | Nội dung sửa đề xuất |
|:-:|:---|:---|:---|:---|
| A1 | Bìa (tr.1), dòng "Giai đoạn QTDA" | "24/08/2026 (lập repo & khung quản trị) → 16/11/2026" | GitHub: repo tạo **09/11/2026** (`created_at: 2026-11-09`) | "Sản phẩm kế thừa từ ĐACN1 (bắt đầu từ 24/08/2026, theo nhóm; bằng chứng: issue #32). Repo QTDA tạo 09/11/2026. Giai đoạn QTDA: 09/11/2026 → ngày bảo vệ." |
| A2 | Mục 1.3 (tr.3) | "thiết lập khung quản trị … từ ngày 24/08/2026 trên kho GuGuGaGa-F-B" | Như A1: repo không tồn tại trước 09/11 | "Sản phẩm kỹ thuật kế thừa từ ĐACN1 (từ 24/08/2026). Kho GuGuGaGa-F-B và khung quản trị dự án được lập từ 09/11/2026 và tái cấu trúc ngày 14/11/2026." |
| A3 | Mục A của Evidence (tr.12), dòng "Ngày tạo repo" | "24/08/2026" | 09/11/2026 | "09/11/2026 (GitHub `created_at`). Mốc 24/08/2026 là ngày bắt đầu sản phẩm trong ĐACN1, chưa có bằng chứng gốc (issue #32)." Dòng này cũng đang **mâu thuẫn** với các dòng ngay bên dưới (commit trước 09/11 là lịch sử được tổ chức lại). |
| A4 | Mục 5.1 (tr.8), gạch đầu dòng "Tuân thủ DoD" | "kích hoạt quy tắc bảo vệ nhánh (Branch Protection) yêu cầu ít nhất 1 lượt duyệt" | GitHub trả **"Branch not protected"** cho `main`. Issue #30 vẫn mở. Từ 15/11 đến 23/11 có thêm PR #51–#56 vào `main`, đều do tác giả tự merge, không có review | "Branch protection **chưa được bật** (issue #30). Các PR #26, #43, #44, #51–#56 đều được tác giả tự merge vào `main`, không có reviewer; đây là sai lệch so với Definition of Done và được ghi nhận ở rủi ro R19." |
| A5 | Mục 2.2 (tr.4), cột "Tỷ lệ đóng góp" | "Đóng góp: 25%" cho cả 4 người | Số commit trên `main` (23/11): JunCodera1 **67** (gồm 9 commit mang tên hiển thị "ティエン" của cùng tài khoản), HuyVo117 19, MinhELY1402 14, giabaoqh 10 | Bỏ các tỷ lệ 25%. Thay bằng: "Số commit trên `main` tính đến 23/11/2026: Tiến 67, Huy 19, Minh 14, Bảo 10. Số commit không phản ánh hết đóng góp; các phần không thể hiện bằng commit (UAT, báo cáo, họp, thiết kế) ghi theo phân công, kèm bằng chứng: **[CẦN BỔ SUNG: tin nhắn, biên bản, file có người soạn]**." |
| A6 | Ghi chú kiểm toán (tr.5) | "Tiến đã thực hiện 14 commit … hợp nhất 3 PR (#26, #43, #44)" | Đó là số liệu 15/11. Nay Tiến có 67 commit và 9 PR (#26, #43, #44, #51–#56) | Cập nhật số liệu như bên trái; giữ câu khai báo hỗ trợ của AI (xem A14). |
| A7 | Mục 1.2 (tr.2, dòng Shipper), mục 3.3 (tr.6, gói 1.4.2) | "tiếp nhận đơn chống tranh chấp (Optimistic Locking)" | Trước 22/11, server **đọc rồi ghi, không có giao dịch**, hai người bấm cùng lúc có thể cùng nhận. Đã sửa bằng giao dịch Firestore ngày 22/11 | "Nhận đơn bằng giao dịch Firestore (từ 22/11/2026). Đã kiểm chứng: 3 tài xế bấm đồng thời, một người nhận được, hai người nhận thông báo đã có tài xế." |
| A8 | Rủi ro R02 (tr.9) | "Firestore Transaction và Optimistic Locking kiểm tra trạng thái PENDING" | Điều kiện thật là đơn `ACCEPTED`, chưa có tài xế, cùng chi nhánh với tài xế | "Nhận đơn bằng giao dịch Firestore: chỉ nhận được đơn đã được cửa hàng xác nhận (ACCEPTED), chưa có tài xế, cùng chi nhánh. Kiểm chứng 22/11/2026." |
| A9 | Mục 3.3 dòng 1.4.2/1.4.4 (tr.6), mục 1.2 (tr.2), bảng UAT-07 (tr.10) | "Bắt buộc xác nhận **checkbox thu đủ tiền** trước khi hoàn tất đơn COD"; "Đã triển khai hộp kiểm xác nhận" | App tài xế **không có checkbox** này. Màn đơn chỉ hiện "Thu tiền mặt: Xđ" (đơn COD) hoặc "Đã thanh toán, không thu tiền", và nút "Xác nhận giao" | **Phải chọn một trong hai:** (a) sửa báo cáo: "App hiển thị rõ số tiền cần thu hoặc đã thanh toán trước khi nhận đơn; nút Xác nhận giao hoàn tất đơn" và hạ UAT-07 xuống "đã thử một phần"; (b) làm tính năng checkbox rồi giữ nguyên câu cũ. Đề xuất (a) nếu không đủ thời gian. |
| A10 | Mục 7.1 (tr.10), dòng mở đầu và cột "Trạng thái thực tế" | "7 kịch bản đã được kiểm thử thông suốt…"; UAT-07 "Đã triển khai…" | Trang 27 (biên bản UAT) ghi **"CHƯA THỰC HIỆN"**. Hai trang mâu thuẫn nhau | Thống nhất: "UAT chính thức có chữ ký **chưa thực hiện**. Nhóm đã chạy thử nội bộ ngày 22–23/11/2026 trên điện thoại thật: UAT-03 (đặt đơn, tính đúng tổng 70.000đ), UAT-05 (admin thấy đơn mới, tự làm mới 10 giây, **không có chuông**), UAT-06 (tài xế nhận đơn, có bản đồ và tuyến đường), UAT-07 (giao xong, **không có checkbox**). UAT-01, 02, 04 chưa thử lại trong đợt này." |
| A11 | Mục 3.1 (tr.5), mục Out-of-Scope | "Tích hợp cổng thanh toán thẻ quốc tế (Visa/Mastercard) đã được loại khỏi phạm vi" | Từ CR-02 (16–22/11) app có thanh toán thẻ/QR ngay trong app, nhưng là **cổng mô phỏng**, không có tiền thật | Chuyển sang In-Scope: "Thanh toán thẻ Visa/Master và mã QR ngay trong app qua **cổng mô phỏng** (CR-02), chỉ nhận thẻ test, không xử lý tiền thật." Out-of-Scope: "Xử lý thẻ quốc tế thật." |
| A12 | Mục 5.2 và mục D.1 (tr.8, 17) | "Backend … **22/22** PASS" | Hiện **80/80** test backend (23/11), app khách 11/11, app tài xế 1 test | Cập nhật số: "Backend 80/80 pass (npm test, 23/11/2026); app khách 11/11; app tài xế 1/1." |
| A13 | Nhiều chỗ nhắc "Cloudflare Tunnel" (tr.3 bảng SMART, tr.8, tr.9 R11) | Server demo qua Cloudflare Tunnel, link đổi mỗi lần | Từ 22/11 chạy bằng **Tailscale Funnel** (link cố định), service tự chạy | Sửa thành: "Tailscale Funnel (link HTTPS cố định)". R11: ghi thêm "xảy ra lần 2 ngày 22/11 khi chuyển service, mất khoảng 14 đơn thử; đã sửa bằng lưu dữ liệu chủ động và định kỳ 5 phút". |
| A14 | Mục A của Evidence (tr.12), dòng "Hỗ trợ của AI" | "Các commit từ 14/11 có dòng `Co-Authored-By: Claude`" | Đến 22/11 có 28 commit trên `main` mang dòng này. Các commit từ 23/11 trở đi không còn dòng này | **Giữ nội dung khai báo, chỉ cập nhật:** "Nhóm dùng trợ lý AI (Claude Code) để sửa lỗi, viết test, tài liệu và báo cáo; nội dung được thành viên kiểm tra. Các commit đến 22/11 có dòng đồng tác giả; từ 23/11 dòng này không còn nhưng việc sử dụng AI vẫn được khai báo tại đây." Không nên bỏ phần khai báo này. |
| A15 | Mục 1.2 dòng 5 (tr.2), UAT-01 (tr.10) | AI nhận diện món bằng mô hình MobileNetV2 | Từ 16/11, nhận diện món trong app khách do **Gemini Vision** qua backend. Mô hình PyTorch chưa được host và độ chính xác chưa đo (issue #34) | Ghi rõ: "Nhận diện món bằng Gemini Vision qua backend. Mô hình PyTorch MobileNetV2 đã huấn luyện nhưng chưa host; độ chính xác Top-1 chưa đo (issue #34)." |

---

## B. SỐ LIỆU VÀ TRẠNG THÁI CŨ CẦN CẬP NHẬT

| Vị trí | Hiện ghi | Cập nhật thành |
|:---|:---|:---|
| Bìa (tr.1), dòng "Bản phát hành" | "v1.1.0-beta (15/11/2026 — 2 APK)" | "v1.1.0-beta, cập nhật 23/11/2026: APK Khách hàng bản 10, APK Tài xế bản 8, kèm `SHA256SUMS.txt`" |
| Evidence (tr.12) | "Cập nhật: 15/11/2026" | "Cập nhật: 23/11/2026" |
| Mục C.1 (tr.16), bảng PR | Chỉ có #26, #43, #44 | Thêm #51–#56 vào `main` ngày 22–23/11, đều **không có review** (R19). CI: các lần chạy trên `main` ngày 22–23/11 đều thành công |
| Mục C.4 (tr.17) | Tag ở commit `0ac8f9d`, chưa phải build cuối | **Vẫn đúng:** tag chưa được dời. APK trên release đã là bản mới nhất |
| Mục 5.1, 6.1 | R01–R06, R10, R11 | Xem mục C bên dưới (thêm R13–R21) |
| Báo cáo 5 (tr.15) | "Slide bảo vệ (11 slide)", "Slide 11" là demo | **12 slide**, demo là slide 12. Nếu môn yêu cầu 8–10 slide thì cần rút gọn |
| Bảng mini-sprint (tr.7) | QTDA-B ghi mục tiêu chung | Ghi thêm các việc đã làm ngày 22–23/11: ổn định luồng đơn, siết bảo mật thanh toán, điều phối tài xế, quay video demo |
| Mục 6.2 / CR | Chỉ có CR-01 | Thêm CR-02 (thanh toán thẻ/QR mô phỏng) và CR-03 (cửa hàng xác nhận đơn, khách tự hủy, điều phối tài xế). Cả hai chưa có chữ ký CCB |

---

## C. NỘI DUNG CẦN BỔ SUNG VÀO BÁO CÁO

**C1. Rủi ro mới (thêm vào bảng 6.1, chi tiết ở `docs/04_Risk_Register_Evolution.md`):**

| Mã | Rủi ro | P×I (trước → sau) | Trạng thái |
|:-:|:---|:-:|:-:|
| R13 | Khách tự đánh dấu đơn "đã thanh toán" bằng `check-payment?force=true` (**đã xảy ra, phát hiện 23/11**) | 20 → 5 | Đã xử lý |
| R14 | Chuyển trạng thái đơn sai (nhảy cóc, "Đang giao" không có tài xế, xác nhận đơn chưa trả) | 16 → 4 | Đã xử lý |
| R15 | Cổng thanh toán mô phỏng bị hiểu nhầm là tiền thật | 10 | Chấp nhận, đã công bố |
| R16 | Đơn online bỏ dở nằm mãi | 8 → 2 | Đã xử lý (tự hủy sau 30 phút) |
| R17 | Hủy đơn đã trả tiền không tự hoàn tiền | 9 | Chấp nhận |
| R18 | Đăng nhập không giới hạn lần sai; mật khẩu mẫu `123456` | 12 | **Chưa xử lý** |
| R19 | PR tự merge, chưa có review | 12 | **Chưa xử lý** |
| R20 | Trang admin không hiển thị thông báo (thiếu `<Toaster />`) | 10 → 2 | Đã xử lý |
| R21 | App khách giữ địa chỉ server cũ, danh sách đơn không tự làm mới | 9 | **Chưa xử lý** |

**C2. Kiểm thử 22–23/11/2026 (thêm vào mục 5.2):**
- Backend 80/80 test; app khách 11/11.
- Thử trên điện thoại thật (Sony SO-51A, Android 12) cùng trang admin trên Chromium; quay video demo 2 phút 33 giây. Luồng: khách đặt và thanh toán thẻ test (OTP) → admin thử xác nhận đơn chưa trả (bị từ chối) rồi đơn đã trả (thành công) → tài xế nhận và giao → khách xem đơn đã giao.
- Lỗi tìm thấy khi quay: admin không hiển thị thông báo (đã sửa); app khách giữ địa chỉ server cũ và không tự làm mới danh sách (chưa sửa).

**C3. Bài học mới (thêm vào mục 7.2):** "Test cũ chỉ kiểm tra luồng đúng. Các lỗ hổng R13 và R14 chỉ lộ ra khi nhóm chủ động thử trường hợp xấu: người khác gọi API, đi sai thứ tự trạng thái, tắt chế độ demo."

---

## D. NHỮNG ĐIỂM ĐÃ ĐỐI CHIẾU VÀ ĐÚNG

- Các số liệu WBS/MoSCoW (27 gói, 1.480 giờ, Must 62,2%) và PERT (75 → 60 ngày) khớp với `docs/03` và tài liệu tính.
- CR-01 mô tả đúng endpoint `check-payment` và polling 5 giây. **Lưu ý:** cờ `force` mô tả ở CR-01 nay chỉ chạy ở chế độ demo (sửa ngày 23/11 vì lý do bảo mật, xem R13).
- Cấu trúc issue/milestone, các lần chạy CI thành công ngày 22–23/11 (xác nhận bằng `gh run list`).

---

## E. NHỮNG MỤC VẪN PHẢI ĐIỀN BẰNG SỰ THẬT (KHÔNG THỂ ĐIỀN GIÙM)

- Chữ ký Charter, CCB (CR-01, CR-02, CR-03) và biên bản UAT: chỉ điền sau khi họp và ký thật.
- Bằng chứng ĐACN1 (đề cương, báo cáo, GVHD) cho mốc 24/08/2026: issue #32.
- Số liệu EVM thật (issue #38) và độ chính xác AI (issue #34).
- Link video demo: tải file `~/Videos/GuGuGaGa-demo.mp4` lên Drive rồi dán link.
- Review thật cho PR #51–#56 từ thành viên khác (giải quyết R19).
