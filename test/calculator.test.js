import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { Calculator, isPrime } from '../src/calculator.js';

describe('8.1. Калькулятор', () => {
  const calculator = new Calculator();
  const cases = [
    ['add', 2, 3, 5], ['add', -7, 2, -5], ['add', 0, 0, 0], ['add', 0.5, 0.25, 0.75],
    ['subtract', 7, 2, 5], ['subtract', 2, 7, -5], ['subtract', -2, -2, 0],
    ['multiply', 3, 4, 12], ['multiply', -3, 4, -12], ['multiply', 0, 8, 0],
    ['multiply', -2, -3, 6], ['multiply', 0.5, 4, 2],
    ['divide', 12, 3, 4], ['divide', 1, 2, 0.5], ['divide', -12, 4, -3],
    ['divide', 0, 4, 0], ['divide', -12, -3, 4]
  ];
  for (const [method, a, b, expected] of cases) {
    test(`${method}(${a}, ${b}) = ${expected}`, () => assert.equal(calculator[method](a, b), expected));
  }
  for (const [a, b] of [[1, 0], [0, 0], [-4, -0]]) {
    test(`деление ${a} на ноль`, () => assert.throws(() => calculator.divide(a, b), RangeError));
  }
});

describe('8.2. Параметризованная проверка простоты числа', () => {
  const cases = [
    [-7, false], [0, false], [1, false], [2, true], [3, true], [4, false], [5, true],
    [7, true], [9, false], [11, true], [17, true], [21, false], [25, false],
    [49, false], [97, true], [121, false], [221, false], [997, true],
    [1009, true], [1024, false], [2.5, false], [NaN, false], [Infinity, false], ['7', false]
  ];
  for (const [n, expected] of cases) {
    test(`isPrime(${String(n)}) = ${expected}`, () => assert.equal(isPrime(n), expected));
  }
});
