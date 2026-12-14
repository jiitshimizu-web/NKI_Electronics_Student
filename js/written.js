"use strict";

// 記述欄の全角文字と記号のゆれを吸収する。
function normalizeAnswer(value) {
    return value.normalize("NFKC").replace(/\s/g, "").toLowerCase();
}

function matchesWritten(item, raw) {
    const input = normalizeAnswer(raw);
    const answer = normalizeAnswer(item.answer);

    // 先頭の０も判定に必要なので真理値表は文字列として扱う。
    if (item.order) return input.replace(/[,、/]/g, "") === answer;
    const numeric = /^(\d+(?:\.\d+)?|\.\d+)(ω|wh|v|a|kw|w)?$/;
    const actual = input.match(numeric);
    const expected = answer.match(numeric);
    if (!actual || !expected) return input === answer;
    const unit = expected[2] || normalizeAnswer(item.unit || "");
    const accepted = [expected[1], ...(item.accepted || [])];
    return (!actual[2] || actual[2] === unit) && accepted.map(Number).includes(Number(actual[1]));
}

function prepareInput(item) {
    const form = byId("written");
    const field = byId("response");
    form.hidden = !item.write;
    answerArea.hidden = Boolean(item.write);
    field.value = "";
    field.placeholder = item.order ? "０／１を順番に入力" : "解答を入力";
    field.inputMode = item.order ? "numeric" : "text";
    byId("hint").onclick = () => {
        answerArea.hidden = false;
        byId("hint").hidden = true;
    };
    byId("hint").hidden = false;
    form.onsubmit = event => {
        event.preventDefault();
        if (!field.value.trim()) return;
        submitAnswer(matchesWritten(item, field.value) ? item.answer : field.value);
        const response = document.createElement("p");
        response.textContent = "入力した解答　" + field.value;
        resultArea.prepend(response);
    };
}

// 採点後に、各行の入力と出力を対応させて表示する。
function truthTable(bits) {
    const table = document.createElement("table");
    const width = Math.log2(bits.length);
    const inputs = "ABC".slice(0, width);
    const rows = [inputs + "X"];
    for (let i = 0; i < bits.length; i++) {
        rows.push(i.toString(2).padStart(width, "0") + bits[i]);
    }
    rows.forEach((values, index) => {
        const row = document.createElement("tr");
        for (const value of values) {
            const cell = document.createElement(index ? "td" : "th");
            cell.textContent = value;
            row.append(cell);
        }
        table.append(row);
    });
    return table;
}
