"use strict";

// 改版時に日本時間で更新する。
const updatedAt = "2026/12/14 17:15:50";
const topics = new Map();
const questions = [];

// data/topic_XX.js から分野ごとに呼び出す。
function registerTopic(id, title, entries, instruction = "") {
    topics.set(id, title);
    for (const entry of entries) {
        if (!entry.choices.includes(entry.answer)) {
            throw new Error("正解が選択肢にありません。問 " + entry.number);
        }
        questions.push({ instruction, ...entry, topic: id });
    }
}
