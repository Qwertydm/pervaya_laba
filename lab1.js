// Задание 1. Информация о студенте
console.log("--- Задание 1 ---");
const studentName = "Maksim";
const birthYear = 2006;
const universityName = "bucheon";
let studentAge = 20;
let studentCourse = 2;
let averageGrade = 4.5;

console.log(studentName);
console.log(birthYear);
console.log(universityName);
console.log(studentAge);
console.log(studentCourse);
console.log(averageGrade);

// Задание 2. Типы данных
console.log("--- Задание 2 ---");
const subjectName = "JavaScript";
const studentsCount = 25;
const isExcellent = true;
let notAssigned;
const emptyValue = null;

console.log(subjectName);
console.log(typeof subjectName);
console.log(studentsCount);
console.log(typeof studentsCount);
console.log(isExcellent);
console.log(typeof isExcellent);
console.log(notAssigned);
console.log(typeof notAssigned);
console.log(emptyValue);
console.log(typeof emptyValue);

// Задание 3. Изменение переменных
console.log("--- Задание 3 ---");
let score = 75;
const maxScore = 100;
score = 90;
console.log(score);
console.log(maxScore);

try {
  maxScore = 120;
} catch (error) {
  console.log("Ошибка: " + error.message);
}
console.log("maxScore объявлена через const, поэтому её значение нельзя менять после присвоения.");

// ===== Часть 2. Условия =====

// Задание 4. Проверка оценки
console.log("--- Задание 4 ---");
const studentScore = 85;

if (studentScore < 0 || studentScore > 100) {
  console.log("Некорректная оценка");
} else if (studentScore >= 90) {
  console.log("Отлично");
} else if (studentScore >= 70) {
  console.log("Хорошо");
} else if (studentScore >= 60) {
  console.log("Удовлетворительно");
} else {
  console.log("Неудовлетворительно");
}

// Задание 5. Проверка числа
console.log("--- Задание 5 ---");
const number = -7;

if (number > 0) {
  console.log("Число положительное");
} else if (number < 0) {
  console.log("Число отрицательное");
} else {
  console.log("Число равно нулю");
}

if (number % 2 === 0) {
  console.log("Число чётное");
} else {
  console.log("Число нечётное");
}

// ===== Часть 3. Циклы =====

// Задание 6. Числа от 1 до 20
console.log("--- Задание 6 ---");
console.log("Все числа:");
for (let i = 1; i <= 20; i++) {
  console.log(i);
}
console.log("Чётные числа:");
for (let i = 1; i <= 20; i++) {
  if (i % 2 === 0) {
    console.log(i);
  }
}

// Задание 7. Сумма чисел от 1 до 100
console.log("--- Задание 7 ---");
let sum = 0;
for (let i = 1; i <= 100; i++) {
  sum += i;
}
console.log("Сумма чисел от 1 до 100: " + sum);

// Задание 8. Таблица умножения
console.log("--- Задание 8 ---");
const tableNumber = 5;
for (let i = 1; i <= 10; i++) {
  console.log(tableNumber + " x " + i + " = " + tableNumber * i);
}

// ===== Часть 4. Объекты =====

// Задание 9. Объект «Студент»
console.log("--- Задание 9 ---");
const student = {
  name: "Maksim",
  age: 20,
  course: 2,
  university: "bucheon",
  grades: [80, 90, 75, 85, 70],
};

console.log(student);
console.log(student.name);
console.log(student.age);
console.log(student.grades);

// Задание 10. Объект «Товар»
console.log("--- Задание 10 ---");
const product = {
  title: "Ноутбук",
  price: 450000,
  quantity: 3,
  category: "Электроника",
};

const totalCost = product.price * product.quantity;

console.log("Название: " + product.title);
console.log("Цена: " + product.price);
console.log("Количество: " + product.quantity);
console.log("Общая стоимость: " + totalCost);

if (totalCost > 1000000) {
  console.log("Дорогой заказ");
} else {
  console.log("Обычный заказ");
}

// ===== Часть 5. Функции и итоговая задача =====

// Задание 11. Function Declaration
console.log("--- Задание 11 ---");
function calculateSum(a, b) {
  return a + b;
}

console.log(calculateSum(2, 3));
console.log(calculateSum(10, 25));
console.log(calculateSum(-4, 9));

// Задание 12. Function Expression
console.log("--- Задание 12 ---");
const calculateSquare = function (value) {
  return value * value;
};

console.log(calculateSquare(3));
console.log(calculateSquare(7));
console.log(calculateSquare(12));

// Задание 13. Итоговая задача: система учёта студентов
console.log("--- Задание 13 ---");

const finalStudent = {
  name: "Maksim",
  age: 20,
  course: 2,
  grades: [80, 90, 75, 85, 70],
};

// Сумма оценок через цикл
let gradesSum = 0;
for (let i = 0; i < finalStudent.grades.length; i++) {
  gradesSum += finalStudent.grades[i];
}

// Function Declaration: средний балл
function calculateAverage(total, count) {
  return total / count;
}

// Function Expression: оценка по шкале из задания 4
const checkResult = function (average) {
  if (average < 0 || average > 100) {
    return "Некорректная оценка";
  } else if (average >= 90) {
    return "Отлично";
  } else if (average >= 70) {
    return "Хорошо";
  } else if (average >= 60) {
    return "Удовлетворительно";
  } else {
    return "Неудовлетворительно";
  }
};

const average = calculateAverage(gradesSum, finalStudent.grades.length);
const result = checkResult(average);

let status;
if (average >= 60) {
  status = "Экзамены сданы успешно";
} else {
  status = "Экзамены не сданы";
}

console.log("=== ОТЧЁТ О СТУДЕНТЕ ===");
console.log("Имя: " + finalStudent.name);
console.log("Возраст: " + finalStudent.age);
console.log("Курс: " + finalStudent.course);
console.log("Оценки: " + finalStudent.grades.join(", "));
console.log("Сумма оценок: " + gradesSum);
console.log("Средний балл: " + average);
console.log("Результат: " + result);
console.log("Статус: " + status);
