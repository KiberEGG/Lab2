import { pow, gcd, minDigit, fibb, pluralizeRecords, getSortedArray, cesar } from './tasks.js';
import { Calculator, isPrime } from './calculator.js';

console.log('1. pow(2, 10):', pow(2, 10));
console.log('2. gcd(48, 18):', gcd(48, 18));
console.log('3. minDigit(5732):', minDigit(5732));
console.log('4. fibb(1000):', fibb(1000).toString());
console.log('5. Множественное число:');
for (const n of [0, 1, 2, 5, 11, 21, 22]) console.log(pluralizeRecords(n));

console.log('6. Сортировка объектов:');
const people = [
  { name: 'Мария', score: 12 },
  { name: 'Анна', score: 3 },
  { name: 'Иван', score: 8 }
];
console.log('Исходный массив:', people);
console.log('По возрастанию баллов:', getSortedArray(people, 'score'));
console.log('По имени:', getSortedArray(people, 'name'));

console.log('7. Шифр Цезаря:');
console.log('Шифрование:', cesar('хакуна матата', 8, 'encode'));
console.log('Расшифровка:', cesar('эзтыхз фзъзъз', 8, 'decode'));

const calculator = new Calculator();
console.log('8. Калькулятор:', calculator.add(2, 3), calculator.subtract(8, 3),
  calculator.multiply(4, 5), calculator.divide(12, 3));
console.log('Простые числа:', '17 —', isPrime(17), '21 —', isPrime(21));
