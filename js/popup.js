import { generatePassword } from "./transformer.js";
import { copyToClipboard } from "./clipboard.js";

// ====================================
// DOM
// ====================================

const copyBtn = document.getElementById("copyBtn");
const wordInput = document.getElementById("word");
const resultInput = document.getElementById("result");

// ====================================
// Actions
// ====================================

function handleGenerate() {
    const word = wordInput.value.trim();
    resultInput.value = generatePassword(word);
}

async function handleCopy() {
    await copyToClipboard(resultInput.value);
}

// ====================================
// Events
// ====================================

wordInput.addEventListener("input", handleGenerate);
copyBtn.addEventListener("click", handleCopy);
wordInput.focus();