// ตัวไล่โค้ด: trace.run(step) จำลองโปรแกรม แล้วเรียก step(บรรทัด, ตัวแปร, คำอธิบาย, ผลบนจอ)
function buildSteps(trace) {
  const steps = [];
  let out = "";
  trace.run((line, vars, note, print) => {
    if (print !== undefined) out += print;
    steps.push({ line, vars: JSON.parse(JSON.stringify(vars)), note, out });
  });
  return steps;
}

function showTrace(root, trace) {
  const steps = buildSteps(trace);
  let n = 0;
  const card = el("div", "card", "<h3>" + esc(trace.title) + "</h3>");
  const code = el("pre", "trace-code", trace.code.split("\n").map((t, i) =>
    "<div><span>" + (i + 1) + "</span>" + esc(t) + "</div>").join(""));
  const note = el("p"), vars = el("div"), out = el("pre", "console");
  const nav = el("div", "row"), count = el("span", "dim");
  const button = (label, to) => {
    const b = el("button", "", label);
    b.onclick = () => { n = Math.max(0, Math.min(steps.length - 1, to())); draw(); };
    nav.append(b);
  };
  button("⏮ เริ่มใหม่", () => 0);
  button("← ย้อน", () => n - 1);
  button("ถัดไป →", () => n + 1);
  nav.append(count);

  function box(label, value, changed) {
    return "<div class='box" + (changed ? " changed" : "") + "'><small>" + esc(label) +
      "</small><b>" + esc(value) + "</b></div>";
  }
  function draw() {
    const s = steps[n], before = n ? steps[n - 1].vars : {};
    [...code.children].forEach((d, i) => d.classList.toggle("now", i + 1 === s.line));
    note.innerHTML = fmt(s.note);
    let single = "", arrays = "";
    for (const [name, v] of Object.entries(s.vars)) {
      if (Array.isArray(v)) {
        arrays += "<div class='boxes'>" + v.map((x, i) =>
          box(name + "[" + i + "]", x, before[name] && before[name][i] !== x)).join("") + "</div>";
      } else single += box(name, v, before[name] !== v);
    }
    vars.innerHTML = "<div class='boxes'>" + single + "</div>" + arrays;
    out.textContent = s.out;
    count.textContent = "ขั้น " + (n + 1) + " / " + steps.length;
  }
  card.append(nav, code, note, vars, el("div", "dim", "หน้าจอ (output)"), out);
  root.append(card);
  draw();
}
