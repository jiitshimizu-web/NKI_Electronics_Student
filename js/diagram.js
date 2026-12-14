"use strict";

const figure = document.getElementById("fig");
const zoomDialog = document.getElementById("zoom");

function showDiagram(item) {
    figure.hidden = !item.image;
    if (!item.image) {
        figure.removeAttribute("src");
        return;
    }
    figure.classList.toggle("gate", item.topic === 4);
    figure.src = item.image;
}

function enlargeDiagram() {
    document.getElementById("largeFigure").src = figure.src;
    zoomDialog.showModal();
}

figure.onclick = enlargeDiagram;
figure.onkeydown = event => {
    if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        enlargeDiagram();
    }
};
zoomDialog.onclick = () => zoomDialog.close();
