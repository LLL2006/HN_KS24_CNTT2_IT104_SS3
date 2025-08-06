enum SystemMode {
  AUTO = "AUTO",
  MANUAL = "MANUAL",
}

type Direction = "left" | "right" | "forward" | "backward";

function logMovement(direction: Direction): void {
  console.log(`Robot is moving ${direction}`);
}

function setMode(mode: SystemMode): void {
  console.log(`System is running in ${mode} mode`);
}

function processInput(input: any): void {
  console.log("Received input:", input);
}

function validateInput(input: unknown): void {
  if (typeof input === "number") {
    console.log("Valid number input:", input);
  } else {
    console.log("Invalid input type");
  }
}

function crash(message: string): never {
  throw new Error(`CRASH: ${message}`);
}

logMovement("forward");         
setMode(SystemMode.AUTO);       
processInput({ speed: 10 });    
validateInput(42);              
validateInput("hello");         
crash("Emergency stop!");   
