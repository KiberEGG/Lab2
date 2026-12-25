import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { pow, gcd, minDigit, fibb, pluralizeRecords, getSortedArray, cesar } from '../src/tasks.js';

describe('1. Возведение в степень', () => {
  for (const [x, n, expected] of [
    [2, 1, 2], [2, 10, 1024], [3, 3, 27], [0, 5, 0],
    [1, 50, 1], [-2, 3, -8], [-2, 4, 16], [0.5, 3, 0.125]
  ]) {
    test(`pow(${x}, ${n}) = ${expected}`, () => assert.equal(pow(x, n), expected));
  }
  for (const n of [0, -1, 2.5, NaN, Infinity, '2']) {
    test(`недопустимая степень: ${String(n)}`, () => assert.throws(() => pow(2, n), RangeError));
  }
});

describe('2. НОД', () => {
  for (const [a, b, expected] of [
    [48, 18, 6], [18, 48, 6], [7, 13, 1], [12, 12, 12],
    [0, 5, 5], [5, 0, 5], [0, 0, 0], [1, 99, 1],
    [144, 60, 12], [1000000, 250000, 250000]
  ]) {
    test(`gcd(${a}, ${b}) = ${expected}`, () => assert.equal(gcd(a, b), expected));
  }
  for (const [a,b] of [[-1, 2], [1, -2], [1.5, 2], [1, Infinity], ['6', 3]]) {
    test(`некорректные аргументы ${a}, ${b}`, () => assert.throws(() => gcd(a, b), RangeError));
  }
});

describe('3. Наименьшая цифра', () => {
  for (const [x, expected] of [
    [0, 0], [7, 7], [9, 9], [5732, 2], [1000, 0], [908, 0],
    [1111, 1], [987654321, 1], [44449, 4], [9007199254740991, 0]
  ]) {
    test(`minDigit(${x}) = ${expected}`, () => assert.equal(minDigit(x), expected));
  }
  for (const x of [-1, 1.1, NaN, Infinity, '15']) {
    test(`некорректное число: ${x}`, () => assert.throws(() => minDigit(x), RangeError));
  }
});

describe('4. Фибоначчи', () => {
  const f1000 = BigInt('43466557686937456435688527675040625802564660517371780402481729089536555417949051890403879840079255169295922593080322634775209689623239873322471161642996440906533187938298969649928516003704476137795166849228875');
  for (const [n, expected] of [
    [0, 0n], [1, 1n], [2, 1n], [3, 2n], [10, 55n], [20, 6765n],
    [50, 12586269025n], [78, 8944394323791464n], [79, 14472334024676221n],
    [100, 354224848179261915075n], [1000, f1000]
  ]) {
    test(`fibb(${n})`, () => assert.equal(fibb(n), expected));
  }
  test('рекуррентное соотношение для всех допустимых индексов 2–1000', () => {
    for (let n = 2; n <= 1000; n++) assert.equal(fibb(n), fibb(n - 1) + fibb(n - 2));
  });
  for (const n of [-1, 1001, 0.5, NaN, Infinity, '10']) {
    test(`некорректный индекс: ${n}`, () => assert.throws(() => fibb(n), RangeError));
  }
});

describe('5. Множественное число', () => {
  for (const [n, form] of [
    [0, 'было найдено 0 записей'], [1, 'была найдена 1 запись'], [2, 'было найдено 2 записи'],
    [3, 'было найдено 3 записи'], [4, 'было найдено 4 записи'], [5, 'было найдено 5 записей'],
    [10, 'было найдено 10 записей'], [11, 'было найдено 11 записей'], [12, 'было найдено 12 записей'],
    [13, 'было найдено 13 записей'], [14, 'было найдено 14 записей'], [15, 'было найдено 15 записей'],
    [20, 'было найдено 20 записей'], [21, 'была найдена 21 запись'], [22, 'было найдено 22 записи'],
    [24, 'было найдено 24 записи'], [25, 'было найдено 25 записей'], [101, 'была найдена 101 запись'],
    [111, 'было найдено 111 записей'], [112, 'было найдено 112 записей'], [114, 'было найдено 114 записей'],
    [1001, 'была найдена 1001 запись'], [1004, 'было найдено 1004 записи']
  ]) {
    test(`количество ${n}`, () => assert.equal(pluralizeRecords(n), 'В результате выполнения запроса ' + form));
  }
  for (const n of [-1, 1.5, NaN, Infinity, '2']) {
    test(`некорректное количество: ${n}`, () => assert.throws(() => pluralizeRecords(n), RangeError));
  }
});

describe('6. Сортировка объектов', () => {
  for (const [name, array, key, expected] of [
    ['пустой массив', [], 'x', []],
    ['один объект', [{ x: 1 }], 'x', [{ x: 1 }]],
    ['числа, включая отрицательные', [{ x: 10 }, { x: -3 }, { x: 2 }],
      'x', [{ x: -3 }, { x: 2 }, { x: 10 }]],
    ['уже отсортированный', [{ x: 1 }, { x: 2 }, { x: 3 }], 'x', [{ x: 1 }, { x: 2 }, { x: 3 }]],
    ['обратный порядок', [{ x: 3 }, { x: 2 }, { x: 1 }], 'x', [{ x: 1 }, { x: 2 }, { x: 3 }]],
    ['одинаковые ключи (устойчивость)', [{ x: 2, id: 'a' }, { x: 1 }, { x: 2, id: 'b' }],
      'x', [{ x: 1 }, { x: 2, id: 'a' }, { x: 2, id: 'b' }]],
    ['строки', [{ name: 'Яна' }, { name: 'Анна' }, { name: 'Борис' }], 'name',
      [{ name: 'Анна' }, { name: 'Борис' }, { name: 'Яна' }]],
    ['дробные числа', [{ x: 1.5 }, { x: 1.2 }, { x: 1.3 }], 'x',
      [{ x: 1.2 }, { x: 1.3 }, { x: 1.5 }]],
    ['смешанные типы', [{ x: '2' }, { x: 10 }, { x: '1' }, { x: 3 }], 'x',
      [{ x: 3 }, { x: 10 }, { x: '1' }, { x: '2' }]]
  ]) {
    test(name, () => {
      const original = structuredClone(array);
      const sorted = getSortedArray(array, key);
      assert.deepEqual(sorted, expected);
      assert.deepEqual(array, original);
      assert.notEqual(sorted, array);
    });
  }
});

describe('7. Шифр Цезаря', () => {
  for (const [str, shift, action, expected] of [
    ['эзтыхз фзъзъз', 8, 'decode', 'хакуна матата'],
    ['хакуна матата', 8, 'encode', 'эзтыхз фзъзъз'],
    ['яЯ', 1, 'encode', 'аА'], ['аА', 1, 'decode', 'яЯ'],
    ['еёЕЁ', 1, 'encode', 'ёжЁЖ'], ['ёжЁЖ', 1, 'decode', 'еёЕЁ'],
    ['Я, ё! ABC 123 😊', 0, 'encode', 'Я, ё! ABC 123 😊'],
    ['ABC 123 !🙂', 8, 'encode', 'ABC 123 !🙂'],
    ['абв', -1, 'encode', 'яаб'], ['яаб', -1, 'decode', 'абв'],
    ['абв', 34, 'encode', 'бвг'], ['абв', 33, 'encode', 'абв'],
    ['', 5, 'decode', '']
  ]) {
    test(`${action} ${JSON.stringify(str)}, shift=${shift}`, () =>
      assert.equal(cesar(str, shift, action), expected));
  }
  const alphabet = 'абвгдеёжзийклмнопрстуфхцчшщъыьэюяАБВГДЕЁЖЗИЙКЛМНОПРСТУФХЦЧШЩЪЫЬЭЮЯ';
  for (let shift = 0; shift < 33; shift++) {
    test(`обратимость для полного алфавита, сдвиг ${shift}`, () =>
      assert.equal(cesar(cesar(alphabet, shift, 'encode'), shift, 'decode'), alphabet));
  }
  for (const shift of [1.5, NaN, Infinity, '3']) {
    test(`некорректный сдвиг: ${shift}`, () => assert.throws(() => cesar('а', shift, 'encode'), RangeError));
  }
  test('некорректное действие', () => assert.throws(() => cesar('а', 1, 'encrypt'), RangeError));
});
