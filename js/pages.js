// วาดหน้าแรก หน้าบทเรียน และหน้าทบทวน
const app = document.getElementById("app");

function renderSection(s) {
  const box = el("section");
  box.append(el("h2", "", fmt(s.h)));
  if (s.p) s.p.forEach(t => box.append(el("p", "", fmt(t))));
  if (s.list) box.append(el("ul", "", s.list.map(t => "<li>" + fmt(t) + "</li>").join("")));
  if (s.table) box.append(el("div", "table", "<table>" + s.table.map((r, i) => "<tr>" +
    r.map(c => (i ? "<td>" : "<th>") + fmt(c) + (i ? "</td>" : "</th>")).join("") + "</tr>").join("") + "</table>"));
  if (s.code) box.append(el("pre", "", esc(s.code)));
  return box;
}
function trapList(w) {
  return el("div", "card trap", "<ul>" + w.traps.map(t => "<li>" + fmt(t) + "</li>").join("") + "</ul>");
}
function tabs(items) {
  const bar = el("div", "tabs"), body = el("div");
  items.forEach(([label, render], i) => {
    const b = el("button", "", label);
    b.onclick = () => {
      [...bar.children].forEach(x => x.classList.toggle("on", x === b));
      body.innerHTML = "";
      render(body);
    };
    bar.append(b);
    if (!i) b.click();
  });
  app.append(bar, body);
}

function home() {
  app.append(el("h1", "", "ทบทวน C Programming"),
    el("p", "dim", "040613212 Computer Programming II · อ่านสรุป → ไล่โค้ด → ทำควิซ → เขียนโค้ดเอง"));
  const grid = el("div", "grid");
  WEEKS.forEach(w => {
    const p = Store.percent(w);
    const a = el("a", "card", "<span class='tag'>WEEK " + w.id + "</span><h3>" + esc(w.title) +
      "</h3><div class='dim'>" + esc(w.sub) + "</div><div class='bar'><i style='width:" + p +
      "%'></i></div><small class='dim'>คืบหน้า " + p + "%</small>");
    a.href = "lesson.html?w=" + w.id;
    grid.append(a);
  });
  app.append(grid);
  app.append(renderSection({ h: "คะแนนในวิชานี้ (จากสไลด์ Week 1)", table: [
    ["การสอบ / งาน", "สัปดาห์", "คะแนน"], ["Quiz 1", "7", "10"], ["Midterm", "8", "35"],
    ["Quiz 2", "16", "10"], ["Final", "17", "35"], ["Lab", "-", "5"], ["เข้าเรียน", "-", "5"]] }));
}

function lesson() {
  const id = Number(new URLSearchParams(location.search).get("w")) || 1;
  const w = WEEKS.find(x => x.id === id) || WEEKS[0];
  document.title = "Week " + w.id + " · " + w.title;
  app.append(el("span", "tag", "WEEK " + w.id), el("h1", "", esc(w.title)), el("p", "dim", esc(w.sub)));
  tabs([
    ["📖 สรุป", root => {
      w.sections.forEach(s => root.append(renderSection(s)));
      root.append(el("h2", "", "⚠️ จุดพลาดบ่อย"), trapList(w));
    }],
    ["🔍 ไล่โค้ด", root => w.traces.forEach(t => showTrace(root, t))],
    ["❓ ควิซ", root => {
      const s = Store.week(w.id);
      root.append(el("p", "dim", "คะแนนดีที่สุด: " + s.quiz + " / " + w.quiz.length));
      const area = el("div");
      root.append(area);
      runQuiz(area, w.quiz, score => { s.quiz = Math.max(s.quiz, score); Store.save(); });
    }],
    ["⌨️ เขียนโค้ด", root => {
      root.append(el("p", "dim", "เขียนและรันในคอมไพเลอร์ของคุณก่อน แล้วค่อยเปิดคำใบ้หรือเฉลย (เฉลยเป็นวิธีหนึ่ง ไม่ใช่วิธีเดียว)"));
      const s = Store.week(w.id);
      w.challenges.forEach((c, i) => {
        const card = el("div", "card", "<h3>" + (i + 1) + ". " + esc(c.title) + "</h3><p>" + fmt(c.task) + "</p>" +
          "<div class='dim'>ตัวอย่าง input</div><pre>" + esc(c.input || "(ไม่มี)") + "</pre>" +
          "<div class='dim'>output ที่ต้องได้</div><pre>" + esc(c.output) + "</pre>" +
          "<details><summary>คำใบ้</summary><p>" + fmt(c.hint) + "</p></details>" +
          "<details><summary>เฉลย</summary><pre>" + esc(c.solution) + "</pre></details>");
        const label = el("label", "done", "<input type='checkbox'> ทำได้เองแล้ว");
        const check = label.querySelector("input");
        check.checked = !!s.done[c.title];
        check.onchange = () => { s.done[c.title] = check.checked; Store.save(); };
        card.append(label);
        root.append(card);
      });
    }]
  ]);
}

function review() {
  app.append(el("h1", "", "ทบทวนก่อนสอบ"));
  tabs([
    ["📋 สรุปสั้น", root => WEEKS.forEach(w => root.append(
      renderSection({ h: "Week " + w.id + " · " + w.title, table: [["จำ", "ความหมาย"], ...w.cheat] })))],
    ["⚠️ จุดพลาด", root => WEEKS.forEach(w =>
      root.append(el("h2", "", "Week " + w.id), trapList(w)))],
    ["🎲 ควิซรวม 20 ข้อ", root => runQuiz(root, shuffle(WEEKS.flatMap(w => w.quiz)).slice(0, 20))]
  ]);
}

({ home, lesson, review })[document.body.dataset.page]();
