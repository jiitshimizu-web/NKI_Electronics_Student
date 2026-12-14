"use strict";

// 元データの順番を保持し、コピーだけをシャッフルする。
function shuffled(items) {
    const copy = [...items];
    for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
}

function selectQuestions(topic) {
    return questions.filter(item => topic === 0 || item.topic === topic);
}

class Practice {
    constructor(items, randomOrder) {
        this.items = randomOrder ? shuffled(items) : [...items];
        this.index = 0;
        this.correct = 0;
        this.mistakes = [];
        this.answered = false;
    }

    get current() {
        return this.items[this.index];
    }

    // 二重クリックによる重複採点を防ぐ。
    grade(value) {
        if (this.answered || !this.current) return;
        this.answered = true;
        if (value === this.current.answer) {
            this.correct++;
        } else {
            this.mistakes.push(this.current);
        }
    }

    advance() {
        if (!this.answered) return;
        this.index++;
        this.answered = false;
    }
}
