// // Методы массивов
// let numbers = [1, 2, 3, 4, 5];
// let doubled = numbers.map(num => num * 2);
// console.log(doubled); // map


// let even = numbers.filter(num => num % 2 === 0);
// console.log(even); // filter


// let sum = numbers.reduce((total, num) => total + num, 0);
// console.log(sum); // reduce


// let found = numbers.find(num => num > 3);
// console.log(found); // find


// numbers.forEach(num => console.log(`Число: ${num}`)); // forEach


// // Методы функций

// function User(name, age) {
//     this.name = name;
//     this.age = age;
// }

// let user1 = {};
// User.call(user1, "Анна", 20);
// console.log(user1); // call


// let user2 = {};
// User.apply(user2, ["Петр", 30]);
// console.log(user2); // apply


// function greet() {
//     console.log(`Привет, ${this.name}!`);
// }

// let user3 = { name: "Никита" };
// let greetUser = greet.bind(user3);
// greetUser(); // bind


// // Методы обьектов

// let person = {
//     name: "Иван",
//     age: 25,
//     job: "Программист"
// };

// let keys = Object.keys(person);
// console.log(keys); // ключи обьекта

// let values = Object.values(person);
// console.log(values); // значения обьекта

// let personCopy = Object.assign({}, person);
// personCopy.age = 30;
// console.log("Оригинал:", person.age); 
// console.log("Копия:", personCopy.age); // копирование обьекта


// // Коллекции

// let uniqueNumbers = new Set([1, 2, 2, 3, 3, 3]);
// console.log([...uniqueNumbers]); 
// console.log(uniqueNumbers.size); // Set

// let userMap = new Map();
// userMap.set("name", "Иван");
// userMap.set("age", 25);
// userMap.set(1, "номер один");

// console.log(userMap);
// console.log(userMap.get("name"));
// console.log(userMap.has("age")); // Map


// //  Отличие стрелочных функций и обычных

// function regularAdd(a, b) {
//     return a + b;
// } // обычная


// const arrowAdd = (a, b) => a + b;

// console.log(regularAdd(2, 3));
// console.log(arrowAdd(2, 3)); // стрелочная


// // Замыкания

// function createCounter() {
//     let count = 0; // Эта переменная запоминается
    
//     return function() {
//         count++;
//         return count;
//     };
// }

// let counter = createCounter();
// console.log(counter()); //1
// console.log(counter()); //2
// console.log(counter()); //3


// // Spread/Rest

// let arr1 = [1, 2, 3];
// let arr2 = [4, 5, 6];
// let combined = [...arr1, ...arr2];
// console.log(combined); // Spread для массивов(разворачивает массив или объект)


// let obj1 = { a: 1, b: 2 };
// let obj2 = { ...obj1, c: 3 };
// console.log(obj2); // Spread для обьектов


// function showRest(first, second, ...rest) {
//     console.log(first);
//     console.log(second);
//     console.log(rest);
// }

// showRest(1, 2, 3, 4, 5); // Rest (собирает оставшиеся элементы)


// // деструктуризация 

// let colors = ["красный", "зеленый", "синий"];
// let [firstColor, secondColor] = colors;
// console.log(firstColor); 
// console.log(secondColor);

// // пропуск элементов
// let [, , thirdColor] = colors;
// console.log("Третий цвет:", thirdColor); // вывод синего (деструктуризация массива)


// let car = {
//     brand: "Toyota",
//     model: "Camry",
//     year: 2020
// };

// let { brand, model } = car;
// console.log("Марка:", brand); 
// console.log("Модель:", model); // обьекта


// // Классы

// class Animal {
//     constructor(name) {
//         this.name = name;
//     }
    
//     speak() {
//         console.log(`${this.name} издает звук`);
//     }
// }
// let animal = new Animal("Животное");
// animal.speak();


// class Dog extends Animal { 
//     // Геттер
//     get info() {
//         return `${this.name} - ${this.breed}`;
//     }
    
//     // Сеттер
//     set newName(name) {
//         this.name = name;
//     }
// }