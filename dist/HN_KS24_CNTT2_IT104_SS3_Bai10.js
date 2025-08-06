"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function findLongestUniqueWord(sentence) {
    const words = sentence.split(" ");
    let longestWord = "";
    for (let word of words) {
        const uniqueChars = new Set(word);
        if (uniqueChars.size === word.length) {
            if (word.length > longestWord.length) {
                longestWord = word;
            }
        }
    }
    return longestWord;
}
const input = "hello world apple banana orange pumpkin cucumber";
const result = findLongestUniqueWord(input);
console.log("Từ dài nhất không có ký tự trùng:", result);
//# sourceMappingURL=HN_KS24_CNTT2_IT104_SS3_Bai10.js.map