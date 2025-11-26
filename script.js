// SCRIPT.JS — Logic cho quiz

let idx = 0;
let answers = [];
let essayIdx = 0;
let essayAnswers = [];

// Các phần tử DOM
const elQ = document.getElementById("question");
const elProg = document.getElementById("progress");
const elFeedback = document.getElementById("feedback");
const elScore = document.getElementById("score");
const elReview = document.getElementById("review");
const elResultList = document.getElementById("result-list");

// Essay elements
const elEssayQ = document.getElementById("essay-question");
const elEssayHint = document.getElementById("essay-hint-text");
const elEssayAnswer = document.getElementById("essay-answer");
const elEssayProg = document.getElementById("essay-progress");
const elEssayReview = document.getElementById("essay-review");
const elEssayResultList = document.getElementById("essay-result-list");

// TAB SYSTEM
const tabBtns = document.querySelectorAll(".tab-btn");
const tabContents = document.querySelectorAll(".tab-content");

tabBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const tabId = btn.getAttribute("data-tab");

    // Remove active class from all
    tabBtns.forEach((b) => b.classList.remove("active"));
    tabContents.forEach((c) => c.classList.remove("active"));

    // Add active class
    btn.classList.add("active");
    document.getElementById(tabId).classList.add("active");

    if (tabId === "true-false") {
      render();
    } else {
      if (essayAnswers.length === 0) {
        initEssay();
      } else {
        renderEssay();
      }
    }
  });
});

// ==================== TRUE/FALSE ====================

function initQuiz() {
  answers = Array(questions.length).fill(null);
  idx = 0;
  render();
}

function render() {
  const cur = questions[idx];
  elQ.textContent = `${idx + 1}. ${cur.q}`;
  elProg.textContent = `Câu ${idx + 1} / ${questions.length}`;

  const prev = answers[idx];
  elFeedback.textContent =
    prev === null ? "" : prev === cur.a ? "✅ Đúng" : "❌ Sai";

  elScore.textContent = `Điểm hiện tại: ${score()} / ${questions.length}`;
  elReview.style.display = "none";
}

function score() {
  return answers.reduce((t, ans, i) => t + (ans === questions[i].a ? 1 : 0), 0);
}

function choose(val) {
  answers[idx] = val;
  const correct = val === questions[idx].a;
  elFeedback.textContent = correct ? "✅ Đúng" : "❌ Sai";
  elScore.textContent = `Điểm hiện tại: ${score()} / ${questions.length}`;

  if (idx < questions.length - 1) {
    idx++;
    setTimeout(render, 200);
  } else {
    showResults();
  }
}

function showResults() {
  elReview.style.display = "block";

  const total = questions.length;
  const correct = score();
  document.getElementById(
    "result-summary"
  ).innerHTML = `<strong>Kết quả: ${correct} / ${total}</strong>`;

  elResultList.innerHTML = "";

  questions.forEach((q, i) => {
    const div = document.createElement("div");
    div.className = "result-item";

    const user =
      answers[i] === null ? "Không trả lời" : answers[i] ? "True" : "False";
    const ok = answers[i] === q.a;

    div.innerHTML = `
      <strong>${i + 1}.</strong> ${q.q}<br>
      <span class="small">Đáp án đúng: <strong>${
        q.a ? "True" : "False"
      }</strong> — Của bạn: <strong>${user}</strong> ${ok ? "✅" : "❌"}</span>
    `;

    elResultList.appendChild(div);
  });
}

// ==================== ESSAY ====================

function initEssay() {
  essayAnswers = Array(essayQuestions.length).fill("");
  essayIdx = 0;
  renderEssay();
}

function renderEssay() {
  const cur = essayQuestions[essayIdx];
  elEssayQ.textContent = `${essayIdx + 1}. ${cur.q}`;
  elEssayAnswer.value = essayAnswers[essayIdx] || "";
  elEssayProg.textContent = `Câu ${essayIdx + 1} / ${essayQuestions.length}`;
  elEssayReview.style.display = "none";
}

function saveEssayAnswer() {
  essayAnswers[essayIdx] = elEssayAnswer.value;
}

function nextEssay() {
  saveEssayAnswer();
  if (essayIdx < essayQuestions.length - 1) {
    essayIdx++;
    renderEssay();
  }
}

function prevEssay() {
  saveEssayAnswer();
  if (essayIdx > 0) {
    essayIdx--;
    renderEssay();
  }
}

function skipEssay() {
  essayAnswers[essayIdx] = "";
  nextEssay();
}

function checkEssayAnswer() {
  const userAnswer = elEssayAnswer.value.trim().toLowerCase();
  const hint = essayQuestions[essayIdx].hint.toLowerCase();

  const elCheck = document.getElementById("essay-check");
  const elCheckResult = document.getElementById("essay-check-result");
  const elCheckFeedback = document.getElementById("essay-check-feedback");

  if (!userAnswer) {
    elCheckResult.textContent = "⚠️ Vui lòng nhập câu trả lời";
    elCheck.className = "essay-check";
    elCheck.style.display = "block";
    return;
  }

  // Kiểm tra bằng cách tìm từ khóa trong hint
  const keywords = hint
    .split(/,|&|and|\s+and\s+/)
    .map((k) => k.trim())
    .filter((k) => k.length > 3);
  const matchedKeywords = keywords.filter((kw) => userAnswer.includes(kw));
  const matchPercentage = matchedKeywords.length / keywords.length;

  elCheck.style.display = "block";

  if (matchPercentage >= 0.7) {
    elCheck.className = "essay-check correct";
    elCheckResult.textContent = "✅ Câu trả lời tốt!";
    elCheckFeedback.innerHTML = `<strong>Gợi ý:</strong> ${essayQuestions[essayIdx].hint}`;
  } else if (matchPercentage >= 0.4) {
    elCheck.className = "essay-check";
    elCheckResult.textContent = "⚠️ Đáp án:";
    elCheckFeedback.innerHTML = `<strong>Gợi ý:</strong> ${essayQuestions[essayIdx].hint}`;
  } else {
    elCheck.className = "essay-check incorrect";
    elCheckResult.textContent = "❌ Câu trả lời chưa đúng";
    elCheckFeedback.innerHTML = `<strong>Gợi ý:</strong> ${essayQuestions[essayIdx].hint}`;
  }
}

function showEssayResults() {
  saveEssayAnswer();
  elEssayReview.style.display = "block";

  elEssayResultList.innerHTML = "";

  essayQuestions.forEach((q, i) => {
    const div = document.createElement("div");
    div.className = "result-item";

    const userAnswer = essayAnswers[i] || "Không trả lời";
    const hasAnswer = essayAnswers[i].trim().length > 0;

    div.innerHTML = `
      <strong>${i + 1}.</strong> ${q.q}<br>
      <div class="small" style="margin-top: 8px; padding: 8px; background: #f5f5f5; border-radius: 4px;">
        <strong>Câu trả lời của bạn:</strong><br>
        ${userAnswer || "<em>Không có trả lời</em>"}
      </div>
      <div class="small" style="margin-top: 6px; padding: 8px; background: #fffacd; border-radius: 4px;">
        <strong>Gợi ý:</strong><br>
        ${q.hint}
      </div>
    `;

    elEssayResultList.appendChild(div);
  });
}

// Nút điều khiển TRUE/FALSE
document.getElementById("btn-true").onclick = () => choose(true);
document.getElementById("btn-false").onclick = () => choose(false);
document.getElementById("btn-skip").onclick = () => {
  answers[idx] = null;
  if (idx < questions.length - 1) idx++;
  render();
};

document.getElementById("btn-next").onclick = () => {
  if (idx < questions.length - 1) idx++;
  render();
};

document.getElementById("btn-prev").onclick = () => {
  if (idx > 0) idx--;
  render();
};

document.getElementById("btn-restart").onclick = initQuiz;

document.getElementById("btn-export").onclick = () => {
  const data = { questions, answers, score: score() };
  const blob = new Blob([JSON.stringify(data, null, 2)], {
    type: "application/json",
  });
  const url = URL.createObjectURL(blob);

  const a = document.createElement("a");
  a.href = url;
  a.download = "quiz-results.json";
  a.click();

  URL.revokeObjectURL(url);
};

// Nút điều khiển ESSAY
document.getElementById("btn-essay-check").onclick = checkEssayAnswer;
document.getElementById("btn-essay-next").onclick = () => {
  if (essayIdx < essayQuestions.length - 1) {
    nextEssay();
  } else {
    showEssayResults();
  }
};
document.getElementById("btn-essay-prev").onclick = prevEssay;
document.getElementById("btn-essay-skip").onclick = skipEssay;
document.getElementById("btn-essay-restart").onclick = initEssay;

document.getElementById("btn-essay-export").onclick = () => {
  const data = { essayQuestions, essayAnswers };
  const blob = new Blob([JSON.stringify(data, null, 2)], {
    type: "application/json",
  });
  const url = URL.createObjectURL(blob);

  const a = document.createElement("a");
  a.href = url;
  a.download = "essay-results.json";
  a.click();

  URL.revokeObjectURL(url);
};

// Khởi tạo
initQuiz();
