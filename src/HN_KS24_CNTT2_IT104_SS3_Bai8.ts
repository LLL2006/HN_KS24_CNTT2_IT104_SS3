function toNumber(value: number| string) : number | null {
    const num = typeof value === "string" ? Number(value) : value;
    return isNaN(num) ? null : num;
}

function add(a: number | string, b: number | string): number | string {
  const numA = toNumber(a);
  const numB = toNumber(b);
  if (numA === null || numB === null) return "Tham số không hợp lệ";
  return numA + numB;
}

function subtract(a: number | string, b: number | string): number | string {
  const numA = toNumber(a);
  const numB = toNumber(b);
  if (numA === null || numB === null) return "Tham số không hợp lệ";
  return numA - numB;
}

function multiply(a: number | string, b: number | string): number | string {
  const numA = toNumber(a);
  const numB = toNumber(b);
  if (numA === null || numB === null) return "Tham số không hợp lệ";
  return numA * numB;
}

function divide(a: number | string, b: number | string): number | string {
  const numA = toNumber(a);
  const numB = toNumber(b);
  if (numA === null || numB === null) return "Tham số không hợp lệ";
  if (numB === 0) return "Không thể chia cho 0";
  return numA / numB;
}

// ✅ Kiểm tra
console.log(add("10", 5));        
console.log(subtract(20, "5"));   
console.log(multiply("4", "3"));   
console.log(divide("20", 4));      
console.log(add("abc", 2));        
console.log(divide(10, 0));