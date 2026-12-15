function validateCode(code) {
  let check = String(code);
  check = check.trim();
  let digit1 = parseInt(check[3]);
  let digit2 = parseInt(check[4]);
  let digit3 = parseInt(check[5]);

  let check_digit = parseInt(check[check.length - 1]);
  if (
    Number.isNaN(digit1) ||
    Number.isNaN(digit2) ||
    Number.isNaN(digit3) ||
    Number.isNaN(check_digit)
  ) {
    return "Invalid Format";
  }

  if (!(check.includes("JS") || check.includes("CS"))) return "Invalid Format";
  if (check.slice(3, 6) == 0) return "Invalid Format";
  if (check[2] !== "-" || check[6] !== "-") return "Invalid Format";
  if ((digit1 * 1 + digit2 * 2 + digit3 * 3) % 10 != check_digit)
    return "Invalid Check Digit";

  return "Valid";
}

// let x = "JS-4A2-6";
// let digit1 = parseInt(x[3]);
// let digit2 = parseInt(x[4]);
// let digit3 = parseInt(x[5]);
// let check_digit = parseInt(x[x.length - 1]);
// console.log(digit2);

console.log(validateCode("JS-482-6"));

console.log(validateCode(" CS-123-4 "));

console.log(validateCode("JS-007-1"));

console.log(validateCode("JS-482-9"));

console.log(validateCode("IT-482-6"));

console.log(validateCode("JS-000-0"));

console.log(validateCode("JS-4A2-6"));

console.log(validateCode("JS482-6"));

console.log(validateCode("js-482-6"));

console.log(validateCode("JS-482-X"));
