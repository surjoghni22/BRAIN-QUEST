const $ = (id) => document.getElementById(id);
const views = ["homeView", "quizView", "resultView", "historyView"];
const STORE = "brainquest-data";
const PASS_PERCENT = 70; // score needed to earn a certificate

let data = load();           // saved progress
let topic = null;            // current topic
let index = 0;               // current question number
let score = 0;               // correct answers so far
let answered = false;

function load() {
  try { return JSON.parse(localStorage.getItem(STORE)) || { history: [] }; }
  catch { return { history: [] }; }
}
function save() {
  try { localStorage.setItem(STORE, JSON.stringify(data)); } catch {}
}
function show(id) { views.forEach(v => $(v).hidden = v !== id); }

/* ---------- Home ---------- */
function renderHome() {
  const h = data.history;
  const right = h.reduce((s, r) => s + r.score, 0);
  const total = h.reduce((s, r) => s + r.total, 0);
  $("statDone").textContent = h.length;
  $("statAcc").textContent = total ? Math.round(right / total * 100) + "%" : "0%";
  $("statCert").textContent = new Set(h.filter(r => r.percent >= PASS_PERCENT).map(r => r.topicId)).size;

  $("topics").innerHTML = "";
  TOPICS.forEach(t => {
    const played = h.some(r => r.topicId === t.id);
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <div class="row">
        <div class="icon" style="background:${t.color}">${t.icon}</div>
        <span class="badge ${t.level}">${t.level}</span>
      </div>
      <h4>${t.name}</h4>
      <p>${t.desc}</p>
      <div class="foot"><span>${t.questions.length} questions</span>
        <button class="primary">${played ? "Continue" : "Start"}</button></div>`;
    card.querySelector("button").onclick = () => startQuiz(t);
    $("topics").appendChild(card);
  });
  show("homeView");
}

/* ---------- Quiz ---------- */
function startQuiz(t) {
  topic = t; index = 0; score = 0;
  $("quizTitle").textContent = t.name + " Quiz";
  showQuestion();
  show("quizView");
}

function showQuestion() {
  const q = topic.questions[index];
  answered = false;
  $("quizCount").textContent = `Question ${index + 1} of ${topic.questions.length}`;
  $("barFill").style.width = (index / topic.questions.length * 100) + "%";
  $("questionText").textContent = q.q;
  $("feedback").textContent = "";
  $("nextBtn").disabled = true;
  $("nextBtn").textContent = index === topic.questions.length - 1 ? "Finish" : "Next";

  $("options").innerHTML = "";
  q.options.forEach((text, i) => {
    const b = document.createElement("button");
    b.className = "opt";
    b.textContent = text;
    b.onclick = () => selectAnswer(i);
    $("options").appendChild(b);
  });
}

function selectAnswer(i) {
  if (answered) return;
  answered = true;
  const q = topic.questions[index];
  const buttons = $("options").children;
  [...buttons].forEach((b, n) => {
    b.disabled = true;
    if (n === q.answer) b.classList.add("correct");
  });
  if (i === q.answer) { score++; $("feedback").textContent = "Correct!"; }
  else { buttons[i].classList.add("wrong"); $("feedback").textContent = "Not quite."; }
  $("nextBtn").disabled = false;
}

// Button click event: move to the next question or finish
$("nextBtn").addEventListener("click", () => {
  index++;
  if (index < topic.questions.length) showQuestion();
  else finishQuiz();
});

/* ---------- Result ---------- */
function finishQuiz() {
  const total = topic.questions.length;
  const percent = Math.round(score / total * 100);
  data.history.unshift({ topicId: topic.id, topic: topic.name, score, total, percent, date: new Date().toLocaleDateString() });
  save();
  $("scoreText").textContent = `${score} / ${total}`;
  $("scoreMsg").textContent = percent >= PASS_PERCENT
    ? `${percent}% – Great job! You earned a ${topic.name} certificate.`
    : `${percent}% – Keep practicing. You need ${PASS_PERCENT}% for a certificate.`;
  show("resultView");
}

/* ---------- History ---------- */
function renderHistory() {
  const list = $("historyList");
  list.innerHTML = data.history.length
    ? data.history.map(r => `<div class="history-row"><span>${r.topic} · ${r.date}</span><b>${r.score}/${r.total} (${r.percent}%)</b></div>`).join("")
    : '<p class="muted">No quizzes yet. Pick a topic to get started.</p>';
  show("historyView");
}

/* ---------- Buttons ---------- */
$("retryBtn").onclick = () => startQuiz(topic);
$("homeBtn").onclick = renderHome;
$("quitBtn").onclick = renderHome;
$("historyBtn").onclick = renderHistory;
$("historyBack").onclick = renderHome;
$("resetBtn").onclick = () => { data = { history: [] }; save(); renderHome(); };

renderHome();