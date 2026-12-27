// ฟังก์ชันกลาง: ลงทะเบียนบทเรียน, สร้าง HTML, เก็บความคืบหน้า
const WEEKS = [];
function addWeek(w) { WEEKS.push(w); }

function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
// `โค้ด` และ **ตัวหนา**
function fmt(s) {
  return String(s).split("`").map((part, i) =>
    i % 2 ? "<code>" + esc(part) + "</code>"
          : esc(part).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
  ).join("");
}
function el(tag, cls, html) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (html !== undefined) e.innerHTML = html;
  return e;
}

const Store = {
  data: (() => {
    try { return JSON.parse(localStorage.getItem("cstudy")) || {}; }
    catch (e) { return {}; }
  })(),
  week(id) { return this.data[id] || (this.data[id] = { quiz: 0, done: {} }); },
  save() {
    try { localStorage.setItem("cstudy", JSON.stringify(this.data)); } catch (e) {}
  },
  percent(w) {
    const s = this.week(w.id);
    const q = w.quiz.length ? Math.min(s.quiz / w.quiz.length, 1) : 0;
    const done = w.challenges.filter(c => s.done[c.title]).length;
    return Math.round((q + done / w.challenges.length) * 50);
  }
};
