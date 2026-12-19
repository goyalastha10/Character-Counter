let text = document.querySelector(".text");
let load = document.querySelector(".load");
let deleteBtn = document.querySelector(".delete");

let wordResult = document.querySelector(".words span");
let letterResult = document.querySelector(".letters span");
let sentenceResult = document.querySelector(".sentences span");

function message() {
    let messageText = text.value;

    let wordCount = messageText.trim() === "" ? 0 : messageText.trim().split(/\s+/).length;
    let letterCount = messageText.replaceAll(" ", "").length;
    let sentenceCount = messageText.split(".").length-1;

    wordResult.innerText = wordCount;
    letterResult.innerText = letterCount;
    sentenceResult.innerText = sentenceCount;
}

load.addEventListener("click", function() {
    message();
});

deleteBtn.addEventListener("click", function() {
    text.value = "";
    wordResult.innerText = 0;
    letterResult.innerText = 0;
    sentenceResult.innerText = 0;
});