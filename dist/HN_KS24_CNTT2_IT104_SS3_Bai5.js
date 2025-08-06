"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let firstName = "thắng";
let lastName = "lợi";
function capitalize(word) {
    return word.charAt(0).toUpperCase() + word.slice(1);
}
if (firstName && firstName[0] && firstName[0] !== firstName[0].toUpperCase()) {
    firstName = capitalize(firstName);
}
if (lastName && lastName[0] && lastName[0] !== lastName[0].toUpperCase()) {
    lastName = capitalize(lastName);
}
let fullName = `${firstName} ${lastName}`;
console.log(fullName);
//# sourceMappingURL=HN_KS24_CNTT2_IT104_SS3_Bai5.js.map