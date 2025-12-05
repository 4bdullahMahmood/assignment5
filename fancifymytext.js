function makeBigger() {
    let text = document.getElementById("textArea");
    text.style.fontSize = "24pt";
}

function fancyShmancy() {
    let text = document.getElementById("textArea");

    if (document.getElementById("fancy").checked) {
        text.style.fontWeight = "bold";
        text.style.color = "blue";
        text.style.textDecoration = "underline";
    }
}

function boringBetty() {
    let text = document.getElementById("textArea");

    if (document.getElementById("boring").checked) {
        text.style.fontWeight = "normal";
        text.style.color = "black";
        text.style.textDecoration = "none";
    }
}

function moo() {
    let text = document.getElementById("textArea");

    // Step 1: Uppercase
    text.value = text.value.toUpperCase();

    // Step 2: Add "-Moo" to last word of each sentence
    let sentences = text.value.split(".");

    for (let i = 0; i < sentences.length - 1; i++) {
        let s = sentences[i].trim();
        if (s.length > 0) {
            let words = s.split(" ");
            words[words.length - 1] += "-Moo";
            sentences[i] = words.join(" ");
        }
    }

    text.value = sentences.join(". ");
}
