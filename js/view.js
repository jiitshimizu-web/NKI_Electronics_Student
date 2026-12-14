"use strict";

const byId = id => document.getElementById(id);
const answerArea = byId("answers");
const resultArea = byId("result");

function makeButton(label, action, primary = false) {
    const button = document.createElement("button");
    button.textContent = label;
    button.onclick = action;
    if (primary) button.className = "primary";
    return button;
}

function showProgress(session) {
    const total = session.items.length;
    byId("score").textContent =
        `${session.index + 1} / ${total} 問　正解 ${session.correct}`;
    byId("progress").max = total;
    byId("progress").value = session.index + Number(session.answered);
}

function showQuestion(session) {
    const item = session.current;
    byId("exercise").hidden = false;
    byId("title").textContent = topics.get(item.topic);
    byId("instruction").textContent = item.instruction;
    byId("note").textContent = item.order || item.note || (item.unit ? "単位　" + item.unit : "");
    prepareInput(item);
    byId("question").textContent = item.question;
    showProgress(session);
    showDiagram(item);
    resultArea.replaceChildren();
    answerArea.replaceChildren();
    for (const choice of shuffled(item.choices)) {
        answerArea.append(makeButton(choice, () => submitAnswer(choice)));
    }
}

function showFeedback(session, selected) {
    const item = session.current;
    showProgress(session);
    for (const button of answerArea.children) {
        button.disabled = true;
        if (button.textContent === item.answer) {
            button.className = "good";
            button.prepend("✓ ");
        } else if (button.textContent === selected) {
            button.className = "bad";
            button.prepend("× ");
        }
    }

    byId("written").hidden = true;
    answerArea.hidden = false;
    const panel = document.createElement("article");
    const status = document.createElement("b");
    status.textContent = (selected === item.answer ? "正解！　" : "不正解　正解は ") + item.answer + (item.unit || "");
    const explanation = document.createElement("p");
    explanation.textContent = item.explanation;
    const last = session.index + 1 === session.items.length;
    const next = makeButton(last ? "結果を見る" : "次の問題 →", nextQuestion, true);
    panel.append(status, explanation, next);
    if (item.order) panel.insertBefore(truthTable(item.answer), next);
    resultArea.replaceChildren(panel);
    next.scrollIntoView({ block: "nearest" });
}

function showSummary(session) {
    byId("exercise").hidden = true;
    byId("title").textContent = "練習結果";
    const rate = Math.round(100 * session.correct / session.items.length);
    byId("score").textContent = `正解 ${session.correct} / ${session.items.length} 問`;
    const heading = document.createElement("h2");
    heading.textContent = "正答率 " + rate + "%";
    resultArea.replaceChildren(heading);

    const count = session.mistakes.length;
    if (count) {
        resultArea.append(makeButton(
            `間違えた ${count} 問を解き直す`,
            () => begin(session.mistakes),
            true
        ));
    } else {
        heading.append("　全問正解です！");
    }
    resultArea.append(makeButton("同じ範囲でもう一度", () => begin(session.items)));
}
