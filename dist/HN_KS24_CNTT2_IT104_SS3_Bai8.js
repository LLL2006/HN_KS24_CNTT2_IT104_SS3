"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function toNumber(value) {
    const num = typeof value === "string" ? Number(value) : value;
    return isNaN(num) ? null : num;
}
function add(a, b) {
    const numA = toNumber(a);
    const numB = toNumber(b);
    if (numA === null || numB === null)
        return "Tham số không hợp lệ";
    return numA + numB;
}
function subtract(a, b) {
    const numA = toNumber(a);
    const numB = toNumber(b);
    if (numA === null || numB === null)
        return "Tham số không hợp lệ";
    return numA - numB;
}
function multiply(a, b) {
    const numA = toNumber(a);
    const numB = toNumber(b);
    if (numA === null || numB === null)
        return "Tham số không hợp lệ";
    return numA * numB;
}
function divide(a, b) {
    const numA = toNumber(a);
    const numB = toNumber(b);
    if (numA === null || numB === null)
        return "Tham số không hợp lệ";
    if (numB === 0)
        return "Không thể chia cho 0";
    return numA / numB;
}
// ✅ Kiểm tra
console.log(add("10", 5));
console.log(subtract(20, "5"));
console.log(multiply("4", "3"));
console.log(divide("20", 4));
console.log(add("abc", 2));
console.log(divide(10, 0));
//# sourceMappingURL=HN_KS24_CNTT2_IT104_SS3_Bai8.js.map