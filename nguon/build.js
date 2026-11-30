const fs = require("fs");
const path = require("path");
const {
  Document, Packer, Paragraph, TextRun, ImageRun, Table, TableRow, TableCell,
  AlignmentType, WidthType, BorderStyle, ShadingType, Header, Footer, PageNumber,
  HeadingLevel, LevelFormat, PageBreak,
} = require("docx");
const DOCS = require("./content.js");

const IMG = path.join(__dirname, "anh");
const OUT = path.join(__dirname, "..", "_out");
fs.mkdirSync(OUT, { recursive: true });
fs.mkdirSync(OUT, { recursive: true });

const RED = "E53935", BLUE = "0B5CAD", GREY = "666666", FONT = "Arial";
const CONTENT_W = 9638; // A4 (11906) - 2 x 1134 lề

// "**đậm**" -> TextRun[]
function runs(text, base = {}) {
  return text.split(/(\*\*[^*]+\*\*)/).filter(Boolean).map(t =>
    t.startsWith("**") ? new TextRun({ ...base, text: t.slice(2, -2), bold: true })
                       : new TextRun({ ...base, text: t }));
}
const para = (text, opt = {}) => new Paragraph({ spacing: { after: 120 }, ...opt, children: runs(text) });

function stepPara(n, text) {
  if (n === 0) {
    return new Paragraph({ numbering: { reference: "bullets", level: 0 }, spacing: { after: 80 }, children: runs(text) });
  }
  return new Paragraph({
    spacing: { after: 80 }, indent: { left: 567, hanging: 567 },
    children: [new TextRun({ text: `(${n})`, bold: true, color: RED }), new TextRun({ text: "\t" }), ...runs(text)],
    tabStops: [{ type: "left", position: 567 }],
  });
}

let figNo = 0;
function image(name, cap) {
  const file = path.join(IMG, name + ".jpg");
  const buf = fs.readFileSync(file);
  const [w, h] = require("./sizes.js")[name];
  let W = 640, H = Math.round(W * h / w);
  if (H > 760) { H = 760; W = Math.round(H * w / h); }
  figNo++;
  return [
    new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 120, after: 60 }, keepNext: true,
      children: [new ImageRun({ type: "jpg", data: buf, transformation: { width: W, height: H },
        altText: { title: cap, description: cap, name } })] }),
    new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 240 },
      children: [new TextRun({ text: `Hình ${figNo}. ${cap}`, italics: true, color: GREY, size: 20 })] }),
  ];
}

const border = { style: BorderStyle.SINGLE, size: 4, color: "BFBFBF" };
const borders = { top: border, bottom: border, left: border, right: border };
function cell(text, w, opt = {}) {
  return new TableCell({
    borders, width: { size: w, type: WidthType.DXA },
    shading: opt.fill ? { fill: opt.fill, type: ShadingType.CLEAR, color: "auto" } : undefined,
    margins: { top: 80, bottom: 80, left: 120, right: 120 },
    children: [new Paragraph({ children: runs(text, { bold: !!opt.bold, color: opt.color }) })],
  });
}
function table(rows, widths, header) {
  const all = [];
  if (header) all.push(new TableRow({ tableHeader: true,
    children: header.map((t, i) => cell(t, widths[i], { fill: BLUE, bold: true, color: "FFFFFF" })) }));
  rows.forEach(r => all.push(new TableRow({ children: r.map((t, i) => cell(t, widths[i], i === 0 && !header ? { fill: "EAF2FB", bold: true } : {})) })));
  return new Table({ width: { size: widths.reduce((a, b) => a + b), type: WidthType.DXA }, columnWidths: widths, rows: all });
}

function tableSmall(t) {
  const mk = (txt, w, o = {}) => new TableCell({ borders, width: { size: w, type: WidthType.DXA },
    shading: o.fill ? { fill: o.fill, type: ShadingType.CLEAR, color: "auto" } : undefined,
    margins: { top: 60, bottom: 60, left: 80, right: 80 },
    children: [new Paragraph({ alignment: o.right ? AlignmentType.RIGHT : AlignmentType.LEFT, children: runs(txt, { size: t.size || 18, bold: !!o.bold, color: o.color }) })] });
  const rows = [new TableRow({ tableHeader: true, children: t.header.map((h, i) => mk(h, t.widths[i], { fill: BLUE, bold: true, color: "FFFFFF" })) })];
  t.rows.forEach(r => rows.push(new TableRow({ children: r.map((c, i) => mk(c, t.widths[i], { right: (t.right || []).includes(i), fill: (t.hl || []).includes(i) ? "FFF4F2" : undefined })) })));
  return new Table({ width: { size: t.widths.reduce((a, b) => a + b), type: WidthType.DXA }, columnWidths: t.widths, rows });
}
function formulaBox(f) {
  if (f === true) f = { title: "SỐ TIỀN NỘP VỀ TỈNH  =  GIÁ TRỊ  −  VOUCHER", lines: ["Ví dụ: Giá trị **3.906.805** − Voucher **20.000** = **3.886.805 đồng**", "**Không** lấy số Tiền mặt và Chuyển khoản ở bảng **Tổng kết thu chi** phía trên."] };
  const b = { style: BorderStyle.SINGLE, size: 12, color: RED };
  return new Table({
    width: { size: CONTENT_W, type: WidthType.DXA }, columnWidths: [CONTENT_W],
    rows: [new TableRow({ children: [new TableCell({
      borders: { top: b, bottom: b, left: b, right: b }, width: { size: CONTENT_W, type: WidthType.DXA },
      shading: { fill: "FFF4F2", type: ShadingType.CLEAR, color: "auto" },
      margins: { top: 160, bottom: 160, left: 200, right: 200 },
      children: [
        new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 120 },
          children: [new TextRun({ text: f.title, bold: true, size: 28, color: RED })] }),
        ...f.lines.map(l => new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 80 }, children: runs(l) })),
      ] })] })],
  });
}

function body(d) {
  figNo = 0;
  const kids = [];
  kids.push(new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 60 },
    children: [new TextRun({ text: "HƯỚNG DẪN NGHIỆP VỤ KIOTVIET", bold: true, size: 26, color: GREY })] }));
  kids.push(new Paragraph({ heading: HeadingLevel.TITLE, alignment: AlignmentType.CENTER,
    children: [new TextRun({ text: `${d.code}. ${d.title}` })] }));
  kids.push(table(d.info, [2300, CONTENT_W - 2300]));
  kids.push(new Paragraph({ spacing: { before: 160, after: 200 }, children: runs(
    d.readNote || "**Cách đọc:** số trong **vòng tròn đỏ** trên ảnh tương ứng với mục **(1), (2), (3)…** trong phần chữ của bước đó; **khung đỏ** khoanh vùng cần bấm hoặc cần kiểm tra. Ảnh chụp từ KiotViet thực tế trên chi nhánh Demo; khi làm thật, tên chi nhánh là tên cửa hàng của bạn.",
    { size: 20, color: GREY }) }));

  for (const s of d.sections) {
    if (s.nohead) { kids.push(new Paragraph({ spacing: { before: 280, after: 80 }, keepNext: true,
      shading: { fill: "0B5CAD", type: ShadingType.CLEAR, color: "auto" },
      children: [new TextRun({ text: " " + s.h, bold: true, color: "FFFFFF", size: 24 })] })); continue; }
    kids.push(new Paragraph({ heading: s.h2 ? HeadingLevel.HEADING_2 : HeadingLevel.HEADING_1, children: [new TextRun(s.h)] }));
    if (s.p) kids.push(para(s.p));
    (s.steps || []).forEach(([n, t]) => kids.push(stepPara(n, t)));
    if (s.after && !s.table) kids.push(para(s.after, { spacing: { before: 80, after: 120 } }));
    if (s.formula && !s.table) { kids.push(new Paragraph({ spacing: { after: 60 }, children: [] })); kids.push(formulaBox(s.formula)); kids.push(new Paragraph({ spacing: { after: 60 }, children: [] })); }
    if (s.table) { kids.push(tableSmall(s.table)); if (s.after) kids.push(para(s.after, { spacing: { before: 120, after: 160 } })); else kids.push(new Paragraph({ spacing: { after: 160 }, children: [] })); if (s.formula) { kids.push(formulaBox(s.formula)); kids.push(new Paragraph({ spacing: { after: 120 }, children: [] })); } }
    if (s.img) kids.push(...image(s.img, s.cap));
  }

  if (d.notes && d.notes.length) {
  kids.push(new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("Lưu ý và lỗi thường gặp")] }));
  kids.push(table(d.notes, [3300, CONTENT_W - 3300], ["Tình huống", "Cách xử lý"])); }
  if (d.keys) kids.push(new Paragraph({ spacing: { before: 200 }, children: runs(`**Phím tắt:** ${d.keys}`) }));

  return kids;
}

const COMMON = (title) => ({
    creator: "Bộ phận Hệ thống BU BHBĐ",
    title,
    styles: {
      default: { document: { run: { font: FONT, size: 22 } } },
      paragraphStyles: [
        { id: "Title", name: "Title", basedOn: "Normal", next: "Normal",
          run: { font: FONT, size: 36, bold: true, color: BLUE },
          paragraph: { spacing: { before: 0, after: 240 }, keepNext: true } },
        { id: "Heading1", name: "Heading 1", basedOn: "Normal", next: "Normal", quickFormat: true,
          run: { font: FONT, size: 28, bold: true, color: BLUE },
          paragraph: { spacing: { before: 280, after: 120 }, keepNext: true, outlineLevel: 0 } },
        { id: "Heading2", name: "Heading 2", basedOn: "Normal", next: "Normal", quickFormat: true,
          run: { font: FONT, size: 24, bold: true, color: "333333" },
          paragraph: { spacing: { before: 200, after: 100 }, keepNext: true, outlineLevel: 1 } },
      ],
    },
    numbering: { config: [{ reference: "bullets", levels: [{ level: 0, format: LevelFormat.BULLET, text: "•",
      alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 567, hanging: 283 } } } }] }] },
});
const pageProps = { page: { size: { width: 11906, height: 16838 }, margin: { top: 1134, bottom: 1134, left: 1134, right: 1134 } } };
const hdr = (label) => new Header({ children: [new Paragraph({
        border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: BLUE, space: 4 } },
        children: [new TextRun({ text: `BÁCH HÓA BƯU ĐIỆN  |  Hướng dẫn nghiệp vụ KiotViet  |  ${label}`, size: 18, color: GREY })] })] });
const ftr = () => new Footer({ children: [new Paragraph({ alignment: AlignmentType.CENTER,
        children: [new TextRun({ text: "Trang ", size: 18, color: GREY }), new TextRun({ children: [PageNumber.CURRENT], size: 18, color: GREY }),
                   new TextRun({ text: " / ", size: 18, color: GREY }), new TextRun({ children: [PageNumber.TOTAL_PAGES], size: 18, color: GREY })] })] });

function build(d) {
  return new Document({ ...COMMON(`Hướng dẫn nghiệp vụ KiotViet – ${d.code}. ${d.title}`),
    sections: [{ properties: pageProps, headers: { default: hdr(`Tài liệu ${d.code}`) }, footers: { default: ftr() }, children: body(d) }] });
}


const GROUPS = require("./groups.js");
const QUIZ = require("./quiz.js");
const today = new Date().toLocaleDateString("vi-VN", { timeZone: "Asia/Ho_Chi_Minh", day: "2-digit", month: "2-digit", year: "numeric" });
const GLOSSARY = [
  ["BU BHBĐ", "Ban điều hành chuỗi Bách Hóa Bưu Điện; Bộ phận Hệ thống BU BHBĐ quản lý KiotViet"],
  ["TTĐH", "Trung tâm đặt hàng BU – đặt hàng NCC cho cửa hàng, xác nhận trả hàng NCC"],
  ["TCT", "Tổng công ty Bưu điện Việt Nam"],
  ["NCC", "Nhà cung cấp"],
  ["CHT", "Cửa hàng trưởng"],
  ["PDN", "Phiếu đặt hàng nhập (đơn đặt hàng của TCT/TTĐH)"],
  ["PN", "Phiếu nhập hàng"],
  ["HD / TH / HDD_TH", "Hóa đơn bán hàng / Phiếu trả hàng / Hóa đơn đổi hàng"],
  ["THN", "Phiếu trả hàng nhập (trả NCC)"],
  ["XH / KK", "Phiếu xuất hủy / Phiếu kiểm kho"],
  ["PT / PC", "Phiếu thu / Phiếu chi trên Sổ quỹ (cửa hàng không lập)"],
  ["Cận date", "Hàng còn hạn dùng dưới 30% vòng đời (từ NSX đến HSD)"],
  ["K80", "Khổ giấy in hóa đơn nhiệt rộng 80 mm"],
];
const RULES = [
  "Chỉ nhập kho theo **đơn đặt hàng (PDN) của TCT/TTĐH** bằng nút Tạo phiếu nhập; **không tự tạo phiếu nhập (PO)** (tài liệu 04).",
  "Nhập **đúng số thực nhận**; giao thiếu, thừa, hỏng báo TTĐH (tài liệu 28).",
  "**Kiểm kho**: Lưu tạm, chỉ Hoàn thành khi **BU BHBĐ xác nhận** (tài liệu 06).",
  "**Trả hàng NCC** phải có **xác nhận của TTĐH**, tạo từ phiếu nhập gốc (tài liệu 15).",
  "Cửa hàng **không lập Phiếu thu / Phiếu chi** trên Sổ quỹ (tài liệu 30).",
  "Chọn **đúng phương thức thanh toán**; chọn sai thì nộp tiền theo Báo cáo cuối ngày, không sửa trên hệ thống (tài liệu 14, 29).",
  "**Mỗi người một tài khoản**, không dùng chung; nghỉ việc khóa trong ngày (tài liệu 35).",
  "Không bán hàng trước khi nhập kho (tài liệu 13).",
];
const ordered = () => { const seen = new Set(), out = [];
  for (const [g, codes] of GROUPS) for (const c of codes) { const d = DOCS.find(x => x.code === c); if (d) { out.push([g, d]); seen.add(c); } }
  for (const d of DOCS) if (!seen.has(d.code)) out.push(["Khác", d]);
  return out; };
const center = (text, o = {}) => new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: o.after ?? 120 }, children: [new TextRun({ text, ...o })] });
const h1 = t => new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun(t)] });

function buildCombined() {
  const list = ordered();
  const cover = [
    new Paragraph({ spacing: { before: 2400 }, children: [] }),
    center("TỔNG CÔNG TY BƯU ĐIỆN VIỆT NAM · BÁCH HÓA BƯU ĐIỆN", { size: 22, color: GREY, bold: true }),
    center("BỘ TÀI LIỆU HƯỚNG DẪN NGHIỆP VỤ KIOTVIET", { size: 44, bold: true, color: BLUE, after: 200 }),
    center("Tổng hợp tất cả hướng dẫn cho Đơn vị và Cửa hàng BHBĐ", { size: 26, after: 600 }),
    center(`Gồm ${list.length} tài liệu · Cập nhật ngày ${today}`, { size: 22, bold: true, after: 1600 }),
    center("Bộ phận Hệ thống BU BHBĐ", { size: 22, bold: true }),
    center("Đặng Quốc Thịnh 0966 922 553 · Nguyễn Trọng Thành 0862 894 506", { size: 20, color: GREY }),
    center("Bản web: dangthinh53-lang.github.io/huongdan-kiotviet-bhbd", { size: 20, color: GREY }),
  ];
  const toc = [h1("Mục lục")];
  for (const [g, codes] of GROUPS) {
    const rows = codes.map(c => DOCS.find(x => x.code === c)).filter(Boolean).map(d => [`**${d.code}**`, d.title.charAt(0) + d.title.slice(1).toLowerCase().replace(/kiotviet/g, "KiotViet").replace(/ncc/g, "NCC").replace(/ttđh/g, "TTĐH").replace(/bu bhbđ/g, "BU BHBĐ").replace(/qr/g, "QR").replace(/vat/g, "VAT").replace(/faq/g, "FAQ").replace(/pdn/g, "PDN")]);
    toc.push(new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun(g)] }));
    toc.push(table(rows, [1000, CONTENT_W - 1000], ["Số", "Tài liệu"]));
  }
  toc.push(h1("Quy định bắt buộc cần nhớ"));
  RULES.forEach((r, i) => toc.push(stepPara(i + 1, r)));
  toc.push(h1("Thuật ngữ, viết tắt"));
  toc.push(table(GLOSSARY.map(([a, b]) => [`**${a}**`, b]), [2200, CONTENT_W - 2200], ["Viết tắt", "Ý nghĩa"]));
  const sections = [
    { properties: pageProps, children: cover },
    { properties: pageProps, headers: { default: hdr("Tổng hợp") }, footers: { default: ftr() }, children: toc },
    ...list.map(([g, d]) => ({ properties: pageProps, headers: { default: hdr(`${g}  |  Tài liệu ${d.code}`) }, footers: { default: ftr() }, children: body(d) })),
  ];
  return new Document({ ...COMMON("Bộ tài liệu hướng dẫn nghiệp vụ KiotViet – Tổng hợp"), sections });
}

function buildQuiz() {
  const L = "ABCD";
  const kids = [
    new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 60 }, children: [new TextRun({ text: "HƯỚNG DẪN NGHIỆP VỤ KIOTVIET", bold: true, size: 26, color: GREY })] }),
    new Paragraph({ heading: HeadingLevel.TITLE, alignment: AlignmentType.CENTER, children: [new TextRun("BỘ CÂU HỎI KIỂM TRA")] }),
    table([["Họ tên", ""], ["Cửa hàng / Đơn vị", ""], ["Ngày làm bài", ""], ["Kết quả", `……… / ${QUIZ.length} câu (đạt từ ${Math.ceil(QUIZ.length * 0.8)} câu)`]], [2600, CONTENT_W - 2600]),
    para(`**Cách làm:** mỗi câu chọn **một** đáp án đúng, ghi vào Phiếu trả lời. Đạt khi đúng từ **80%** (${Math.ceil(QUIZ.length * 0.8)}/${QUIZ.length} câu). Làm trực tuyến (tự chấm điểm) tại trang **Kiểm tra** trên bản web.`, { spacing: { before: 160, after: 200 } }),
  ];
  QUIZ.forEach((x, i) => {
    kids.push(new Paragraph({ keepNext: true, spacing: { before: 180, after: 60 }, children: [new TextRun({ text: `Câu ${i + 1}. `, bold: true, color: BLUE }), ...runs(x.q, { bold: true })] }));
    x.o.forEach((o, k) => kids.push(new Paragraph({ keepNext: k < 3, indent: { left: 567 }, spacing: { after: 20 }, children: [new TextRun({ text: `${L[k]}. `, bold: true }), ...runs(o)] })));
  });
  kids.push(new Paragraph({ children: [new PageBreak()] }));
  kids.push(h1("Phiếu trả lời"));
  const rows = []; for (let i = 0; i < QUIZ.length; i += 4) rows.push([0, 1, 2, 3].map(k => i + k < QUIZ.length ? `Câu ${i + k + 1}: ……` : ""));
  kids.push(table(rows.map(r => r), [2409, 2409, 2409, CONTENT_W - 3 * 2409]));
  kids.push(new Paragraph({ children: [new PageBreak()] }));
  kids.push(h1("Đáp án và giải thích (dành cho người chấm)"));
  kids.push(tableSmall({ size: 18, widths: [700, 900, 6638, 1400], header: ["Câu", "Đáp án", "Giải thích", "Tài liệu"],
    rows: QUIZ.map((x, i) => [`${i + 1}`, `**${L[x.a]}**`, x.why, x.doc]) }));
  return new Document({ ...COMMON("Bộ câu hỏi kiểm tra – Hướng dẫn nghiệp vụ KiotViet"),
    sections: [{ properties: pageProps, headers: { default: hdr("Bộ câu hỏi kiểm tra") }, footers: { default: ftr() }, children: kids }] });
}

(async () => {
  for (const d of DOCS) {
    const buf = await Packer.toBuffer(build(d));
    fs.writeFileSync(path.join(OUT, d.file + ".docx"), buf);
    console.log("ok", d.file);
  }
  fs.writeFileSync(path.join(OUT, "HDNV_KiotViet_00_Tong_hop.docx"), await Packer.toBuffer(buildCombined()));
  fs.writeFileSync(path.join(OUT, "HDNV_KiotViet_KT_Bo_cau_hoi_kiem_tra.docx"), await Packer.toBuffer(buildQuiz()));
  console.log("ok tong hop + cau hoi");
})();
