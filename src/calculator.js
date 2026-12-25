// 8.1. Простой калькулятор.
export class Calculator {
  add(a, b) {
    return a + b;
  }

  subtract(a, b) {
    return a - b;
  }

  multiply(a, b) {
    return a * b;
  }

  divide(a, b) {
    if (b === 0) throw new RangeError('Деление на ноль');
    return a / b;
  }
}

// 8.2. Проверка простого числа: достаточно перебрать делители до корня.
export function isPrime(n) {
  if (!Number.isSafeInteger(n) || n < 2) return false;
  if (n === 2) return true;
  if (n % 2 === 0) return false;
  for (let divisor = 3; divisor * divisor <= n; divisor += 2) {
    if (n % divisor === 0) return false;
  }
  return true;
}
