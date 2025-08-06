function findLongestUniqueWord(sentence: string): string {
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
