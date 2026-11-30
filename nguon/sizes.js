// Đọc kích thước ảnh JPG trong thư mục anh/ (không cần khai báo tay)
const fs = require("fs"), path = require("path");
function jpgSize(file) {
  const b = fs.readFileSync(file); let i = 2;
  while (i < b.length) {
    if (b[i] !== 0xFF) { i++; continue; }
    const m = b[i + 1], len = b.readUInt16BE(i + 2);
    if (m >= 0xC0 && m <= 0xCF && ![0xC4, 0xC8, 0xCC].includes(m)) return [b.readUInt16BE(i + 7), b.readUInt16BE(i + 5)];
    i += 2 + len;
  }
  throw new Error("Không đọc được kích thước ảnh " + file);
}
const cache = {};
module.exports = new Proxy({}, { get: (_, name) => {
  if (typeof name !== "string") return undefined;
  if (!(name in cache)) { const f = path.join(__dirname, "anh", name + ".jpg"); cache[name] = fs.existsSync(f) ? jpgSize(f) : undefined; }
  return cache[name];
} });
