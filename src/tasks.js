// Проверка целого неотрицательного числа без встроенных функций.
function isNonnegativeInteger(value) {
  return typeof value === 'number' && value >= 0 &&
    value <= 9007199254740991 && value % 1 === 0;
}

// 1. Возведение в степень (n — натуральное число, от 1).
export function pow(x, n) {
  if (!isNonnegativeInteger(n) || n === 0) {
    throw new RangeError('Степень должна быть натуральным числом');
  }
  let result = 1;
  for (let i = 0; i < n; i++) {
    result *= x;
  }
  return result;
}

// 2. НОД: алгоритм Евклида.
export function gcd(a, b) {
  if (!isNonnegativeInteger(a) || !isNonnegativeInteger(b)) {
    throw new RangeError('Аргументы должны быть неотрицательными целыми числами');
  }
  while (b !== 0) {
    const remainder = a % b;
    a = b;
    b = remainder;
  }
  return a;
}

// 3. Наименьшая цифра: последовательно отделяем последние цифры.
export function minDigit(x) {
  if (!isNonnegativeInteger(x)) {
    throw new RangeError('Аргумент должен быть неотрицательным целым числом');
  }
  if (x === 0) return 0;
  let minimum = 9;
  while (x > 0) {
    const digit = x % 10;
    if (digit < minimum) minimum = digit;
    x = (x - digit) / 10;
  }
  return minimum;
}

// 4. F(0) = 0, F(1) = 1. BigInt сохраняет точность вплоть до F(1000).
export function fibb(n) {
  if (!isNonnegativeInteger(n) || n > 1000) {
    throw new RangeError('Индекс должен быть целым числом от 0 до 1000');
  }
  let a = 0n;
  let b = 1n;
  for (let i = 0; i < n; i++) {
    const next = a + b;
    a = b;
    b = next;
  }
  return a;
}

// 5. Согласование формы существительного и сказуемого.
export function pluralizeRecords(n) {
  if (!isNonnegativeInteger(n)) {
    throw new RangeError('Количество должно быть неотрицательным целым числом');
  }
  const last = n % 10;
  const lastTwo = n % 100;
  const singular = last === 1 && lastTwo !== 11;
  let noun = 'записей';
  if (singular) {
    noun = 'запись';
  } else if (last >= 2 && last <= 4 && (lastTwo < 12 || lastTwo > 14)) {
    noun = 'записи';
  }
  const verb = singular ? 'была найдена' : 'было найдено';
  return `В результате выполнения запроса ${verb} ${n} ${noun}`;
}

// 6. Устойчивая сортировка вставками. Исходный массив не меняется.
// Числа сравниваются численно, строки — лексикографически.
// Если в одном массиве есть оба типа, числа предшествуют строкам.
function greater(left, right) {
  if (typeof left !== typeof right) return typeof left === 'string';
  return left > right;
}

export function getSortedArray(array, key) {
  const result = [];
  for (let i = 0; i < array.length; i++) {
    result[i] = array[i];
  }
  for (let i = 1; i < result.length; i++) {
    const current = result[i];
    let j = i - 1;
    while (j >= 0 && greater(result[j][key], current[key])) {
      result[j + 1] = result[j];
      j--;
    }
    result[j + 1] = current;
  }
  return result;
}

// 7. Шифр Цезаря. Русский алфавит из 33 букв с сохранением регистра.
const LOWER = 'абвгдеёжзийклмнопрстуфхцчшщъыьэюя';
const UPPER = 'АБВГДЕЁЖЗИЙКЛМНОПРСТУФХЦЧШЩЪЫЬЭЮЯ';
const ALPHABET_SIZE = 33;

export function cesar(str, shift, action) {
  if (typeof shift !== 'number' || shift % 1 !== 0 || !Number.isSafeInteger(shift)) {
    throw new RangeError('Сдвиг должен быть целым числом');
  }
  if (action !== 'encode' && action !== 'decode') {
    throw new RangeError('Действие должно быть encode или decode');
  }
  const direction = action === 'encode' ? 1 : -1;
  const offset = (direction * (shift % ALPHABET_SIZE) + ALPHABET_SIZE) % ALPHABET_SIZE;
  let result = '';
  for (const char of str) {
    let alphabet = LOWER;
    let index = LOWER.indexOf(char);
    if (index === -1) {
      alphabet = UPPER;
      index = UPPER.indexOf(char);
    }
    result += index === -1 ? char : alphabet[(index + offset) % ALPHABET_SIZE];
  }
  return result;
}

// Расшифровка «эзтыхз фзъзъз» при сдвиге 8: «хакуна матата».
