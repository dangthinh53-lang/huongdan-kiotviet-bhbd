// Sinh bộ trang MkDocs từ content.js
const fs = require("fs"), path = require("path");
const DOCS = require("./content.js");
const ROOT = path.join(__dirname, ".."), D = path.join(ROOT, "docs");
fs.rmSync(D, { recursive: true, force: true }); fs.mkdirSync(ROOT, { recursive: true });
fs.mkdirSync(path.join(D, "img"), { recursive: true });
fs.mkdirSync(path.join(D, "stylesheets"), { recursive: true });

const slug = d => d.file.replace("HDNV_KiotViet_", "").toLowerCase().replace(/_/g, "-");
const num = n => `<span class="num">${n}</span>`;
const PUBLIC_SAFE = s => s.replace(/(https:\/\/script\.google\.com\/\S+?)(?= \(|$)/g, "[Mở ứng dụng In tem giá BHBĐ]($1)");
const tbl = (header, rows) => [
  "| " + header.join(" | ") + " |",
  "|" + header.map(() => "---").join("|") + "|",
  ...rows.map(r => "| " + r.map(c => (c || " ").replace(/\|/g, "\\|")).join(" | ") + " |")].join("\n");

const nav = [];
for (const d of DOCS) {
  let fig = 0;
  const L = [];
  L.push(`# ${(d.title.charAt(0) + d.title.slice(1).toLowerCase()).replace(/kiotviet/gi, "KiotViet").replace(/ncc/gi, "NCC")}`);
  L.push("", `<p class="doc-code">TÀI LIỆU ${d.code} · HƯỚNG DẪN NGHIỆP VỤ KIOTVIET</p>`);
  const appUrl = (d.info.flat().join(" ").match(/https:\/\/script\.google\.com\/\S+?(?= |$)/) || [])[0];
  if (appUrl) L.push("", `[:material-tag-outline: Mở ứng dụng In tem giá BHBĐ](${appUrl}){ .md-button .md-button--primary target="_blank" }`, "");
  const vsrc = path.join(__dirname, "video", `${d.code}.mp4`);
  if (fs.existsSync(vsrc)) {
    fs.mkdirSync(path.join(D, "video"), { recursive: true });
    fs.copyFileSync(vsrc, path.join(D, "video", `${d.code}.mp4`));
    L.push("", `!!! video "Video hướng dẫn (có giọng đọc)"`, `    <video controls preload="metadata" playsinline style="width:100%;border-radius:8px" src="../video/${d.code}.mp4"></video>`, "", `    [:material-download: Tải video về máy](video/${d.code}.mp4){ download }`);
  }
  L.push("");
  L.push(tbl(["Thông tin", "Nội dung"], d.info.map(([k, v]) => [`**${k}**`, PUBLIC_SAFE(v)])));
  L.push("");
  L.push(`!!! tip "Cách đọc"\n    Số trong **vòng tròn đỏ** trên ảnh tương ứng với mục ${num(1)} ${num(2)} ${num(3)}… trong phần chữ của bước đó; **khung đỏ** khoanh vùng cần bấm hoặc cần kiểm tra.`);
  L.push("");
  for (const s of d.sections) {
    if (s.nohead) { L.push(`## ${s.h}`, ""); continue; }
    L.push(`${s.h2 ? "###" : "##"} ${s.h}`, "");
    if (s.p) L.push(s.p, "");
    for (const [n, t] of s.steps || []) L.push(n === 0 ? `- ${t}` : `${num(n)} ${t}  `);
    if ((s.steps || []).length) L.push("");
    if (s.after && !s.table) L.push(s.after, "");
    if (s.table) {
      L.push(tbl(s.table.header, s.table.rows.map(r => r.map(c => c && c.startsWith("=") ? "`" + c + "`" : c))), "");
      if (s.after) L.push(s.after, "");
    }
    if (s.formula) {
      const f = s.formula === true ? { title: "SỐ TIỀN NỘP VỀ TỈNH = GIÁ TRỊ − VOUCHER", lines: ["Ví dụ: Giá trị **3.906.805** − Voucher **20.000** = **3.886.805 đồng**", "**Không** lấy số Tiền mặt và Chuyển khoản ở bảng **Tổng kết thu chi** phía trên."] } : s.formula;
      L.push(`!!! important "${f.title}"`, ...f.lines.map(l => "    " + l + "\n"), "");
    }
    if (s.img) {
      fig++;
      fs.copyFileSync(path.join(__dirname, "anh", `${s.img}.jpg`), path.join(D, "img", `${s.img}.jpg`));
      L.push(`<figure markdown="span">\n  ![${s.cap}](img/${s.img}.jpg){ loading=lazy${(require("./sizes.js")[s.img] || [1, 0])[1] > (require("./sizes.js")[s.img] || [1, 0])[0] * 1.5 ? ' width="300"' : ""} }\n  <figcaption>Hình ${fig}. ${s.cap}</figcaption>\n</figure>`, "");
    }
  }
  if (d.notes && d.notes.length) L.push("## Lưu ý và lỗi thường gặp", "", tbl(["Tình huống", "Cách xử lý"], d.notes), "");
  if (d.keys) L.push(`**Phím tắt:** ${d.keys}`, "");
  const name = slug(d) + ".md";
  fs.writeFileSync(path.join(D, name), L.join("\n"));
  nav.push({ code: d.code, title: d.title, name });
}

// Trang chủ
const cap = t => t.charAt(0) + t.slice(1).toLowerCase();
const nice = t => cap(t).replace(/kiotviet/gi, "KiotViet").replace(/ncc/gi, "NCC").replace(/\(tách thuế\)/i, "(tách thuế)");
const ICON = { "01": "cart-outline", "02": "swap-horizontal", "03": "clipboard-text-outline", "04": "truck-delivery-outline", "05": "transfer", "06": "clipboard-check-outline", "07": "delete-outline", "08": "cash-register", "09": "tag-outline", "10": "warehouse", "11": "file-document-outline", "12": "file-search-outline", "13": "chart-box-outline", "14": "cash-sync", "15": "truck-delivery-outline", "16": "receipt-text-remove-outline", "18": "account-switch-outline", "21": "account-star-outline", "23": "rocket-launch-outline", "24": "calendar-check-outline", "25": "file-cancel-outline", "26": "clipboard-clock-outline", "27": "file-percent-outline", "28": "package-variant-closed-check", "29": "qrcode-scan", "30": "cash-multiple", "31": "calendar-alert", "32": "warehouse", "33": "chart-line", "34": "scale-balance", "35": "account-key-outline", "36": "lifebuoy", "37": "frequently-asked-questions", "38": "printer-pos-outline", "39": "alert-octagon-outline", "40": "package-variant-remove", "41": "account-clock-outline", "42": "coffee-maker-outline", "43": "magnify-minus-outline" };
const GROUPS = require("./groups.js");
const short = code => { const d = DOCS.find(x => x.code === code); return d.info[0][1].split(/[.,;]/)[0] + "."; };
const card = code => { const n = nav.find(x => x.code === code); return `-   :material-${ICON[code]}:{ .lg .middle } <span class="code">${code}</span> **${nice(n.title)}**\n\n    ---\n\n    ${short(code)}\n\n    [:octicons-arrow-right-24: Xem hướng dẫn](${n.name})\n`; };
fs.writeFileSync(path.join(D, "index.md"), [
  "---", "hide:", "  - navigation", "  - toc", "---", "",
  '<div class="hero" markdown>',
  '<p class="eyebrow">TỔNG CÔNG TY BƯU ĐIỆN VIỆT NAM · BÁCH HÓA BƯU ĐIỆN</p>',
  "",
  "# Hướng dẫn nghiệp vụ KiotViet",
  "",
  '<p class="lead">Bộ tài liệu thao tác chuẩn cho các Đơn vị và Cửa hàng BHBĐ. Mỗi bước có ảnh chụp màn hình thực tế, <b>số trong vòng tròn đỏ</b> trên ảnh tương ứng với các mục đánh số trong phần chữ.</p>',
  "",
  `[Bắt đầu: Bán hàng tại quầy :material-arrow-right:](${nav[0].name}){ .md-button .md-button--primary } [:material-download: Tải bộ tổng hợp](tong-hop.md){ .md-button .md-button--ghost } [:material-checkbox-marked-circle-outline: Làm bài kiểm tra](kiem-tra.md){ .md-button .md-button--ghost }`,
  "",
  "</div>", "",
  ...GROUPS.flatMap(([g, codes]) => [`## ${g}`, "", '<div class="grid cards" markdown>', "", ...codes.map(card), "</div>", ""]),
  "## Trưng bày cửa hàng", "", '<div class="grid cards" markdown>', "",
  ...require("./baigiang.js").map(b => `-   :material-${b.icon}:{ .lg .middle } **[${b.title}](${b.slug}.md)**\n\n    ---\n\n    ${b.desc}\n`), "</div>", "",
  "## Liên hệ hỗ trợ", "",
  '<div class="contact" markdown>',
  "**Bộ phận Hệ thống BU BHBĐ**", "",
  ":material-phone: **Đặng Quốc Thịnh** – [0966 922 553](tel:0966922553)  ",
  ":material-phone: **Nguyễn Trọng Thành** – [0862 894 506](tel:0862894506)",
  "</div>", "",
].join("\n"));


// ===== Trang Tổng hợp (tải bộ đầy đủ) và Kiểm tra =====
const QUIZ = require("./quiz.js");
fs.mkdirSync(path.join(D, "files"), { recursive: true });
const OUTD = path.join(__dirname, "..", "_out");
const fsz = f => (fs.statSync(path.join(OUTD, f)).size / 1048576).toFixed(1) + " MB";
const FILES = ["HDNV_KiotViet_00_Tong_hop.pdf", "HDNV_KiotViet_00_Tong_hop.docx", "HDNV_KiotViet_KT_Bo_cau_hoi_kiem_tra.docx", "HDNV_KiotViet_KT_Bo_cau_hoi_kiem_tra.pdf"];
for (const f of FILES) fs.copyFileSync(path.join(OUTD, f), path.join(D, "files", f));
const today = new Date().toLocaleDateString("vi-VN", { timeZone: "Asia/Ho_Chi_Minh", day: "2-digit", month: "2-digit", year: "numeric" });
fs.writeFileSync(path.join(D, "tong-hop.md"), [
  "# Tổng hợp bộ tài liệu", "",
  `<p class="doc-code">CẬP NHẬT ${today} · ${DOCS.length} TÀI LIỆU</p>`, "",
  "Toàn bộ hướng dẫn gộp thành **một file**, có trang bìa, mục lục theo nhóm, các quy định bắt buộc và bảng thuật ngữ. File được **tự cập nhật** mỗi khi có tài liệu mới hoặc sửa đổi.", "",
  `[:material-file-pdf-box: Tải bản PDF (${fsz(FILES[0])})](files/${FILES[0]}){ .md-button .md-button--primary download } [:material-file-word-box: Tải bản Word (${fsz(FILES[1])})](files/${FILES[1]}){ .md-button download }`, "",
  "## Danh sách tài liệu", "",
  ...GROUPS.flatMap(([g, codes]) => [`### ${g}`, "", tbl(["Số", "Tài liệu"], codes.map(c => nav.find(x => x.code === c)).filter(Boolean).map(n => [`**${n.code}**`, `[${nice(n.title)}](${n.name})`])), ""]),
].join("\n"));
fs.mkdirSync(path.join(D, "javascripts"), { recursive: true });
fs.writeFileSync(path.join(D, "kiem-tra.md"), [
  "# Kiểm tra kiến thức", "",
  `<p class="doc-code">${QUIZ.length} CÂU · ĐẠT TỪ 80%</p>`, "",
  "Chọn một đáp án cho mỗi câu rồi bấm **Nộp bài** để tự chấm điểm và xem giải thích. Bản in để làm trên giấy:", "",
  `[:material-file-word-box: Đề và đáp án (Word)](files/${FILES[2]}){ .md-button download } [:material-file-pdf-box: Đề và đáp án (PDF)](files/${FILES[3]}){ .md-button download }`, "",
  '<div id="quiz"></div>', "",
  `<script type="application/json" id="quiz-data">${JSON.stringify(QUIZ.map(x => ({ ...x, link: (nav.find(n => n.code === x.doc) || {}).name })))}</script>`, "",
].join("\n"));
fs.writeFileSync(path.join(D, "javascripts", "quiz.js"), `
function renderQuiz(){
  var box=document.getElementById("quiz"), dataEl=document.getElementById("quiz-data");
  if(!box||!dataEl||box.dataset.ready) return; box.dataset.ready=1;
  var Q=JSON.parse(dataEl.textContent), L="ABCD", h="";
  Q.forEach(function(x,i){
    h+='<div class="qz" id="qz'+i+'"><p class="qz-q"><b>Câu '+(i+1)+'.</b> '+x.q.replace(/\\*\\*(.+?)\\*\\*/g,"<b>$1</b>")+'</p>';
    x.o.forEach(function(o,k){ h+='<label class="qz-o"><input type="radio" name="q'+i+'" value="'+k+'"> <b>'+L[k]+'.</b> '+o+'</label>'; });
    h+='<p class="qz-why" hidden></p></div>';
  });
  h+='<p><button class="md-button md-button--primary" id="qz-submit">Nộp bài</button> <button class="md-button" id="qz-reset">Làm lại</button></p><div id="qz-result"></div>';
  box.innerHTML=h;
  document.getElementById("qz-submit").onclick=function(){
    var ok=0, miss=0;
    Q.forEach(function(x,i){
      var el=document.getElementById("qz"+i), sel=el.querySelector("input:checked"), why=el.querySelector(".qz-why");
      el.classList.remove("ok","bad");
      if(!sel){miss++; el.classList.add("bad");}
      else if(+sel.value===x.a){ok++; el.classList.add("ok");}
      else el.classList.add("bad");
      why.hidden=false;
      why.innerHTML=(sel&&+sel.value===x.a?"✅ Đúng. ":"❌ Đáp án đúng: <b>"+L[x.a]+"</b>. ")+x.why+(x.link?' <a href="../'+x.link.replace(/\\.md$/,"/")+'">Xem tài liệu '+x.doc+'</a>':"");
    });
    var pct=Math.round(ok*100/Q.length), pass=pct>=80;
    document.getElementById("qz-result").innerHTML='<div class="admonition '+(pass?"success":"failure")+'"><p class="admonition-title">'+(pass?"ĐẠT":"CHƯA ĐẠT")+': '+ok+'/'+Q.length+' câu ('+pct+'%)</p><p>'+(miss?miss+' câu chưa chọn. ':'')+(pass?'Bạn đã nắm các quy định chính.':'Xem lại các câu sai và tài liệu liên quan rồi làm lại.')+'</p></div>';
    document.getElementById("qz-result").scrollIntoView({behavior:"smooth"});
  };
  document.getElementById("qz-reset").onclick=function(){ box.dataset.ready=""; renderQuiz(); window.scrollTo(0,box.offsetTop-80); };
}
if(window.document$) document$.subscribe(renderQuiz); else document.addEventListener("DOMContentLoaded",renderQuiz);
`);


// ===== Bài giảng dạng slide =====
const BAIGIANG = require("./baigiang.js");
for (const b of BAIGIANG) {
  const src = path.join(__dirname, "baigiang", b.slug), dst = path.join(D, "baigiang", b.slug);
  fs.mkdirSync(dst, { recursive: true });
  const imgs = fs.readdirSync(src).filter(f => f.endsWith(".jpg")).sort();
  for (const f of fs.readdirSync(src)) fs.copyFileSync(path.join(src, f), path.join(dst, f));
  const mb = (fs.statSync(path.join(src, b.pdf)).size / 1048576).toFixed(1);
  const L = [`# ${b.title}`, "", `<p class="doc-code">BÀI GIẢNG · ${imgs.length} SLIDE</p>`, "", b.desc, "",
    `[:material-file-pdf-box: Tải bản PDF (${mb} MB)](baigiang/${b.slug}/${b.pdf}){ .md-button .md-button--primary download }`, "",
    "## Nội dung", "", ...b.parts.map(([t, a, z]) => `- [${t}](#p${a}) – slide ${a}–${z}`), ""];
  for (const [t, a, z] of b.parts) {
    L.push(`## ${t} { #p${a} }`, "");
    for (let i = a; i <= z && i <= imgs.length; i++)
      L.push(`<figure markdown="span">`, `  ![Slide ${i}](baigiang/${b.slug}/${imgs[i - 1]}){ loading=lazy }`, `  <figcaption>Slide ${i}</figcaption>`, `</figure>`, "");
  }
  fs.writeFileSync(path.join(D, `${b.slug}.md`), L.join("\n"));
}

fs.writeFileSync(path.join(D, "stylesheets", "extra.css"), `
.qz{border:1px solid #dde3ea;border-radius:8px;padding:.6rem .9rem;margin:.8rem 0}.qz.ok{border-color:#2e7d32;background:#f1f8f2}.qz.bad{border-color:#c62828;background:#fdf2f2}.qz-q{margin:.2rem 0 .4rem}.qz-o{display:block;padding:.2rem .3rem;cursor:pointer;border-radius:4px}.qz-o:hover{background:#eef4fb}.qz-why{font-size:.85em;margin:.4rem 0 .1rem}
:root{
  --vnp-blue:#005299; --vnp-navy:#002060; --vnp-yellow:#FDB813; --vnp-yellow2:#FFC000; --vnp-text:#53585F;
  --md-primary-fg-color:#005299; --md-primary-fg-color--light:#2f74b5; --md-primary-fg-color--dark:#002060;
  --md-accent-fg-color:#FDB813; --md-typeset-a-color:#005299;
  --md-text-font:Arial,Helvetica,sans-serif; --md-code-font:Consolas,monospace;
}
body,.md-typeset{font-family:Arial,Helvetica,sans-serif}
.md-typeset{color:#2b2f33}
/* Thanh trên cùng: xanh + viền vàng */
.md-header{background:var(--vnp-blue);border-bottom:4px solid var(--vnp-yellow);box-shadow:none}
.md-header__title{font-weight:700}
.md-header__button.md-logo .md-icon svg,.md-header__button.md-logo svg{fill:var(--vnp-yellow)}
.md-search__form{background:rgba(255,255,255,.15)}
/* Tiêu đề */
.md-typeset h1{color:var(--vnp-blue);font-weight:700;margin-bottom:.2em}
.md-typeset h1 + .doc-code{margin-top:0}
.doc-code{display:inline-block;background:var(--vnp-yellow);color:var(--vnp-navy);font-weight:700;font-size:.62rem;letter-spacing:.06em;padding:.25em .8em;border-radius:2px}
.md-typeset h2{color:var(--vnp-blue);font-weight:700;border-left:6px solid var(--vnp-yellow);padding-left:.55em;margin-top:2em}
.md-typeset h3{color:var(--vnp-navy);font-weight:700}
/* Menu trái */
.md-nav__link--active,.md-nav__item .md-nav__link--active{color:var(--vnp-blue)!important;font-weight:700}
.md-nav--primary .md-nav__title{color:var(--vnp-blue)}
/* Số bước */
.num{display:inline-flex;align-items:center;justify-content:center;width:1.55em;height:1.55em;border-radius:50%;background:#E53935;color:#fff;font-weight:700;font-size:.78em;margin-right:.4em;vertical-align:.08em;box-shadow:0 0 0 2px #fff,0 0 0 3px #E53935}
/* Ảnh */
.md-typeset figure img{border:1px solid #dfe3e8;border-radius:6px;box-shadow:0 2px 10px rgba(0,32,96,.08)}
.md-typeset figcaption{font-style:italic;color:var(--vnp-text);max-width:100%}
/* Bảng */
.md-typeset table:not([class]){font-size:.74rem;border:1px solid #dfe3e8;border-radius:6px;overflow:hidden}
.md-typeset table:not([class]) th{background:var(--vnp-blue);color:#fff;font-weight:700}
.md-typeset table:not([class]) tr:nth-child(even) td{background:#f5f8fc}
.md-typeset table:not([class]) td:first-child strong{color:var(--vnp-navy)}
/* Hộp ghi chú */
.md-typeset .admonition.tip,.md-typeset details.tip{border-color:var(--vnp-blue)}
.md-typeset .tip>.admonition-title{background:rgba(0,82,153,.08)}
.md-typeset .tip>.admonition-title::before{background-color:var(--vnp-blue)}
.md-typeset .admonition.important{border:2px solid var(--vnp-yellow);background:#fffbea}
.md-typeset .important>.admonition-title{background:var(--vnp-yellow);color:var(--vnp-navy);font-weight:700;font-size:.8rem}
.md-typeset .important>.admonition-title::before{background-color:var(--vnp-navy);-webkit-mask-image:var(--md-admonition-icon--warning);mask-image:var(--md-admonition-icon--warning)}
/* Trang chủ */
.hero{position:relative;overflow:hidden;background:linear-gradient(135deg,var(--vnp-blue) 0%,var(--vnp-navy) 100%);color:#fff;border-radius:10px;padding:2.4rem 2.2rem 2.2rem;margin:.5rem 0 1.5rem}
.hero::after{content:"";position:absolute;top:0;right:0;width:0;height:0;border-top:120px solid var(--vnp-yellow);border-left:120px solid transparent}
.hero h1{color:#fff;font-size:2rem;margin:.2em 0 .4em}
.hero .eyebrow{color:var(--vnp-yellow);font-weight:700;font-size:.66rem;letter-spacing:.08em;margin:0}
.hero .lead{font-size:.86rem;max-width:40rem;opacity:.95}
.hero .md-button{margin:.6em .5em 0 0}
.md-typeset .admonition.video{border-color:var(--vnp-blue)}.md-typeset .video>.admonition-title{background:rgba(0,82,153,.1)}.md-typeset .video>.admonition-title::before{background-color:var(--vnp-blue);-webkit-mask-image:var(--md-admonition-icon--example);mask-image:var(--md-admonition-icon--example)}
.md-typeset .md-button--primary{background:var(--vnp-yellow);border-color:var(--vnp-yellow);color:var(--vnp-navy)!important;font-weight:700}
.md-typeset .md-button--primary:hover{background:var(--vnp-yellow2);border-color:var(--vnp-yellow2)}
.md-typeset .hero .md-button--ghost{color:#fff!important;border-color:rgba(255,255,255,.7)}
.md-typeset .hero .md-button--ghost:hover{background:rgba(255,255,255,.12)}
.md-typeset .grid.cards>ul>li{border:1px solid #dfe3e8;border-top:4px solid var(--vnp-blue);border-radius:8px;transition:transform .15s,box-shadow .15s}
.md-typeset .grid.cards>ul>li:hover{transform:translateY(-2px);box-shadow:0 6px 18px rgba(0,32,96,.12);border-top-color:var(--vnp-yellow)}
.md-typeset .grid.cards .lg{color:var(--vnp-blue)}
.md-typeset .grid.cards hr{margin:.5em 0!important}
.code{display:inline-block;background:var(--vnp-yellow);color:var(--vnp-navy);font-weight:700;border-radius:3px;padding:0 .4em;margin:0 .3em 0 .2em;font-size:.75em}
.contact{background:#f5f8fc;border-left:6px solid var(--vnp-yellow);border-radius:6px;padding:1rem 1.2rem}
.contact .twemoji,.contact svg{color:var(--vnp-blue)}
/* Chân trang */
.md-footer,.md-footer-meta{background:var(--vnp-navy)}
.md-footer-meta{border-top:4px solid var(--vnp-yellow)}
@media screen and (max-width:44.9em){.hero{padding:1.6rem 1.2rem}.hero h1{font-size:1.5rem}.hero::after{border-top-width:70px;border-left-width:70px}}
`);

const yml = `site_name: Hướng dẫn nghiệp vụ KiotViet – BHBĐ
site_description: Bộ tài liệu hướng dẫn nghiệp vụ KiotViet cho các cửa hàng Bách Hóa Bưu Điện
copyright: Tổng công ty Bưu điện Việt Nam · Bách Hóa Bưu Điện – Bộ phận Hệ thống BU BHBĐ
theme:
  name: material
  language: vi
  font: false
  icon:
    logo: material/storefront-outline
  favicon: assets/favicon.svg
  palette:
    primary: custom
    accent: custom
  features:
    - navigation.instant
    - navigation.top
    - navigation.footer
    - search.highlight
    - toc.follow
extra:
  generator: false
extra_css:
  - stylesheets/extra.css
extra_javascript:
  - javascripts/quiz.js
markdown_extensions:
  - admonition
  - attr_list
  - md_in_html
  - tables
  - pymdownx.emoji:
      emoji_index: !!python/name:material.extensions.emoji.twemoji
      emoji_generator: !!python/name:material.extensions.emoji.to_svg
  - toc:
      permalink: true
plugins:
  - search:
      lang: en
nav:
  - Trang chủ: index.md
  - "Tổng hợp – tải bộ đầy đủ": tong-hop.md
  - "Kiểm tra kiến thức": kiem-tra.md
${require("./baigiang.js").map(b => `  - "Trưng bày: ${b.title}": ${b.slug}.md`).join("\n")}
${nav.map(n => `  - "${n.code}. ${nice(n.title).replace(/"/g, "'")}": ${n.name}`).join("\n")}
`;
fs.writeFileSync(path.join(ROOT, "mkdocs.yml"), yml);
fs.mkdirSync(path.join(D, "assets"), { recursive: true });
fs.writeFileSync(path.join(D, "assets", "favicon.svg"), '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="12" fill="#005299"/><path d="M64 0v26L38 0z" fill="#FDB813"/><text x="30" y="44" font-family="Arial" font-weight="700" font-size="26" fill="#fff" text-anchor="middle">BĐ</text></svg>');

console.log("pages:", nav.length + 1);
