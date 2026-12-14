"use strict";

let session;

function begin(items) {
    if (!items.length) {
        alert("該当する問題がありません。出題設定を変更してください。");
        return;
    }
    session = new Practice(items, byId("random").checked);
    showQuestion(session);
}

function submitAnswer(choice) {
    if (session.answered) return;
    session.grade(choice);
    showFeedback(session, choice);
}

function nextQuestion() {
    session.advance();
    if (session.current) {
        showQuestion(session);
    } else {
        showSummary(session);
    }
    byId("card").scrollIntoView();
}

// 問題を追加・削除した場合も件数を自動で再計算する。
function initialize() {
    for (const [id, title] of topics) {
        byId("topic").add(new Option(id + "　" + title, id));
    }
    byId("updated").textContent = updatedAt;
    byId("summary").textContent =
        `${topics.size}カテゴリ　計 ${questions.length}問`;

    byId("start").onclick = () => {
        const topic = Number(byId("topic").value);
        begin(selectQuestions(topic));
    };
    byId("start").click();
}

initialize();
