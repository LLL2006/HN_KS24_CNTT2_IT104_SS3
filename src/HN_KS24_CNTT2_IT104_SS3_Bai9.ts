function toNumber(value: string): number | null {
  const num = Number(value);
  return isNaN(num) ? null : num;
}

function add(a: number, b: number): number {
  return a + b;
}

function subtract(a: number, b: number): number {
  return a - b;
}

function multiply(a: number, b: number): number {
  return a * b;
}

function divide(a: number, b: number): number | string {
  return b === 0 ? "Không thể chia cho 0" : a / b;
}

function power(base: number, exponent: number): number {
  return Math.pow(base, exponent);
}

function sqrt(base: number, root: number): number {
  return Math.pow(base, 1 / root);
}

function factorial(n: number): number | string {
  if (n < 0 || !Number.isInteger(n)) return "Chỉ nhận số nguyên dương";
  let result = 1;
  for (let i = 2; i <= n; i++) {
    result *= i;
  }
  return result;
}

function calculate(op: string): void {
  const input1 = (document.getElementById("input1") as HTMLInputElement).value;
  const input2 = (document.getElementById("input2") as HTMLInputElement).value;
  const resultEl = document.getElementById("result")!;

  const num1 = toNumber(input1);
  const num2 = toNumber(input2);

  let result: number | string = "";

  if (op === "!") {
    if (num1 === null) {
      result = "Input 1 không hợp lệ";
    } else {
      result = factorial(num1);
    }
  } else {
    if (num1 === null || num2 === null) {
      result = "Một trong hai đầu vào không hợp lệ";
    } else {
      switch (op) {
        case "+": result = add(num1, num2); break;
        case "-": result = subtract(num1, num2); break;
        case "*": result = multiply(num1, num2); break;
        case "/": result = divide(num1, num2); break;
        case "^": result = power(num1, num2); break;
        case "√": result = sqrt(num1, num2); break;
        default: result = "Phép toán không hỗ trợ";
      }
    }
  }

  resultEl.textContent = "Kết quả: " + result;
}

(window as any).calculate = calculate;
