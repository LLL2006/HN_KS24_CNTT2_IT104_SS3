"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var SystemMode;
(function (SystemMode) {
    SystemMode["AUTO"] = "AUTO";
    SystemMode["MANUAL"] = "MANUAL";
})(SystemMode || (SystemMode = {}));
function logMovement(direction) {
    console.log(`Robot is moving ${direction}`);
}
function setMode(mode) {
    console.log(`System is running in ${mode} mode`);
}
function processInput(input) {
    console.log("Received input:", input);
}
function validateInput(input) {
    if (typeof input === "number") {
        console.log("Valid number input:", input);
    }
    else {
        console.log("Invalid input type");
    }
}
function crash(message) {
    throw new Error(`CRASH: ${message}`);
}
logMovement("forward");
setMode(SystemMode.AUTO);
processInput({ speed: 10 });
validateInput(42);
validateInput("hello");
crash("Emergency stop!");
//# sourceMappingURL=HN_KS24_CNTT2_IT104_SS3_BTTH.js.map