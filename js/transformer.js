import { LEET_MAP } from "./config.js";

function transformCharacter(character) {
    const lower = character.toLowerCase();

    if (LEET_MAP[lower]) {
        return LEET_MAP[lower];
    }

    return character;
}

export function generatePassword(word) {
    return word.split("").map(transformCharacter).join("");
}
