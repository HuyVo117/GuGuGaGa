# CHƯƠNG 1: TỔNG QUAN DỰ ÁN & BỐI CẢNH NGHIỆP VỤ

## 1.1. Bối cảnh thực tế và Bài toán cốt lõi

Trong giai đoạn phát triển mạnh mẽ của thương mại điện tử ngành ẩm thực (F&B), các quán ăn quy mô vừa và nhỏ tại Việt Nam đối mặt với ba rào cản vận hành lớn:

- **Chi phí sàn trung gian cao:** Các nền tảng giao đồ ăn trung gian áp mức chiết khấu hoa hồng từ 20% đến 30% trên mỗi đơn hàng, làm xói mòn biên lợi nhuận của cơ sở kinh doanh.
- **Đối soát thanh toán thủ công:** Vào giờ cao điểm, nhân viên thu ngân phải kiểm tra thủ công từng giao dịch chuyển khoản ngân hàng qua ảnh chụp màn hình, dẫn tới sai sót, thất thoát doanh thu hoặc kéo dài thời gian chờ đợi của khách hàng.
- **Khó khăn trong tra cứu món ăn bằng hình ảnh:** Với người tiêu dùng và du khách, việc tìm chính xác tên các món ăn truyền thống Việt Nam (như Bánh bèo, Bún bò Huế, Mì Quảng...) chỉ qua hình ảnh thực tế gặp nhiều hạn chế trên các công cụ tìm kiếm văn bản thuần túy.

## 1.2. Giải pháp hệ sinh thái GuGuGaGa (5 phân hệ)

Nhóm thiết kế và phát triển hệ sinh thái GuGuGaGa gồm 5 phân hệ phần mềm liên thông dữ liệu:

| STT | Phân hệ phần mềm | Chức năng nghiệp vụ đã triển khai | Ngăn xếp công nghệ |
|:-:|:---|:---|:---|
| 1 | Backend API & Database | Xác thực JWT phân quyền 3 vai trò; quản lý thực đơn, chi nhánh, combo; giỏ hàng; vòng đời đơn hàng (mọi đơn chờ cửa hàng xác nhận, bảng chuyển trạng thái dùng chung); sinh mã VietQR động và đối soát qua Webhook Casso kết hợp Polling; cổng thanh toán thẻ/QR mô phỏng (CR-02). | Node.js, Express, Firebase Firestore, Cloudinary |
| 2 | Customer Mobile App | Đặt món theo chi nhánh, thanh toán COD, VietQR hoặc thẻ/QR mô phỏng ngay trong app; hủy đơn khi còn chờ xác nhận; thanh toán tiếp hoặc đổi phương thức cho đơn chưa trả; nhận diện món ăn qua camera (Gemini Vision), chatbot Gemini tư vấn thực đơn; theo dõi đơn hàng. | Flutter (Dart), Mapbox / OpenStreetMap |
| 3 | Shipper Mobile App | Xem món cần giao và tiền cần thu (COD) hoặc "đã thanh toán" trước khi nhận đơn; nhận đơn bằng giao dịch Firestore (chỉ một tài xế nhận được mỗi đơn); lọc đơn theo chi nhánh; bản đồ và tuyến đường; lọc và xoá lịch sử đơn; quét AI đối soát hoá đơn. | Flutter (Dart), Mapbox / OSRM Routing |
| 4 | Admin Web Portal | Theo dõi KPI doanh thu, quản lý danh mục món ăn, xác nhận đơn (đơn online chưa trả không xác nhận được), gán tài xế thủ công, quản lý tài xế; danh sách đơn tự làm mới. | React, Vite, TailwindCSS, Recharts |
| 5 | AI & Chatbot Service | Mô hình phân loại 30 món ăn Việt Nam (PyTorch MobileNetV2) đã huấn luyện nhưng **chưa được host**, độ chính xác chưa đo (issue #34); nhận diện món trong app hiện dùng Gemini Vision qua backend; chatbot thực đơn và quét hoá đơn dùng Gemini API. | Python, Flask, PyTorch, Gemini API |

## 1.3. Nguồn gốc kế thừa (Pathway 1) và Mục tiêu SMART

Dự án thực hiện theo lộ trình Pathway 1: kế thừa sản phẩm kỹ thuật từ học phần Đồ án chuyên ngành 1 (ĐACN1), nhóm cho biết sản phẩm bắt đầu từ 24/08/2026 (bằng chứng gốc đang được bổ sung, issue #32). **Kho lưu trữ GitHub GuGuGaGa-F-B được tạo ngày 09/11/2026** (GitHub `created_at`), khung quản trị dự án (issue, milestone, CI, release) được lập từ ngày đó và tái cấu trúc ngày 14/11/2026. Vì vậy các commit trước 09/11 là lịch sử được tổ chức lại từ ĐACN1, còn các thay đổi từ 14/11 trở đi được ghi nhận theo thời gian thực qua Pull Request, CI và Release.

Các mục tiêu SMART trong Điều lệ dự án (Project Charter) và kết quả đối chiếu (tính đến 23/11/2026):

| Tiêu chí SMART | Mục tiêu cam kết trong Project Charter | Kết quả thực tế đã kiểm chứng |
|:---|:---|:---|
| Specific (Cụ thể) | Xây dựng 5 phân hệ (Backend, 2 Mobile Apps, Admin Web, AI Service) vận hành liên thông. | Backend, 2 app di động và Admin Web hoạt động liên thông, đã quay video demo luồng đặt, xác nhận, nhận và giao đơn trên điện thoại thật. AI Service (PyTorch) chưa host; nhận diện món dùng Gemini Vision. Release v1.1.0-beta có APK Khách hàng bản 10 và Tài xế bản 8. |
| Measurable (Đo lường) | Độ chính xác AI Top-1 ≥ 80%; độ trễ đối soát VietQR ≤ 1,5 giây; 100% route quan trọng có test tự động. | Backend **80/80** test pass; app khách 11/11. Độ chính xác AI và độ trễ webhook **chưa đo** (issue #34, #35). |
| Achievable (Khả thi) | Tận dụng hạ tầng đám mây miễn phí (0 VNĐ) và đội ngũ 4 thành viên. | Vận hành trên Firebase Firestore Emulator, Cloudinary Free, Mapbox/OSM, Tailscale Funnel (gói miễn phí, phi thương mại), chi phí hạ tầng 0 VNĐ. |
| Relevant (Thực tiễn) | Giải quyết bài toán tự chủ kênh bán hàng và đối soát chuyển khoản cho quán ăn F&B. | Cơ chế Polling 5 giây (CR-01) khắc phục độ trễ webhook; thêm thanh toán thẻ/QR (mô phỏng) và luồng xác nhận đơn của cửa hàng (CR-02, CR-03). |
| Time-bound (Thời hạn) | Hoàn tất sản phẩm ĐACN1 trong 12 tuần (24/08 – 08/11/2026) và hoàn thiện hồ sơ QTDA qua 3 mini-sprint (09/11 – ngày bảo vệ). | Sprint 1–4 ĐACN1 theo ghi nhận của nhóm; mini-sprint QTDA-A (14/11 – 19/11) và các việc của QTDA-B đã thực hiện đến 23/11. |

# CHƯƠNG 2: LỰA CHỌN PHƯƠNG PHÁP LUẬN & CƠ CẤU QUẢN TRỊ

## 2.1. Giải trình lựa chọn phương pháp luận Hybrid (Agile/Scrum + Kanban)

Thay vì mô hình Waterfall, nhóm chọn mô hình Hybrid kết hợp Scrum rút gọn và bảng Kanban trên GitHub vì ba lý do:

- **Phát triển gia tăng theo phân hệ:** Hệ thống gồm 5 phân hệ phụ thuộc API chặt chẽ. Chia nhỏ chu kỳ giúp tích hợp sớm từng luồng nghiệp vụ cốt lõi (MVP) thay vì chờ toàn bộ hệ thống hoàn thành.
- **Thích ứng nhanh với biến cố tích hợp:** Các dịch vụ bên thứ ba (Webhook Casso, Mapbox, Gemini API) phát sinh nhiều biến cố không lường trước. Khung Scrum cho phép họp Ban kiểm soát thay đổi (CCB) và cập nhật Sổ rủi ro cuối mỗi Sprint.
- **Kiểm soát tiến độ giai đoạn nước rút:** Trong giai đoạn QTDA, nhóm tổ chức 3 mini-sprint 5 ngày (QTDA-A, B, C) kết hợp bảng theo dõi issue, story point và Pull Request.

## 2.2. Cơ cấu tổ chức 4 thành viên và Ma trận RACI

Nhóm gồm 4 thành viên, phân vai theo thế mạnh để bao phủ 5 phân hệ. Mọi đầu việc được phân định trách nhiệm qua ma trận RACI (R: Thực hiện, A: Phê duyệt, C: Tham vấn, I: Thông báo):

| Thành viên (MSSV) | Tài khoản GitHub | Vai trò quản trị & kỹ thuật | Phạm vi phụ trách chính |
|:---|:---|:---|:---|
| Võ Nhật Huy (23IT.EB047) | HuyVo117 | Project Lead / Scrum Master & QA Lead | Điều phối tiến độ, chủ trì họp Sprint và CCB, xây dựng kịch bản kiểm thử UAT, kiểm soát chất lượng, tổng hợp hồ sơ. |
| Trần Phan Minh Tiến (23IT.EB108) | JunCodera1 | Technical Lead & System Architect | Thiết kế kiến trúc, cấu trúc Firestore, CI/CD GitHub Actions, test tự động Backend, hạ tầng demo. |
| Nguyễn Bảo Quang Minh (23IT.EB057) | MinhELY1402 | Frontend & Mobile Engineer | Giao diện và luồng nghiệp vụ cho 2 app Flutter (Khách hàng, Tài xế) và Admin Web React. |
| Nguyễn Gia Bảo (23IT.EB007) | giabaoqh | Backend & AI Engineer | Express REST API, tích hợp thanh toán VietQR/Casso, huấn luyện mô hình PyTorch MobileNetV2, Flask AI Service. |

**Đóng góp theo dữ liệu GitHub** (số commit trên nhánh `main`, tính đến 23/11/2026): Trần Phan Minh Tiến **67** (gồm 9 commit mang tên hiển thị "ティエン" của cùng tài khoản), Võ Nhật Huy **19**, Nguyễn Bảo Quang Minh **14**, Nguyễn Gia Bảo **10**. Tiến là tác giả của 9 Pull Request (#26, #43, #44, #51–#56).

Số commit **không phản ánh hết đóng góp**: các phần việc không thể hiện bằng commit (UAT, báo cáo, họp, thiết kế, kiểm thử thủ công) được ghi theo phân công ở bảng trên. Tỷ lệ phần trăm đóng góp của từng người **chưa được xác lập** vì chưa có bằng chứng đo lường; sẽ bổ sung sau khi các thành viên hoàn thành phần việc được giao bằng Pull Request riêng: **[CẦN BỔ SUNG: GitHub Insights và bằng chứng cho phần việc ngoài mã nguồn]**.

**Khai báo hỗ trợ của AI:** nhóm sử dụng trợ lý AI (Claude Code) để sinh test, sửa lỗi, viết tài liệu và báo cáo; mọi nội dung được thành viên kiểm tra. Các commit đến 22/11/2026 có dòng đồng tác giả `Co-Authored-By: Claude`; từ 23/11 dòng này không còn trong commit mới, nhưng việc sử dụng AI vẫn được khai báo tại đây.

# CHƯƠNG 3: ĐƯỜNG CƠ SỞ PHẠM VI & PHÂN RÃ CÔNG VIỆC (WBS)

## 3.1. Đặc tả Phạm vi Dự án (In-Scope & Out-of-Scope)

- **Trong phạm vi (In-Scope):** Xác thực và phân quyền JWT 3 vai trò (Khách hàng, Tài xế, Quản trị viên); quản lý thực đơn, topping, chi nhánh, combo; giỏ hàng và vòng đời đơn hàng (cửa hàng xác nhận, khách tự hủy khi chờ xác nhận); thanh toán VietQR động kết hợp đối soát Webhook Casso và Polling; **thanh toán thẻ Visa/Master và mã QR ngay trong app qua cổng mô phỏng (CR-02), chỉ nhận thẻ test, không xử lý tiền thật**; nhận diện món ăn bằng camera và chatbot tư vấn thực đơn (Gemini); app tài xế có bản đồ dẫn đường và hiển thị tiền cần thu; bảng điều khiển thống kê doanh thu Admin.
- **Ngoài phạm vi (Out-of-Scope):** Trợ lý giọng nói hai chiều trực tiếp; xử lý thanh toán thẻ quốc tế **thật** (tiền thật); hoàn tiền tự động khi hủy đơn đã thanh toán; chuyển sang lộ trình phiên bản 2.0.

## 3.2. Cây phân rã công việc WBS (Quy tắc 100%) và phân cấp MoSCoW

Cây WBS gồm 3 cấp, 7 nhánh công việc chính và 27 gói công việc lá. Mỗi gói lá có quy mô 1 đến 2 tuần (40 đến 80 giờ công), tổng nỗ lực ước tính **1.480 man-hours**. Sau đợt rà soát ngày 14/11/2026, bảng MoSCoW được hiệu chỉnh:

| Phân nhóm MoSCoW | Số lượng gói lá | Tỷ lệ số gói | Tổng nỗ lực (giờ) | Tỷ lệ công sức | Thuộc MVP? |
|:---|:-:|:-:|:-:|:-:|:---|
| Must-Have (Cốt lõi) | 17 gói | 63,0% | 920 | 62,2% | Có (đạt chuẩn ~60% MVP) |
| Should-Have (Quan trọng) | 5 gói | 18,5% | 260 | 17,6% | Không |
| Could-Have (Bổ trợ AI) | 5 gói | 18,5% | 300 | 20,3% | Không |
| Won't-Have (Phiên bản 2) | 0 gói | 0,0% | 0 | 0,0% | Ngoài phạm vi v1.0 |
| **TỔNG CỘNG (100% scope)** | **27 gói** | **100,0%** | **1.480** | **100,0%** | 17 gói MVP cốt lõi |

## 3.3. Từ điển WBS cho các gói công việc trọng yếu

| Mã WBS | Tên gói công việc & phụ trách | Quy mô | Đầu ra bàn giao & tiêu chí nghiệm thu |
|:---|:---|:---|:---|
| 1.2.4 (Must) | Cổng VietQR & Webhook đối soát Casso (Nguyễn Gia Bảo) | 1,5 tuần (60 giờ) | Đầu ra: API sinh mã QR; endpoint `POST /api/user/orders/webhook-casso`. Nghiệm thu: cập nhật PAID khi khớp giao dịch; từ chối sai token (401); idempotent khi nhận trùng webhook. Số đo thời gian xác nhận ≤ 1,5s **chưa có** (issue #35). |
| 1.4.2 & 1.4.4 (Must) | Shipper nhận đơn & giao hàng (Nguyễn Bảo Quang Minh) | 2,5 tuần (100 giờ) | Đầu ra: màn danh sách đơn và chi tiết giao nhận trên Flutter. Nghiệm thu: nhận đơn bằng giao dịch Firestore, **ba tài xế bấm cùng lúc chỉ một người nhận được** (kiểm chứng 22/11/2026); app hiển thị rõ số tiền cần thu (COD) hoặc "đã thanh toán, không thu tiền" trước khi nhận đơn. *Lưu ý: chưa có checkbox bắt buộc "đã thu đủ tiền"; nút Xác nhận giao hoàn tất đơn.* |
| 1.6.2 & 1.6.3 (Could) | Huấn luyện MobileNetV2 & Flask Inference API (Nguyễn Gia Bảo) | 3 tuần (120 giờ) | Đầu ra: `train.py`, trọng số `food_classifier.pth`, Flask API `POST /predict`. Nghiệm thu: Top-1 ≥ 80%, Top-3 ≥ 92%, ≤ 500ms trên CPU. **Chưa đo** (issue #34); mô hình chưa host, nhận diện trong app dùng Gemini Vision. |

# CHƯƠNG 4: ƯỚC LƯỢNG, LỊCH TRÌNH CPM & VẬN TỐC ĐỘI NGŨ

## 4.1. Phương pháp ước lượng và phân tích đường găng (PERT/CPM)

Nhóm áp dụng ước lượng 3 điểm PERT (O, M, P) với công thức kỳ vọng Te = (O + 4M + P) / 6 trên 13 nhóm tác vụ đại diện (A đến M). Trong đợt rà soát ngày 15/11/2026, nhóm phát hiện thiếu sót trong tính toán đường găng ban đầu: tác vụ D (Giỏ hàng & Đơn hàng) phụ thuộc đồng thời vào B (Auth) và C (Menu & Chi nhánh), nên C bắt buộc nằm trên đường găng.

- **Đường găng ban đầu (75 ngày):** Start → A (10) → B (7,5) → C (7,5) → D (10) → E (7,5) → G (12,5) → I (5) → L (10) → M (5) → End. Tổng thời gian kỳ vọng T = 75 ngày làm việc (15 tuần), σ ≈ 2,75 ngày, xác suất hoàn thành trong 12 tuần (60 ngày) gần bằng 0%.
- **Tối ưu lịch trình (Fast-tracking và Crashing xuống 60 ngày):** cho C chạy song song với B qua middleware xác thực tạm thời, tách phụ thuộc của G khỏi E theo hợp đồng API, kiểm thử tích hợp liên tục để rút L xuống 7,5 ngày. Đường găng mới A → B → C → F → G → I → L → M rút xuống 60 ngày làm việc (12 tuần), xác suất đúng hạn khoảng 50%.

## 4.2. Tiến độ thực tế, vận tốc và chỉ số EVM

Trong giai đoạn ĐACN1 (24/08 – 08/11/2026), nhóm cho biết đã hoàn thành 4 Sprint kỹ thuật nhưng chưa ghi nhận story point và giờ công trên hệ thống. Từ 09/11/2026, nhóm đo lường cho 3 mini-sprint QTDA:

| Giai đoạn / Sprint | Khung thời gian | Mục tiêu và kết quả thực tế | Velocity & EVM |
|:---|:---|:---|:---|
| ĐACN1 (Sprint 1–4) | 24/08 – 08/11/2026 | 5 phân hệ ở mức chức năng, xử lý sự cố CR-01, tổ chức lại 24 hạng mục vào kho mới ngày 09/11. | Không tính Velocity/EVM (ghi chú ở Phần A của Evidence). |
| Mini-sprint QTDA-A | 14/11 – 19/11/2026 | Khôi phục route Backend, viết test tự động, kích hoạt CI thật, phát hành v1.1.0-beta (2 APK), sửa 10 lỗi trên thiết bị Android. | Đã đóng 3/7 issue (#27, #28, #29). EVM cuối kỳ: **[CẦN BỔ SUNG]**. |
| Mini-sprint QTDA-B | 20/11 – 24/11/2026 | Thực hiện đến 23/11: thanh toán thẻ/QR mô phỏng (CR-02), luồng xác nhận đơn và điều phối tài xế (CR-03), siết bảo mật thanh toán, server demo Tailscale Funnel, thử trên điện thoại thật và quay video demo. Chưa làm: đo độ chính xác AI, đo độ trễ CR-01, thu hồi key (#45). | 9 issue mở (#34–#38, #45, #46, #49, #50). EVM giữa kỳ: **[CẦN BỔ SUNG]**. |
| Mini-sprint QTDA-C | 25/11 – ngày bảo vệ | UAT chính thức có chữ ký, đóng gói bản phát hành chính thức, hoàn thiện hồ sơ bảo vệ. | 6 issue (#39–#42, #47, #48; đã đóng #40). EVM cuối kỳ: **[CẦN BỔ SUNG]**. |

# CHƯƠNG 5: THỰC THI & KIỂM SOÁT CHẤT LƯỢNG (CI/CD & TESTING)

## 5.1. Rà soát mã nguồn và quy trình GitFlow

Khi tổ chức lại kho lưu trữ, nhóm phát hiện và khắc phục nhiều điểm chưa đạt chuẩn:

- **Khôi phục tuyến định tuyến Backend:** `server.js` tham chiếu `routes/user.route.js` và `routes/admin.route.js` bị thiếu khiến máy chủ không khởi động. Nhóm khôi phục đủ 2 tệp khớp với API phía Client.
- **Loại bỏ kiểm thử hình thức:** thay bằng bộ kiểm thử tích hợp thực tế và GitHub Actions (`.github/workflows/ci.yml`) tự kiểm tra mọi thay đổi.
- **Sai lệch so với Definition of Done (chưa khắc phục):** các Pull Request #26, #43, #44, #51–#56 đều do tác giả **tự merge** thẳng vào `main`, không có reviewer. Quy tắc bảo vệ nhánh (Branch Protection) yêu cầu 1 lượt duyệt và CI xanh **chưa được bật** (GitHub trả "Branch not protected"; issue #30 và #50 còn mở). Rủi ro này được ghi là R19 trong sổ rủi ro.

## 5.2. Kết quả kiểm thử tự động và kiểm thử thiết bị thật

| Hạng mục kiểm thử | Phạm vi và kịch bản | Kết quả (23/11/2026) |
|:---|:---|:---|
| Backend Unit & API Test (`npm test`) | Test API, đối soát Casso, phân quyền JWT, nhận dạng ảnh, thanh toán thẻ mô phỏng, luồng trạng thái đơn, điều phối tài xế, bảo vệ thanh toán, kiểm tra dữ liệu tài xế | **80/80 pass** (15/11: 22/22) |
| Flutter test | App khách: màn thanh toán thẻ/QR, mô hình đơn, Trợ giúp. App tài xế: màn đăng nhập | Khách **11/11**, tài xế **1/1** |
| Phân tích tĩnh Flutter | `flutter analyze` cả 2 app | 0 error (có cảnh báo info/warning) |
| Biên dịch Admin Web | `npm run build` | Build thành công |
| Luồng qua API thật (Firestore Emulator) | Khách đặt đơn, webhook sai token (401), webhook đúng cập nhật PAID, bỏ qua webhook trùng, gán tài xế, giao hàng | Đạt các bước liên thông |
| Thử trên điện thoại thật (15/11, bản v1.1.0-beta) | Cài 2 APK, phát hiện và sửa 10 lỗi (MainActivity, bản đồ OSM dự phòng, Google Sign-In native, ảnh Cloudinary...) | Đã khắc phục 10/10 lỗi |
| **Thử trên điện thoại thật (22–23/11)** | Một điện thoại Android chạy cả app khách và tài xế, kèm Admin trên Chromium; quay video demo 2 phút 33 giây | Luồng hoàn chỉnh chạy được (xem 5.3) |

## 5.3. Kiểm thử luồng đơn và thanh toán ngày 22–23/11/2026

Các trường hợp được thử trên API thật:

- **Nhận đơn đồng thời (R02):** ba tài xế bấm nhận cùng một đơn; một người nhận được, hai người nhận thông báo đã có tài xế.
- **Tự đánh dấu đã thanh toán (R13):** khách gọi `check-payment?force=true` trên đơn chưa trả. Trước khi sửa, đơn bị ghi đã thanh toán; sau khi sửa, ở chế độ tiền thật bị từ chối (403) và khách khác không gọi được lên đơn của người khác.
- **Trạng thái đơn sai (R14):** admin xác nhận đơn online chưa trả, đặt "Đang giao" không có tài xế, đổi trạng thái đơn đã hủy đều bị chặn kèm câu giải thích.
- **Đơn quá hạn thanh toán (R16):** đơn online chưa trả sau 30 phút tự hủy; đơn đã trả, đơn COD và đơn mới được giữ nguyên.

**Lỗi tìm thấy khi quay video:** trang admin không hiển thị bất kỳ thông báo nào vì thiếu `<Toaster />` (đã sửa); app khách giữ địa chỉ server cũ do người dùng nhập tay và danh sách đơn không tự làm mới (chưa sửa, R21).

# CHƯƠNG 6: QUẢN TRỊ RỦI RO & KIỂM SOÁT THAY ĐỔI PHẠM VI

## 6.1. Sự tiến hóa của Sổ đăng ký rủi ro (Dynamic Risk Register)

Sổ rủi ro (P × I) được cập nhật qua 5 mốc: Week 6 (Sprint 1), Week 11 (Sprint 2), 14/11, 15/11 và 22–23/11/2026. Chi tiết ở `docs/04_Risk_Register_Evolution.md`.

| Mã | Mô tả rủi ro và diễn biến thực tế | Điểm P×I (ban đầu → sau xử lý) | Biện pháp xử lý và trạng thái |
|:-:|:---|:---|:---|
| R01 | Webhook Casso trễ 30–60s do mạng yếu khiến đơn giữ trạng thái chưa thanh toán. | 15 (cao) → 4 (thấp) | CR-01: Polling 5 giây, nút xác minh chủ động, kiểm tra Secure-Token. Đã kiểm soát. |
| R02 | Xung đột nhận đơn khi 2 tài xế bấm cùng 1 đơn. | 16 (cao) → 3 (thấp) | Nhận đơn bằng giao dịch Firestore (chỉ nhận đơn đã xác nhận, chưa có tài xế, cùng chi nhánh). Kiểm chứng 22/11/2026. |
| R03 | AI nhận diện nhầm món do góc chụp, ánh sáng; lỗi thiếu Content-Type khi quét hoá đơn. | 12 → 4 | Trả Top-3 gợi ý, nhận dạng loại ảnh qua magic bytes. Đã kiểm soát. |
| R04 | Vượt hạn mức miễn phí Mapbox/OpenCage gây lỗi bản đồ. | 9 → 6 | Dự phòng đa tầng: Mapbox → Nominatim (OSM) → toạ độ thô. |
| R06 | Biến cố thật (15/11): lộ khóa Gemini trong mã Flutter; chia sẻ token GitHub trong nhóm. | 10 → 25 → 10 | Chuyển chatbot qua backend, xoá key khỏi APK; **thu hồi key cũ chưa hoàn tất** (issue #45). |
| R10 | Backend không khởi động do thiếu `user.route.js`, `admin.route.js` (14/11). | 20 → 0 | Dựng lại route và bổ sung test trong CI. Đã đóng. |
| R11 | Server demo trên máy cá nhân; mất dữ liệu 15/11 và **lần 2 ngày 22/11** (khoảng 14 đơn thử). | 9 → 4 | Server chạy bằng service, lưu dữ liệu chủ động và mỗi 5 phút, link cố định qua Tailscale Funnel. |
| R13 | **Đã xảy ra (23/11):** khách tự đánh dấu đơn đã thanh toán bằng `check-payment?force=true`. | 20 → 5 | Chỉ chủ đơn gọi được; xác nhận thủ công chỉ ở chế độ demo. Đã xử lý. |
| R14 | **Đã xảy ra:** chuyển trạng thái đơn sai (nhảy cóc, "Đang giao" không có tài xế, xác nhận đơn chưa trả). | 16 → 4 | Bảng chuyển trạng thái dùng chung (CR-03). Đã xử lý. |
| R15 | Cổng thẻ/QR mô phỏng bị hiểu nhầm là tiền thật. | 10 | Chỉ nhận thẻ test, banner mô phỏng, mặc định tắt (CR-02). Chấp nhận. |
| R16 | Đơn online bỏ dở nằm mãi ở Chờ xác nhận. | 8 → 2 | Tự hủy sau 30 phút. Đã xử lý. |
| R17 | Hủy đơn đã trả tiền không tự hoàn tiền. | 9 | Chỉ đánh dấu và báo khách. Chấp nhận. |
| R18 | Đăng nhập không giới hạn lần sai; mật khẩu mẫu `123456`. | 12 | **Chưa xử lý.** |
| R19 | **Đã xảy ra:** PR tự merge, chưa có review; Branch Protection chưa bật. | 12 | **Chưa xử lý**; nhờ thành viên khác review PR #51–#56. |
| R20 | Trang admin không hiển thị thông báo (thiếu `<Toaster />`). | 10 → 2 | Đã sửa. |
| R21 | App khách giữ địa chỉ server cũ; danh sách đơn không tự làm mới. | 9 | **Chưa xử lý.** |

## 6.2. Hồ sơ kiểm soát thay đổi phạm vi

**CR-01 (12/10/2026):** trước biến cố độ trễ từ Casso (R01), Project Lead Võ Nhật Huy đệ trình CR-2026-GUGUGAGA-01 lên CCB. Nội dung kỹ thuật: endpoint `GET /api/user/orders/:id/check-payment` chủ động truy vấn 20 giao dịch gần nhất từ Casso; Timer polling 5 giây trên giao diện thanh toán Flutter; nút "Tôi đã chuyển khoản thành công". *Lưu ý (sửa 23/11/2026, R13):* cờ xác nhận thủ công `force` nay chỉ chạy ở chế độ demo và chỉ dành cho chủ đơn. Tác động: thêm 2 ngày công trong Tuần 8, được hấp thụ bằng nguồn lực rảnh của nhánh AI; chi phí 0 VNĐ.

**CR-02 (16–22/11/2026):** thanh toán thẻ Visa/Master và mã QR ngay trong app. MoMo sandbox không cho nhập thẻ trong app, nên nhóm làm **cổng thanh toán mô phỏng** (chỉ nhận thẻ test, không tiền thật). Chờ chữ ký CCB.

**CR-03 (22/11/2026):** mọi đơn chờ cửa hàng xác nhận; khách tự hủy khi chờ xác nhận; điều phối tài xế bằng giao dịch và lọc theo chi nhánh; siết bảo mật thanh toán. Chờ chữ ký CCB. Chi tiết ở Phụ lục (Hồ sơ kiểm soát thay đổi).

# CHƯƠNG 7: NGHIỆM THU, ĐÓNG DỰ ÁN & BÀI HỌC KINH NGHIỆM

## 7.1. Kế hoạch và kết quả Kiểm thử Chấp nhận Người dùng (UAT)

Nhóm soạn ma trận UAT gồm 7 kịch bản đầu-cuối (UAT-01 đến UAT-07). **Buổi UAT chính thức có chữ ký của đại diện quán ăn hoặc người dùng cuối chưa được thực hiện** (issue #39); biên bản ở Phụ lục ghi rõ trạng thái này. Nhóm đã chạy thử **nội bộ** ngày 22–23/11/2026 trên điện thoại thật; kết quả dưới đây là thử nội bộ, không phải UAT chính thức:

| Mã UAT | Kịch bản nghiệp vụ | Kết quả mong đợi | Trạng thái thực tế (23/11/2026) |
|:-:|:---|:---|:---|
| UAT-01 | Chụp ảnh món bằng camera app | Nhận diện đúng nhãn và gợi ý món trong thực đơn. | Chưa thử lại trong đợt này (nhận diện dùng Gemini Vision). |
| UAT-02 | Hỏi chatbot Gemini gợi ý bữa trưa dưới 50.000đ | Phản hồi lịch sự qua `/api/ai/chat`. | Đã xác minh qua API test và APK v1.1.0-beta (15/11). |
| UAT-03 | Chọn món, khởi tạo đơn hàng | Giỏ hàng tính đúng tổng tiền, tạo đơn. | **Đã thử trên điện thoại thật:** 2 món, tổng 70.000đ đúng. |
| UAT-04 | Quét VietQR thanh toán bằng app ngân hàng | Đơn tự chuyển PAID qua Webhook/Polling. | Chưa thử với tiền thật (chưa có tài khoản Casso). Đã kiểm chứng logic đối soát qua test tự động và thanh toán mô phỏng. |
| UAT-05 | Quán ăn thấy đơn mới trên Web Admin | Admin hiển thị đơn mới. | **Đã thử:** đơn mới tự hiện trong 10 giây, có nhãn Đã/Chưa thanh toán. Chưa có thông báo âm thanh. |
| UAT-06 | Tài xế nhận đơn, xem bản đồ | Chỉ một tài xế nhận được; hiển thị tuyến đường. | **Đã thử:** nhận đơn, bản đồ và tuyến đường hiển thị. |
| UAT-07 | Tài xế giao hàng, xác nhận thu COD | Hoàn tất đơn sau khi giao. | **Đã thử một phần:** giao xong đơn đã thanh toán. Chưa có checkbox "đã thu đủ tiền" cho đơn COD. |

## 7.2. Bài học kinh nghiệm

Nhóm đúc kết 6 bài học:

- **1. Tính trung thực và khả năng kiểm toán của hồ sơ:** mọi tuyên bố (tỷ lệ MoSCoW, đường găng, số liệu tiến độ, ngày tạo repo, tỷ lệ đóng góp) phải có công thức tính hoặc liên kết kiểm chứng trực tiếp từ dữ liệu kho lưu trữ, tránh ước tính cảm tính.
- **2. Giá trị thực chất của CI/CD:** một quy trình "luôn xanh" nhưng chỉ in thông báo đã che giấu lỗi máy chủ không khởi động được. Kiểm thử tự động chỉ có giá trị khi kiểm tra được hành vi API và luồng nghiệp vụ.
- **3. Thiết kế chịu lỗi cho tích hợp bên thứ ba:** kết hợp cơ chế đẩy (Webhook) với cơ chế kéo chủ động (Polling) qua quy trình Change Request là yếu tố sống còn với dịch vụ phụ thuộc mạng di động.
- **4. Bắt buộc kiểm thử trên thiết bị vật lý và bảo mật khóa API:** nhiều lỗi nghiêm trọng (thiếu MainActivity, Google Sign-In native, lộ khóa API trong tệp đóng gói, trang admin không hiện thông báo) chỉ lộ khi chạy trên thiết bị thật.
- **5. Test cũ chỉ kiểm tra luồng đúng:** R13 và R14 chỉ lộ ra khi nhóm chủ động thử trường hợp xấu (người khác gọi API, đi sai thứ tự trạng thái, tắt chế độ demo). Sổ rủi ro nên đi cùng danh sách trường hợp xấu cần thử.
- **6. Minh bạch nguồn gốc dự án kế thừa (Pathway 1):** phân tách rạch ròi giai đoạn kế thừa (ĐACN1) với giai đoạn áp dụng quy trình quản trị theo thời gian thực (QTDA), và ghi nhận trung thực các sai lệch quy trình (PR tự merge, Branch Protection chưa bật).
