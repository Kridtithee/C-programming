// ควิซทีละข้อ ตัวเลือกถูกสลับทุกครั้ง (ในไฟล์ data ตัวเลือกแรกคือคำตอบที่ถูก)
function shuffle(a) {
  const r = a.slice();
  for (let i = r.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [r[i], r[j]] = [r[j], r[i]];
  }
  return r;
}

function runQuiz(root, questions, onFinish) {
  const list = shuffle(questions);
  let i = 0, score = 0;
  const missed = [];
  function show() {
    root.innerHTML = "";
    if (i === list.length) {
      if (onFinish) onFinish(score);
      root.append(el("div", "card", "<h3>ได้ " + score + " / " + list.length + " คะแนน</h3>" +
        (missed.length ? "<p>ข้อที่ควรทบทวน:</p><ul>" + missed.map(q =>
          "<li>" + fmt(q.q) + " <span class='dim'>— " + fmt(q.why) + "</span></li>").join("") + "</ul>"
          : "<p>ถูกหมดทุกข้อ</p>")));
      const again = el("button", "", "ทำใหม่");
      again.onclick = () => runQuiz(root, questions, onFinish);
      root.append(again);
      return;
    }
    const q = list[i];
    root.append(el("p", "dim", "ข้อ " + (i + 1) + " / " + list.length));
    root.append(el("h3", "", fmt(q.q)));
    if (q.code) root.append(el("pre", "", esc(q.code)));
    const buttons = shuffle(q.options).map(text => {
      const b = el("button", "opt", esc(text));
      b.onclick = () => {
        const ok = text === q.options[0];
        if (ok) score++; else { missed.push(q); b.classList.add("wrong"); }
        buttons.forEach(x => {
          x.disabled = true;
          if (x.textContent === q.options[0]) x.classList.add("right");
        });
        root.append(el("div", "card", (ok ? "✅ ถูกต้อง " : "❌ ยังไม่ถูก ") + fmt(q.why)));
        const next = el("button", "", "ข้อต่อไป →");
        next.onclick = () => { i++; show(); };
        root.append(next);
      };
      root.append(b);
      return b;
    });
  }
  show();
}
