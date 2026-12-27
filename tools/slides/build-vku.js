// Bộ slide bảo vệ theo bố cục mẫu VKU (logo, tiêu đề đỏ, dải màu cuối trang, 6 chương).
// Dùng: NODE_PATH=<thư mục chứa node_modules có pptxgenjs> node build-vku.js <output.pptx> [thư mục ảnh]
const pptxgen = require("pptxgenjs");
const path = require("path");
const OUT = process.argv[2] || "GuGuGaGa_Slide_VKU.pptx";
const IMG = process.argv[3] || ".";
const LOGO = path.join(__dirname, "../spm-report/vku_logo.png");
const img = (n) => path.join(IMG, n);

const RED = "B5283A", NAVY = "2F4A85", INK = "262626", GRAY = "595959", LIGHT = "E8ECF5", YEL = "F2B705", PALE = "EAF0FB";
const F = "Arial";
const pres = new pptxgen();
pres.layout = "LAYOUT_WIDE"; // 13.33 x 7.5 in
pres.title = "GuGuGaGa — Slide bảo vệ Quản trị dự án phần mềm";

function ribbon(s) {
  s.addShape(pres.ShapeType.rect, { x: 0, y: 7.2, w: 8.6, h: 0.3, fill: { color: RED }, line: { color: RED } });
  s.addShape(pres.ShapeType.parallelogram, { x: 8.35, y: 7.2, w: 2.9, h: 0.3, fill: { color: YEL }, line: { color: YEL } });
  s.addShape(pres.ShapeType.parallelogram, { x: 11.0, y: 7.2, w: 2.5, h: 0.3, fill: { color: NAVY }, line: { color: NAVY } });
}
let n = 0;
function base(chapter, title) {
  const s = pres.addSlide(); n++;
  s.background = { color: "FFFFFF" };
  s.addImage({ path: LOGO, x: 0.25, y: 0.12, w: 1.3, h: 0.78 });
  s.addShape(pres.ShapeType.line, { x: 1.9, y: 0.88, w: 11.1, h: 0, line: { color: "C9CED8", width: 1 } });
  if (chapter) s.addText(chapter, { x: 4.2, y: 0.28, w: 8.8, h: 0.4, fontFace: F, fontSize: 16, bold: true, color: NAVY, align: "right" });
  if (title) s.addText(title, { x: 0.6, y: 1.05, w: 12.1, h: 0.7, fontFace: F, fontSize: 30, bold: true, color: RED });
  s.addText(String(n), { x: 12.3, y: 6.75, w: 0.7, h: 0.4, fontFace: F, fontSize: 16, color: INK, align: "right" });
  ribbon(s);
  return s;
}
const T = (s, text, o) => s.addText(text, { fontFace: F, color: INK, fontSize: 18, valign: "top", ...o });
const bullets = (items, size = 18) => items.map((t) => (typeof t === "string"
  ? { text: t, options: { bullet: true, breakLine: true, fontSize: size } }
  : { text: t.text, options: { bullet: true, breakLine: true, fontSize: size, bold: t.bold } }));
const runs = (arr, size = 18) => arr.map(([b, t]) => [
  { text: b, options: { bold: true, fontSize: size, color: INK } },
  { text: t, options: { breakLine: true, fontSize: size, color: INK } },
]).flat();
const hdr = (t, w) => ({ text: t, options: { bold: true, fill: { color: LIGHT }, color: INK, fontFace: F, fontSize: 13, align: "center", valign: "middle" } });
const cell = (t, o = {}) => ({ text: t, options: { fontFace: F, fontSize: 13, color: INK, valign: "middle", ...o } });
const table = (s, rows, o) => s.addTable(rows, { border: { type: "solid", color: "D5DAE5", pt: 0.75 }, margin: [0.05, 0.08, 0.05, 0.08], ...o });
const term = (s, text, o) => s.addText(text, { fontFace: "Courier New", fontSize: 12, color: "9CD99C", fill: { color: "11171F" }, valign: "top", margin: 10, ...o });

// ============ 1. Tiêu đề ============
{
  const s = pres.addSlide(); n++;
  s.background = { color: "FFFFFF" };
  s.addImage({ path: LOGO, x: 0.55, y: 0.25, w: 1.85, h: 1.11 });
  T(s, "ĐẠI HỌC ĐÀ NẴNG", { x: 2.7, y: 0.25, w: 10, h: 0.4, fontSize: 18, bold: true, color: NAVY, align: "center" });
  T(s, "TRƯỜNG ĐẠI HỌC CÔNG NGHỆ THÔNG TIN VÀ TRUYỀN THÔNG VIỆT - HÀN", { x: 2.6, y: 0.65, w: 10.3, h: 0.45, fontSize: 17, bold: true, color: RED, align: "center" });
  T(s, "VIETNAM - KOREA UNIVERSITY OF INFORMATION AND COMMUNICATION TECHNOLOGY", { x: 2.6, y: 1.12, w: 10.3, h: 0.35, fontSize: 12, bold: true, color: "C58A00", align: "center" });
  s.addShape(pres.ShapeType.line, { x: 0.55, y: 1.55, w: 12.3, h: 0, line: { color: "C9CED8", width: 1 } });
  T(s, "Nhân bản – Phụng sự – Khai phóng", { x: 0.6, y: 1.75, w: 12.1, h: 0.4, fontSize: 16, bold: true, color: NAVY, align: "center" });
  T(s, "QUẢN TRỊ DỰ ÁN PHẦN MỀM", { x: 0.6, y: 2.3, w: 12.1, h: 0.9, fontSize: 44, bold: true, color: RED, align: "center" });
  T(s, "Hệ thống đặt món ăn trực tuyến tích hợp AI — GuGuGaGa", { x: 0.6, y: 3.2, w: 12.1, h: 0.6, fontSize: 28, bold: true, align: "center" });
  T(s, "Sinh viên thực hiện:", { x: 3.2, y: 4.1, w: 2.6, h: 0.4, fontSize: 16, bold: true });
  T(s, "Võ Nhật Huy\nTrần Phan Minh Tiến\nNguyễn Bảo Quang Minh\nNguyễn Gia Bảo", { x: 5.8, y: 4.1, w: 5, h: 1.5, fontSize: 16, bold: true });
  T(s, "Giáo viên hướng dẫn:", { x: 3.2, y: 5.75, w: 2.8, h: 0.4, fontSize: 16, bold: true });
  T(s, "TS. Nguyễn Thanh Tuấn", { x: 6.0, y: 5.75, w: 5, h: 0.4, fontSize: 16, bold: true });
  T(s, "Lớp 5 · Nhóm GuGuGaGa", { x: 0.6, y: 6.6, w: 5, h: 0.4, fontSize: 18 });
  T(s, "Ngày [ĐIỀN NGÀY BẢO VỆ]", { x: 7.6, y: 6.6, w: 5.2, h: 0.4, fontSize: 18, align: "right" });
  s.addText("1", { x: 12.3, y: 6.75, w: 0.7, h: 0.4, fontFace: F, fontSize: 14, color: RED, align: "right" });
  ribbon(s);
}

// ============ 2. Đề tài và vai trò ============
{
  const s = base(null, null);
  T(s, [{ text: "GuGuGaGa:", options: { bold: true, fontSize: 30, breakLine: true } }, { text: "Hệ thống đặt món ăn trực tuyến tích hợp AI", options: { fontSize: 24 } }], { x: 0.6, y: 1.2, w: 6.2, h: 1.7 });
  s.addShape(pres.ShapeType.rect, { x: 0.6, y: 3.2, w: 5.4, h: 2.7, fill: { color: PALE }, line: { color: PALE } });
  T(s, "CÁC VAI TRÒ CHÍNH TRONG NHÓM", { x: 0.8, y: 3.3, w: 5, h: 0.5, fontSize: 18, bold: true });
  T(s, "Huy: Project Lead / PM, QA;\nTiến: Technical Lead / Architect;\nMinh: Frontend, Mobile (Flutter, React);\nBảo: Backend, AI.", { x: 0.85, y: 3.85, w: 5.0, h: 2.0, fontSize: 17 });
  [["cart1.png", 7.1], ["pay2.png", 9.0], ["drv3.png", 10.9]].forEach(([f, x]) => s.addImage({ path: img(f), x, y: 1.15, w: 1.8, h: 4.2, sizing: { type: "contain", w: 1.8, h: 4.2 } }));
  T(s, "Nguồn đề tài: kế thừa Đồ án chuyên ngành 1 — Pathway 1.\nKho GitHub tạo 09/11/2026; sản phẩm bắt đầu từ 24/08/2026 theo nhóm (bằng chứng gốc đang bổ sung, issue #32).", { x: 7.0, y: 5.55, w: 5.9, h: 1.1, fontSize: 14, color: GRAY, align: "center" });
  s.addNotes("Ba ảnh là màn hình thật trên điện thoại: giỏ hàng, thanh toán thẻ (mô phỏng) và danh sách đơn của tài xế. Nói rõ nguồn gốc kế thừa và mốc ngày tạo repo.");
}

// ============ 3. Nội dung báo cáo ============
{
  const s = base(null, "Nội dung báo cáo");
  const items = [
    ["I. TỔNG QUAN DỰ ÁN", "Bối cảnh, nhu cầu, mục tiêu và phạm vi."],
    ["II. GIẢI PHÁP VÀ KIẾN TRÚC HỆ THỐNG", "Chức năng chính, công nghệ và luồng nghiệp vụ."],
    ["III. KẾ HOẠCH VÀ PHƯƠNG PHÁP QUẢN TRỊ", "WBS, tiến độ, phân công và quy trình phối hợp."],
    ["IV. KẾT QUẢ THỰC HIỆN VÀ QUẢN LÝ RỦI RO", "Kết quả sản phẩm, kiểm thử và thách thức quản lý."],
    ["V. NGHIỆM THU VÀ TỰ ĐÁNH GIÁ RUBRIC", "Mức độ hoàn thành, bằng chứng và bài học."],
    ["VI. DEMO SẢN PHẨM VÀ PHẢN BIỆN", "Luồng demo trên điện thoại thật và trang quản trị."],
  ];
  items.forEach(([a, b], i) => {
    T(s, [{ text: a, options: { bold: true, fontSize: 20, breakLine: true } }, { text: b, options: { fontSize: 17 } }], { x: 1.0, y: 1.75 + i * 0.86, w: 11.5, h: 0.8 });
  });
}

// ============ 4. Chương I ============
{
  const s = base("CHƯƠNG I. TỔNG QUAN VỀ ĐỀ TÀI", "TỔNG QUAN VỀ ĐỀ TÀI");
  T(s, runs([
    ["Hiện trạng: ", "quán ăn vừa và nhỏ phải trả hoa hồng 20–30% cho sàn giao đồ ăn trung gian."],
    ["Khó khăn: ", "đối soát chuyển khoản thủ công dễ sai sót; khách khó tra cứu món ăn truyền thống bằng hình ảnh."],
    ["Giải pháp: ", "hệ sinh thái 5 phân hệ (app khách, app tài xế, admin web, backend, dịch vụ AI) cho đặt món, thanh toán và giao hàng."],
    ["Giá trị: ", "tự chủ kênh bán hàng, đối soát thanh toán tự động (VietQR/Casso), theo dõi đơn theo vai trò."],
  ], 18), { x: 0.6, y: 1.9, w: 7.4, h: 4.6, paraSpaceAfter: 10 });
  s.addImage({ path: img("admin-orders.png"), x: 8.2, y: 2.2, w: 4.8, h: 2.7 });
  T(s, "Trang quản trị: danh sách đơn hàng", { x: 8.2, y: 4.95, w: 4.8, h: 0.35, fontSize: 13, color: GRAY, align: "center" });
}

// ============ 5. Chương II: giải pháp và kiến trúc ============
{
  const s = base("CHƯƠNG II. GIẢI PHÁP VÀ KIẾN TRÚC HỆ THỐNG", "Giải pháp và kiến trúc hệ thống");
  T(s, bullets([
    "App khách và app tài xế: Flutter (Dart).",
    "Trang quản trị: React, Vite, TailwindCSS.",
    "Backend: Node.js, Express, JWT 3 vai trò.",
    "Cơ sở dữ liệu: Firebase Firestore.",
    "Dịch vụ ngoài: Casso (VietQR), Gemini, Mapbox / OSM, Cloudinary.",
    "Người dùng: khách hàng, tài xế, quản trị viên.",
  ], 18), { x: 0.6, y: 1.9, w: 6.8, h: 3.9, paraSpaceAfter: 6 });
  const box = (txt, y, fill) => { s.addShape(pres.ShapeType.roundRect, { x: 8.2, y, w: 4.6, h: 0.62, rectRadius: 0.08, fill: { color: fill }, line: { color: NAVY, width: 1 } }); T(s, txt, { x: 8.2, y, w: 4.6, h: 0.62, fontSize: 15, bold: true, align: "center", valign: "middle" }); };
  box("Khách · Tài xế · Quản trị", 1.95, PALE); T(s, "↓", { x: 8.2, y: 2.58, w: 4.6, h: 0.35, fontSize: 20, align: "center" });
  box("App Flutter · Admin React", 2.95, PALE); T(s, "↓", { x: 8.2, y: 3.58, w: 4.6, h: 0.35, fontSize: 20, align: "center" });
  box("API Node.js (Express)", 3.95, PALE); T(s, "↓", { x: 8.2, y: 4.58, w: 4.6, h: 0.35, fontSize: 20, align: "center" });
  box("Firestore · Casso · Gemini · Mapbox", 4.95, PALE);
  T(s, "Luồng cốt lõi: Khách đặt → Cửa hàng xác nhận → Tài xế nhận và giao → Khách theo dõi.", { x: 0.6, y: 6.1, w: 12.1, h: 0.6, fontSize: 19, bold: true, align: "center" });
}

// ============ 6. WBS ============
{
  const s = base("CHƯƠNG II. GIẢI PHÁP VÀ KIẾN TRÚC HỆ THỐNG", "Phân rã phạm vi thành đầu ra có thể đối chiếu");
  T(s, "Ước lượng 1–2 tuần/gói; tổng nỗ lực 1.480 giờ. Phạm vi đối chiếu với Charter, phân biệt kế hoạch với kết quả đã hoàn thành.", { x: 0.6, y: 1.8, w: 12.1, h: 0.7, fontSize: 18 });
  T(s, [{ text: "7", options: { fontSize: 72, bold: true, breakLine: true, align: "center" } }, { text: "nhánh công việc", options: { fontSize: 20, bold: true, breakLine: true, align: "center" } }, { text: "27", options: { fontSize: 72, bold: true, breakLine: true, align: "center" } }, { text: "gói công việc lá", options: { fontSize: 20, bold: true, align: "center" } }], { x: 0.6, y: 2.5, w: 3.4, h: 4.1 });
  table(s, [
    [hdr("MoSCoW"), hdr("Số gói"), hdr("Giờ"), hdr("Tỷ lệ công sức")],
    [cell("Must-Have (MVP)"), cell("17", { align: "center" }), cell("920", { align: "center" }), cell("62,2%", { align: "center" })],
    [cell("Should-Have"), cell("5", { align: "center" }), cell("260", { align: "center" }), cell("17,6%", { align: "center" })],
    [cell("Could-Have (AI)"), cell("5", { align: "center" }), cell("300", { align: "center" }), cell("20,3%", { align: "center" })],
    [cell("Tổng", { bold: true }), cell("27", { bold: true, align: "center" }), cell("1.480", { bold: true, align: "center" }), cell("100%", { bold: true, align: "center" })],
  ], { x: 4.4, y: 2.6, w: 8.4, colW: [3.2, 1.5, 1.5, 2.2], rowH: 0.5 });
  T(s, "Đường găng PERT ban đầu 75 ngày; sau fast-tracking và crashing còn 60 ngày làm việc (12 tuần). Số liệu EVM thật chưa có (issue #38).", { x: 4.4, y: 5.4, w: 8.4, h: 1.2, fontSize: 16, color: GRAY });
}

// ============ 7. Chương III: kế hoạch, phân công, phối hợp ============
{
  const s = base("CHƯƠNG III. KẾ HOẠCH VÀ PHƯƠNG PHÁP QUẢN TRỊ", "Kế hoạch, phân công và phối hợp");
  T(s, "Charter đề xuất Hybrid: Scrum rút gọn kết hợp Kanban.", { x: 0.6, y: 1.8, w: 5.9, h: 0.9, fontSize: 20, bold: true });
  [["1", "Tạo issue với tiêu chí chấp nhận rõ ràng."], ["2", "Thực hiện thay đổi và tạo Pull Request."], ["3", "Kiểm tra CI: test backend, build admin, flutter analyze."], ["4", "Review và đóng việc. Thực tế: PR chưa có reviewer (R19)."]]
    .forEach(([k, t], i) => { T(s, k, { x: 0.6, y: 2.85 + i * 0.85, w: 0.6, h: 0.7, fontSize: 36, bold: true, color: RED }); T(s, t, { x: 1.3, y: 2.95 + i * 0.85, w: 5.3, h: 0.7, fontSize: 17, bold: true }); });
  table(s, [
    [hdr("Mini-sprint"), hdr("Thời gian"), hdr("Trạng thái hồ sơ đối chiếu")],
    [cell("QTDA-A"), cell("14–19/11"), cell("Đã làm: khôi phục route, test, CI thật, bản beta v1.1.0. 3/7 issue đóng.")],
    [cell("QTDA-B"), cell("20–24/11"), cell("Đang làm: luồng đơn, bảo mật thanh toán, demo. Chưa đo AI, chưa thu hồi key.")],
    [cell("QTDA-C"), cell("25/11–bảo vệ"), cell("Chưa làm: UAT có chữ ký, EVM thật, đóng gói chính thức.")],
  ], { x: 6.9, y: 2.0, w: 6.0, colW: [1.3, 1.5, 3.2], rowH: [0.45, 0.95, 0.95, 0.95] });
  s.addNotes("Nói thẳng: bước 4 (review) chưa được thực hiện, PR #26, #43, #44, #51–#56 đều tự merge. Branch protection chưa bật (issue #30).");
}

// ============ 8. Chỉ số thực thi ============
{
  const s = base("CHƯƠNG III. KẾ HOẠCH VÀ PHƯƠNG PHÁP QUẢN TRỊ", "Chỉ số thực thi và theo dõi công việc");
  T(s, "Công việc gắn mã WBS, người phụ trách và trạng thái. Số liệu lấy trực tiếp từ GitHub ngày 23/11/2026.", { x: 0.6, y: 1.75, w: 12.1, h: 0.6, fontSize: 17 });
  term(s, "$ git shortlog -sn main\n  67 Trần Phan Minh Tiến (JunCodera1)\n  19 Võ Nhật Huy (HuyVo117)\n  14 Nguyễn Bảo Quang Minh (MinhELY1402)\n  10 Nguyễn Gia Bảo (giabaoqh)\n\n$ gh pr list --state merged   # 9 PR\n  #26 #43 #44  (14–15/11)\n  #51 #52 #53 #54 #55 #56  (22–23/11)\n$ gh run list --branch main   # 5 lần gần nhất\n  success success success success success", { x: 0.6, y: 2.5, w: 6.3, h: 4.1, fontSize: 13 });
  table(s, [
    [hdr("Chỉ số"), hdr("Kết quả")],
    [cell("Commit trên main"), cell("110", { bold: true, align: "center" })],
    [cell("PR đã merge (từ 14/11)"), cell("9, chưa có review", { bold: true, align: "center" })],
    [cell("Issue đóng / mở"), cell("29 / 18", { bold: true, align: "center" })],
    [cell("Test tự động"), cell("Backend 80/80; khách 11/11", { bold: true, align: "center" })],
    [cell("Release"), cell("v1.1.0-beta (khách 10, tài xế 8)", { bold: true, align: "center" })],
  ], { x: 7.2, y: 2.5, w: 5.7, colW: [2.4, 3.3], rowH: 0.6 });
  T(s, "Số commit không phản ánh hết đóng góp: UAT, báo cáo, thiết kế và họp ghi theo phân công.", { x: 7.2, y: 6.2, w: 5.7, h: 0.7, fontSize: 13, color: GRAY });
}

// ============ 9. Chương IV: thách thức quản lý ============
{
  const s = base("CHƯƠNG IV. KẾT QUẢ THỰC HIỆN VÀ QUẢN LÝ RỦI RO", "Thách thức quản lý: lỗ hổng luồng đơn và thanh toán");
  table(s, [
    [hdr("Mã"), hdr("Rủi ro"), hdr("P×I trước → sau"), hdr("Trạng thái")],
    [cell("R02", { align: "center" }), cell("Hai tài xế nhận trùng một đơn"), cell("16 → 3", { align: "center" }), cell("Đã kiểm chứng", { align: "center" })],
    [cell("R13", { align: "center" }), cell("Khách tự đánh dấu đã thanh toán"), cell("20 → 5", { align: "center" }), cell("Đã xử lý", { align: "center" })],
    [cell("R14", { align: "center" }), cell("Chuyển trạng thái đơn sai"), cell("16 → 4", { align: "center" }), cell("Đã xử lý", { align: "center" })],
  ], { x: 0.6, y: 1.95, w: 7.2, colW: [0.8, 3.3, 1.7, 1.4], rowH: 0.5 });
  s.addImage({ path: img("adm_toast.png"), x: 8.1, y: 1.9, w: 4.9, h: 2.76 });
  T(s, "Admin từ chối xác nhận đơn online chưa trả", { x: 8.1, y: 4.7, w: 4.9, h: 0.35, fontSize: 12, color: GRAY, align: "center" });
  T(s, runs([
    ["Rủi ro R13, R14: ", "đã xảy ra thật, lộ ra khi nhóm thử API sai cách (người khác gọi, đi sai thứ tự trạng thái)."],
    ["Biện pháp: ", "chỉ chủ đơn gọi được; xác nhận thủ công chỉ ở chế độ demo; bảng chuyển trạng thái chung."],
    ["Kết quả ghi nhận: ", "backend 80/80 test, kiểm chứng ba tài xế bấm cùng lúc chỉ một người nhận được."],
    ["Bài học: ", "test cũ chỉ kiểm tra luồng đúng; cần chủ động thử trường hợp xấu."],
  ], 15), { x: 0.6, y: 4.3, w: 7.3, h: 2.8, paraSpaceAfter: 5 });
}

// ============ 10. Rủi ro cần theo dõi ============
{
  const s = base("CHƯƠNG IV. KẾT QUẢ THỰC HIỆN VÀ QUẢN LÝ RỦI RO", "Rủi ro còn mở cần theo dõi bằng bằng chứng");
  table(s, [
    [hdr("Rủi ro"), hdr("Điểm"), hdr("Hiện trạng"), hdr("Việc còn cần làm")],
    [cell("R18 — Đăng nhập không giới hạn lần sai; mật khẩu mẫu 123456"), cell("12", { align: "center" }), cell("Chưa xử lý"), cell("Giới hạn số lần thử; đổi mật khẩu mẫu trước khi dùng thật")],
    [cell("R19 — PR tự merge, chưa có review"), cell("12", { align: "center" }), cell("Ghi nhận trung thực"), cell("Review PR #51–#56; bật branch protection (issue #30)")],
    [cell("R21 — App giữ địa chỉ server cũ; danh sách đơn không tự làm mới"), cell("9", { align: "center" }), cell("Chưa xử lý"), cell("Ưu tiên địa chỉ cài sẵn; tự làm mới danh sách")],
    [cell("R15 — Cổng thẻ/QR mô phỏng bị hiểu nhầm là tiền thật"), cell("10", { align: "center" }), cell("Chỉ nhận thẻ test, có banner"), cell("Nói rõ khi demo; ghi trong CR-02")],
    [cell("R17 — Hủy đơn đã trả không tự hoàn tiền"), cell("9", { align: "center" }), cell("Chấp nhận"), cell("Hoàn tiền thủ công; ngoài phạm vi v1.0")],
  ], { x: 0.6, y: 2.0, w: 12.1, colW: [4.9, 0.9, 2.4, 3.9], rowH: [0.5, 0.8, 0.8, 0.8, 0.8, 0.8] });
}

// ============ 11. Kết quả sản phẩm ============
{
  const s = base("CHƯƠNG IV. KẾT QUẢ THỰC HIỆN VÀ QUẢN LÝ RỦI RO", "Kết quả sản phẩm cần được kiểm chứng");
  s.addShape(pres.ShapeType.roundRect, { x: 0.6, y: 1.9, w: 7.6, h: 2.3, rectRadius: 0.1, fill: { color: PALE }, line: { color: PALE } });
  T(s, [{ text: "Theo kết quả chạy ngày 23/11/2026:", options: { bold: true, fontSize: 19, breakLine: true } },
    ...bullets(["Backend npm test: 80/80 PASS.", "App khách 11/11, app tài xế 1/1 PASS.", "CI trên main: thành công.", "Thử trên điện thoại thật; video demo 2 phút 33 giây."], 17)], { x: 0.85, y: 2.0, w: 7.2, h: 2.1 });
  term(s, "$ npm test   (Backend)\n# tests 80\n# pass 80\n# fail 0\n# cancelled 0", { x: 0.6, y: 4.4, w: 7.6, h: 1.55, fontSize: 14 });
  T(s, "Chưa có: UAT có chữ ký, độ chính xác AI (#34), EVM thật (#38).", { x: 0.6, y: 6.1, w: 7.6, h: 0.6, fontSize: 15, bold: true, color: RED });
  s.addImage({ path: img("cart1.png"), x: 8.7, y: 1.75, w: 2.1, h: 4.9, sizing: { type: "contain", w: 2.1, h: 4.9 } });
  s.addImage({ path: img("drv3.png"), x: 10.9, y: 1.75, w: 2.1, h: 4.9, sizing: { type: "contain", w: 2.1, h: 4.9 } });
}

// ============ 12. Bài học và mức độ hoàn thành ============
{
  const s = base("CHƯƠNG V. NGHIỆM THU VÀ TỰ ĐÁNH GIÁ RUBRIC", "Bài học kinh nghiệm");
  T(s, bullets([
    "Phạm vi: thống nhất Charter, WBS và hồ sơ trước khi triển khai; ghi đúng mốc ngày và nguồn gốc kế thừa.",
    "Chất lượng: test cũ chỉ kiểm tra luồng đúng; lỗ hổng R13, R14 chỉ lộ khi thử trường hợp xấu và thử trên thiết bị thật.",
    "Bằng chứng: lưu issue, PR, log test và video cùng phiên bản bàn giao; ghi trung thực chỗ chưa làm.",
  ], 17), { x: 0.6, y: 1.8, w: 12.1, h: 2.4, paraSpaceAfter: 8 });
  T(s, "Đánh giá mức độ hoàn thành", { x: 0.6, y: 4.0, w: 12, h: 0.55, fontSize: 24, bold: true, color: RED });
  T(s, bullets([
    "Kế hoạch — 30%: có Charter, WBS 27 gói, sổ rủi ro; Charter chưa có chữ ký.",
    "Phương pháp — 20%: Hybrid, GitFlow; PR chưa được review, branch protection chưa bật.",
    "Thực thi — 30%: 80 test, CI xanh, demo thật; chưa có UAT ký, EVM thật.",
    "Trình bày, demo và phản biện — 20%: slide, kịch bản và video demo.",
  ], 16), { x: 0.6, y: 4.6, w: 12.1, h: 2.4, paraSpaceAfter: 4 });
}

// ============ 13. Tự đánh giá rubric ============
{
  const s = base("CHƯƠNG V. NGHIỆM THU VÀ TỰ ĐÁNH GIÁ RUBRIC", "Tự đánh giá theo rubric");
  T(s, [{ text: "Điểm tự đánh giá đề xuất: ", options: { bold: true, fontSize: 24 } }, { text: "7,7/10", options: { bold: true, fontSize: 24, color: RED } }], { x: 0.6, y: 1.75, w: 12, h: 0.55 });
  table(s, [
    [hdr("Tiêu chí"), hdr("Trọng số"), hdr("Điểm /10"), hdr("Căn cứ đối chiếu và phần còn thiếu")],
    [cell("Lập kế hoạch dự án"), cell("30%", { align: "center" }), cell("7,5", { align: "center" }), cell("Có Charter, WBS 27 gói, PERT, sổ rủi ro. Thiếu: chữ ký Charter, EVM thật, bằng chứng ĐACN1.")],
    [cell("Phương pháp và tổ chức quản trị"), cell("20%", { align: "center" }), cell("7,0", { align: "center" }), cell("Hybrid, GitFlow, issue và milestone. Thiếu: review PR, branch protection, tỷ lệ đóng góp có bằng chứng.")],
    [cell("Thực thi, chất lượng và kiểm soát"), cell("30%", { align: "center" }), cell("8,0", { align: "center" }), cell("80 test, CI xanh, 3 CR, rủi ro đã xảy ra được xử lý và kiểm chứng. Thiếu: UAT ký, độ chính xác AI.")],
    [cell("Trình bày, demo và phản biện"), cell("20%", { align: "center" }), cell("8,0", { align: "center" }), cell("Slide, kịch bản demo, video demo trên điện thoại thật. Cần xác nhận qua buổi bảo vệ thực tế.")],
    [cell("Tổng", { bold: true }), cell("100%", { bold: true, align: "center" }), cell("7,7", { bold: true, align: "center" }), cell("7,5×30% + 7,0×20% + 8,0×30% + 8,0×20% = 7,65", { bold: true })],
  ], { x: 0.6, y: 2.4, w: 12.1, colW: [2.9, 1.1, 1.1, 7.0], rowH: [0.4, 0.75, 0.75, 0.75, 0.75, 0.5], fontSize: 12 });
  T(s, "Trọng số theo rubric của môn; điểm là đề xuất của nhóm, cần đối chiếu với file rubric chính thức của giảng viên.", { x: 0.6, y: 6.72, w: 12.1, h: 0.4, fontSize: 11, color: GRAY });
  s.addNotes("Điểm đề xuất theo đánh giá thận trọng của nhóm. Mỗi điểm đi kèm phần còn thiếu để hội đồng thấy nhóm không đánh giá quá cao.");
}

// ============ 14. Demo ============
{
  const s = base("CHƯƠNG VI. DEMO SẢN PHẨM VÀ PHẢN BIỆN", "Demo sản phẩm và phản biện");
  T(s, "Trình bày chức năng đã kiểm chứng và bằng chứng tương ứng.", { x: 0.6, y: 1.9, w: 12.1, h: 0.5, fontSize: 20, align: "center" });
  T(s, "https://github.com/MinhELY1402/GuGuGaGa-F-B\nhttps://github.com/MinhELY1402/GuGuGaGa-F-B/releases/tag/v1.1.0-beta\n[Link video demo]", { x: 0.6, y: 2.55, w: 12.1, h: 1.3, fontSize: 16, align: "center", color: NAVY });
  T(s, "LUỒNG DEMO", { x: 0.6, y: 4.0, w: 6, h: 0.5, fontSize: 22, bold: true });
  T(s, bullets([
    "Khách đặt món, thanh toán thẻ test (mô phỏng, OTP).",
    "Admin thử xác nhận đơn chưa trả (bị từ chối), rồi đơn đã trả.",
    "Tài xế xem món và tiền cần thu, nhận đơn, giao xong.",
    "Khách xem đơn Đã giao; đơn chưa trả có Thanh toán ngay, Đổi phương thức, Hủy đơn.",
  ], 17), { x: 0.6, y: 4.5, w: 12.1, h: 2.5, paraSpaceAfter: 5 });
  s.addNotes("Server demo chạy qua Tailscale Funnel (link cố định). Có video dự phòng. Cổng thanh toán thẻ/QR là mô phỏng, không có tiền thật.");
}

// ============ 15. Cảm ơn ============
{
  const s = pres.addSlide(); n++;
  s.background = { color: "FFFFFF" };
  s.addImage({ path: LOGO, x: 0.55, y: 0.25, w: 1.85, h: 1.11 });
  T(s, "ĐẠI HỌC ĐÀ NẴNG", { x: 2.7, y: 0.25, w: 10, h: 0.4, fontSize: 18, bold: true, color: NAVY, align: "center" });
  T(s, "TRƯỜNG ĐẠI HỌC CÔNG NGHỆ THÔNG TIN VÀ TRUYỀN THÔNG VIỆT - HÀN", { x: 2.6, y: 0.65, w: 10.3, h: 0.45, fontSize: 17, bold: true, color: RED, align: "center" });
  s.addShape(pres.ShapeType.line, { x: 0.55, y: 1.55, w: 12.3, h: 0, line: { color: "C9CED8", width: 1 } });
  T(s, "Nhân bản – Phụng sự – Khai phóng", { x: 0.6, y: 1.8, w: 12.1, h: 0.4, fontSize: 16, bold: true, color: NAVY, align: "center" });
  T(s, "CẢM ƠN THẦY CÔ ĐÃ LẮNG NGHE", { x: 0.6, y: 2.6, w: 12.1, h: 1.6, fontSize: 48, bold: true, color: RED, align: "center", valign: "middle" });
  T(s, "Xin mời Hội đồng đặt câu hỏi.", { x: 0.6, y: 4.4, w: 12.1, h: 0.6, fontSize: 26, bold: true, align: "center" });
  T(s, "Giáo viên hướng dẫn: TS. Nguyễn Thanh Tuấn", { x: 0.6, y: 5.2, w: 12.1, h: 0.5, fontSize: 18, bold: true, align: "center" });
  T(s, "Lớp 5 · Nhóm GuGuGaGa", { x: 0.6, y: 6.6, w: 5, h: 0.4, fontSize: 18 });
  T(s, "Ngày [ĐIỀN NGÀY BẢO VỆ]", { x: 7.6, y: 6.6, w: 5.2, h: 0.4, fontSize: 18, align: "right" });
  s.addText(String(n), { x: 12.3, y: 6.75, w: 0.7, h: 0.4, fontFace: F, fontSize: 14, color: RED, align: "right" });
  ribbon(s);
}

pres.writeFile({ fileName: OUT }).then(() => console.log("written", OUT, "slides", n));
