// ========================================
// JAVASCRIPT PRACTICE SOLUTIONS
// Complete Solutions with Detailed Explanations
// ========================================

console.log("📚 JAVASCRIPT PRACTICE SOLUTIONS");
console.log("=================================");
console.log("Study these solutions to understand best practices!\n");

// ========================================
// LEVEL 1: BEGINNER SOLUTIONS
// ========================================

console.log("📚 LEVEL 1: BEGINNER SOLUTIONS");
console.log("================================");

// Exercise 1: Variables and Data Types
console.log("\n1. VARIABLES & DATA TYPES - SOLUTIONS");
console.log("-------------------------------------");

// Solution 1.1: Declare variables for different data types
const myName = "John Doe"; // String
let myAge = 25; // Number
const likesJavaScript = true; // Boolean
const favoriteColors = ["blue", "green", "red"]; // Array
const personalInfo = {
  // Object
  name: "John Doe",
  age: 25,
  city: "New York",
  occupation: "Developer",
};

console.log("String:", myName);
console.log("Number:", myAge);
console.log("Boolean:", likesJavaScript);
console.log("Array:", favoriteColors);
console.log("Object:", personalInfo);

// Exercise 2: Basic Operations
console.log("\n2. BASIC OPERATIONS - SOLUTIONS");
console.log("---------------------------------");

// Solution 2.1: Arithmetic operations
const num1 = 10;
const num2 = 3;

console.log("Addition:", num1 + num2); // 13
console.log("Subtraction:", num1 - num2); // 7
console.log("Multiplication:", num1 * num2); // 30
console.log("Division:", num1 / num2); // 3.333...
console.log("Modulo:", num1 % num2); // 1

// Solution 2.2: Increment and decrement
let counter = 5;
console.log("Original:", counter); // 5
console.log("Pre-increment:", ++counter); // 6
console.log("Post-increment:", counter++); // 6 (then becomes 7)
console.log("Final value:", counter); // 7

// Exercise 3: String Manipulation
console.log("\n3. STRING MANIPULATION - SOLUTIONS");
console.log("-----------------------------------");

// Solution 3.1: String methods
const firstName = "John";
const lastName = "Doe";
const fullName = firstName + " " + lastName; // Concatenation
console.log("Full name:", fullName);

const message = "Hello, World!";
console.log("Length:", message.length); // 13
console.log("Uppercase:", message.toUpperCase()); // HELLO, WORLD!
console.log("Lowercase:", message.toLowerCase()); // hello, world!
console.log("Substring:", message.substring(0, 5)); // Hello
console.log("Replace:", message.replace("World", "JavaScript")); // Hello, JavaScript!
console.log("Split:", message.split(" ")); // ["Hello,", "World!"]

// Exercise 4: Basic Conditionals
console.log("\n4. CONDITIONALS - SOLUTIONS");
console.log("-----------------------------");

// Solution 4.1: Number classification
function classifyNumber(num) {
  if (num > 0) {
    return "Positive";
  } else if (num < 0) {
    return "Negative";
  } else {
    return "Zero";
  }
}
console.log("Number classification:", classifyNumber(5)); // Positive
console.log("Number classification:", classifyNumber(-3)); // Negative
console.log("Number classification:", classifyNumber(0)); // Zero

// Solution 4.2: Voting eligibility
function canVote(age) {
  return age >= 18 ? "Can vote" : "Cannot vote";
}
console.log("Voting eligibility (20):", canVote(20)); // Can vote
console.log("Voting eligibility (16):", canVote(16)); // Cannot vote

// Solution 4.3: Leap year checker
function isLeapYear(year) {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}
console.log("Leap year (2024):", isLeapYear(2024)); // true
console.log("Leap year (2023):", isLeapYear(2023)); // false

// Solution 4.4: Grade calculator
function calculateGrade(score) {
  if (score >= 90) return "A";
  else if (score >= 80) return "B";
  else if (score >= 70) return "C";
  else if (score >= 60) return "D";
  else return "F";
}
console.log("Grade (95):", calculateGrade(95)); // A
console.log("Grade (75):", calculateGrade(75)); // C

// ========================================
// LEVEL 2: INTERMEDIATE SOLUTIONS
// ========================================

console.log("\n\n📖 LEVEL 2: INTERMEDIATE SOLUTIONS");
console.log("====================================");

// Exercise 5: Functions
console.log("\n5. FUNCTIONS - SOLUTIONS");
console.log("-------------------------");

// Solution 5.1: Basic function
function addNumbers(a, b) {
  return a + b;
}
console.log("Sum:", addNumbers(5, 3)); // 8

// Solution 5.2: Even/odd checker
function isEven(num) {
  return num % 2 === 0;
}
console.log("Is 8 even?", isEven(8)); // true
console.log("Is 7 even?", isEven(7)); // false

// Solution 5.3: Factorial
function factorial(n) {
  if (n <= 1) return 1;
  return n * factorial(n - 1);
}
console.log("Factorial of 5:", factorial(5)); // 120

// Solution 5.4: Arrow function
const double = (num) => num * 2;
console.log("Double of 4:", double(4)); // 8

// Solution 5.5: Default parameters
function greet(name = "Guest") {
  return `Hello, ${name}!`;
}
console.log("Greet with name:", greet("Alice")); // Hello, Alice!
console.log("Greet without name:", greet()); // Hello, Guest!

// Solution 5.6: Function returning function
function createMultiplier(factor) {
  return function (number) {
    return number * factor;
  };
}
const multiplyBy3 = createMultiplier(3);
console.log("Multiply 5 by 3:", multiplyBy3(5)); // 15

// Exercise 6: Arrays
console.log("\n6. ARRAYS - SOLUTIONS");
console.log("----------------------");

// Solution 6.1: Array sum
const numbers = [1, 2, 3, 4, 5];
const sum = numbers.reduce((acc, num) => acc + num, 0);
console.log("Array sum:", sum); // 15

// Solution 6.2: Largest and smallest
const max = Math.max(...numbers);
const min = Math.min(...numbers);
console.log("Max:", max, "Min:", min); // Max: 5 Min: 1

// Solution 6.3: Remove duplicates
const duplicates = [1, 2, 2, 3, 4, 4, 5];
const unique = [...new Set(duplicates)];
console.log("Remove duplicates:", unique); // [1, 2, 3, 4, 5]

// Solution 6.4: Sort arrays
const unsorted = [3, 1, 4, 1, 5, 9, 2, 6];
const ascending = [...unsorted].sort((a, b) => a - b);
const descending = [...unsorted].sort((a, b) => b - a);
console.log("Ascending:", ascending); // [1, 1, 2, 3, 4, 5, 6, 9]
console.log("Descending:", descending); // [9, 6, 5, 4, 3, 2, 1, 1]

// Solution 6.5: Filter even numbers
const evenNumbers = numbers.filter((num) => num % 2 === 0);
console.log("Even numbers:", evenNumbers); // [2, 4]

// Solution 6.6: Map to squares
const squares = numbers.map((num) => num * num);
console.log("Squares:", squares); // [1, 4, 9, 16, 25]

// Solution 6.7: Find index
const index = numbers.indexOf(3);
console.log("Index of 3:", index); // 2

// Solution 6.8: Merge arrays
const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];
const merged = [...arr1, ...arr2];
console.log("Merged arrays:", merged); // [1, 2, 3, 4, 5, 6]

// Solution 6.9: Reverse array
const reversed = [...numbers].reverse();
console.log("Reversed:", reversed); // [5, 4, 3, 2, 1]

// Exercise 7: Objects
console.log("\n7. OBJECTS - SOLUTIONS");
console.log("------------------------");

// Solution 7.1: Create person object
const person = {
  firstName: "John",
  lastName: "Doe",
  age: 30,
  city: "New York",
};

// Solution 7.2: Add, modify, delete properties
person.email = "john@example.com"; // Add
person.age = 31; // Modify
delete person.city; // Delete
console.log("Person object:", person);

// Solution 7.3: Nested object access
const student = {
  name: "Alice",
  grades: {
    math: 95,
    science: 87,
    english: 92,
  },
};
console.log("Math grade:", student.grades.math); // 95

// Solution 7.4: Loop through object properties
for (const key in person) {
  console.log(`${key}: ${person[key]}`);
}

// Solution 7.5: Array of objects
const students = [
  { name: "Alice", grade: 95 },
  { name: "Bob", grade: 87 },
  { name: "Charlie", grade: 92 },
];

// Solution 7.6: Find objects in array
const topStudent = students.find((student) => student.grade >= 90);
console.log("Top student:", topStudent); // { name: "Alice", grade: 95 }

// Solution 7.7: Object destructuring
const { firstName, lastName, age } = person;
console.log("Destructured:", firstName, lastName, age); // John Doe 31

// Exercise 8: Loops
console.log("\n8. LOOPS - SOLUTIONS");
console.log("---------------------");

// Solution 8.1: For loop
console.log("Numbers 1 to 10:");
for (let i = 1; i <= 10; i++) {
  console.log(i);
}

// Solution 8.2: While loop for even numbers
console.log("Even numbers 1 to 20:");
let num = 1;
while (num <= 20) {
  if (num % 2 === 0) {
    console.log(num);
  }
  num++;
}

// Solution 8.3: Nested loops for multiplication table
console.log("Multiplication table (5x5):");
for (let i = 1; i <= 5; i++) {
  let row = "";
  for (let j = 1; j <= 5; j++) {
    row += `${i * j}\t`;
  }
  console.log(row);
}

// Solution 8.4: For...in loop
console.log("Object properties:");
for (const key in person) {
  console.log(`${key}: ${person[key]}`);
}

// Solution 8.5: For...of loop
console.log("Array elements:");
for (const number of numbers) {
  console.log(number);
}

// Solution 8.6: forEach method
console.log("Using forEach:");
numbers.forEach((num, index) => {
  console.log(`Index ${index}: ${num}`);
});

// Solution 8.7: Break and continue
console.log("Break and continue example:");
for (let i = 1; i <= 10; i++) {
  if (i === 3) continue; // Skip 3
  if (i === 8) break; // Stop at 8
  console.log(i);
}

// Exercise 9: Error Handling
console.log("\n9. ERROR HANDLING - SOLUTIONS");
console.log("-------------------------------");

// Solution 9.1: Try-catch for division by zero
function safeDivide(a, b) {
  try {
    if (b === 0) {
      throw new Error("Division by zero is not allowed");
    }
    return a / b;
  } catch (error) {
    console.error("Error:", error.message);
    return null;
  }
}
console.log("Safe divide (10/2):", safeDivide(10, 2)); // 5
console.log("Safe divide (10/0):", safeDivide(10, 0)); // null

// Solution 9.2: Input validation
function validateAge(age) {
  if (typeof age !== "number") {
    throw new Error("Age must be a number");
  }
  if (age < 0) {
    throw new Error("Age cannot be negative");
  }
  return true;
}

try {
  validateAge(25);
  console.log("Age validation passed");
} catch (error) {
  console.error("Validation error:", error.message);
}

// ========================================
// LEVEL 3: ADVANCED SOLUTIONS
// ========================================

console.log("\n\n🎯 LEVEL 3: ADVANCED SOLUTIONS");
console.log("===============================");

// Exercise 10: Closures and Scope
console.log("\n10. CLOSURES & SCOPE - SOLUTIONS");
console.log("----------------------------------");

// Solution 10.1: Counter using closure
function createCounter() {
  let count = 0;
  return function () {
    count++;
    return count;
  };
}
const counter = createCounter();
console.log("Counter:", counter()); // 1
console.log("Counter:", counter()); // 2
console.log("Counter:", counter()); // 3

// Solution 10.2: Private variable using closure
function createBankAccount(initialBalance) {
  let balance = initialBalance;

  return {
    deposit: function (amount) {
      balance += amount;
      return balance;
    },
    withdraw: function (amount) {
      if (amount <= balance) {
        balance -= amount;
        return balance;
      }
      throw new Error("Insufficient funds");
    },
    getBalance: function () {
      return balance;
    },
  };
}

const account = createBankAccount(100);
console.log("Initial balance:", account.getBalance()); // 100
console.log("After deposit:", account.deposit(50)); // 150
console.log("After withdrawal:", account.withdraw(30)); // 120

// Solution 10.3: Function factory
function createMultiplier(factor) {
  return function (number) {
    return number * factor;
  };
}
const double = createMultiplier(2);
const triple = createMultiplier(3);
console.log("Double 5:", double(5)); // 10
console.log("Triple 5:", triple(5)); // 15

// Exercise 11: Prototypes and Inheritance
console.log("\n11. PROTOTYPES & INHERITANCE - SOLUTIONS");
console.log("------------------------------------------");

// Solution 11.1: Constructor function
function Person(name, age) {
  this.name = name;
  this.age = age;
}

// Solution 11.2: Add methods to prototype
Person.prototype.greet = function () {
  return `Hello, I'm ${this.name} and I'm ${this.age} years old`;
};

Person.prototype.haveBirthday = function () {
  this.age++;
  return this.age;
};

const person1 = new Person("Alice", 25);
console.log("Greeting:", person1.greet());
console.log("After birthday:", person1.haveBirthday());

// Solution 11.3: Inheritance
function Student(name, age, grade) {
  Person.call(this, name, age);
  this.grade = grade;
}

Student.prototype = Object.create(Person.prototype);
Student.prototype.constructor = Student;

Student.prototype.study = function () {
  return `${this.name} is studying`;
};

const student1 = new Student("Bob", 20, "A");
console.log("Student greeting:", student1.greet());
console.log("Student studying:", student1.study());

// Exercise 12: ES6+ Features
console.log("\n12. ES6+ FEATURES - SOLUTIONS");
console.log("-------------------------------");

// Solution 12.1: Template literals
const name = "Alice";
const age = 30;
const message = `Hello, my name is ${name} and I am ${age} years old`;
console.log("Template literal:", message);

// Solution 12.2: Destructuring
const user = { id: 1, name: "John", email: "john@example.com" };
const { id, name: userName, email } = user;
console.log("Destructured:", id, userName, email);

const colors = ["red", "green", "blue"];
const [first, second, third] = colors;
console.log("Array destructuring:", first, second, third);

// Solution 12.3: Spread and rest operators
const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];
const combined = [...arr1, ...arr2];
console.log("Spread operator:", combined);

function sum(...numbers) {
  return numbers.reduce((acc, num) => acc + num, 0);
}
console.log("Rest operator:", sum(1, 2, 3, 4, 5)); // 15

// Solution 12.4: Classes
class Animal {
  constructor(name, species) {
    this.name = name;
    this.species = species;
  }

  speak() {
    return `${this.name} makes a sound`;
  }
}

class Dog extends Animal {
  constructor(name, breed) {
    super(name, "Dog");
    this.breed = breed;
  }

  speak() {
    return `${this.name} barks`;
  }
}

const dog = new Dog("Buddy", "Golden Retriever");
console.log("Dog speaks:", dog.speak());

// Exercise 13: Asynchronous JavaScript
console.log("\n13. ASYNCHRONOUS JAVASCRIPT - SOLUTIONS");
console.log("----------------------------------------");

// Solution 13.1: setTimeout and setInterval
console.log("Starting async operations...");

setTimeout(() => {
  console.log("This runs after 1 second");
}, 1000);

// Solution 13.2: Promises
function fetchData() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const success = Math.random() > 0.5;
      if (success) {
        resolve("Data fetched successfully");
      } else {
        reject("Failed to fetch data");
      }
    }, 1000);
  });
}

fetchData()
  .then((data) => console.log("Promise resolved:", data))
  .catch((error) => console.log("Promise rejected:", error));

// Solution 13.3: Async/await
async function fetchDataAsync() {
  try {
    const data = await fetchData();
    console.log("Async/await success:", data);
  } catch (error) {
    console.log("Async/await error:", error);
  }
}
fetchDataAsync();

// Solution 13.4: Promise.all
const promises = [
  new Promise((resolve) => setTimeout(() => resolve("First"), 1000)),
  new Promise((resolve) => setTimeout(() => resolve("Second"), 2000)),
  new Promise((resolve) => setTimeout(() => resolve("Third"), 1500)),
];

Promise.all(promises).then((results) =>
  console.log("Promise.all results:", results)
);

// Exercise 14: Higher-Order Functions
console.log("\n14. HIGHER-ORDER FUNCTIONS - SOLUTIONS");
console.log("---------------------------------------");

// Solution 14.1: Custom map function
function customMap(array, callback) {
  const result = [];
  for (let i = 0; i < array.length; i++) {
    result.push(callback(array[i], i, array));
  }
  return result;
}

const numbers = [1, 2, 3, 4, 5];
const doubled = customMap(numbers, (x) => x * 2);
console.log("Custom map:", doubled); // [2, 4, 6, 8, 10]

// Solution 14.2: Custom filter function
function customFilter(array, callback) {
  const result = [];
  for (let i = 0; i < array.length; i++) {
    if (callback(array[i], i, array)) {
      result.push(array[i]);
    }
  }
  return result;
}

const evens = customFilter(numbers, (x) => x % 2 === 0);
console.log("Custom filter:", evens); // [2, 4]

// Solution 14.3: Custom reduce function
function customReduce(array, callback, initialValue) {
  let accumulator = initialValue !== undefined ? initialValue : array[0];
  let startIndex = initialValue !== undefined ? 0 : 1;

  for (let i = startIndex; i < array.length; i++) {
    accumulator = callback(accumulator, array[i], i, array);
  }
  return accumulator;
}

const sum = customReduce(numbers, (acc, num) => acc + num, 0);
console.log("Custom reduce:", sum); // 15

// Solution 14.4: Function composition
function compose(f, g) {
  return function (x) {
    return f(g(x));
  };
}

const addOne = (x) => x + 1;
const multiplyByTwo = (x) => x * 2;
const addOneThenMultiplyByTwo = compose(multiplyByTwo, addOne);
console.log("Function composition:", addOneThenMultiplyByTwo(5)); // 12

// Solution 14.5: Currying
function curry(fn) {
  return function curried(...args) {
    if (args.length >= fn.length) {
      return fn.apply(this, args);
    } else {
      return function (...nextArgs) {
        return curried(...args, ...nextArgs);
      };
    }
  };
}

function add(a, b, c) {
  return a + b + c;
}

const curriedAdd = curry(add);
console.log("Currying:", curriedAdd(1)(2)(3)); // 6
console.log("Currying:", curriedAdd(1, 2)(3)); // 6

// Solution 14.6: Memoization
function memoize(fn) {
  const cache = {};
  return function (...args) {
    const key = JSON.stringify(args);
    if (key in cache) {
      return cache[key];
    }
    const result = fn.apply(this, args);
    cache[key] = result;
    return result;
  };
}

const expensiveFunction = memoize(function (n) {
  console.log(`Computing for ${n}`);
  return n * n;
});

console.log("Memoization:", expensiveFunction(5)); // Computing for 5, 25
console.log("Memoization:", expensiveFunction(5)); // 25 (from cache)

// Exercise 15: Advanced Array Methods
console.log("\n15. ADVANCED ARRAY METHODS - SOLUTIONS");
console.log("----------------------------------------");

// Solution 15.1: Flatten nested arrays
function flattenArray(arr) {
  return arr.reduce((flat, item) => {
    return flat.concat(Array.isArray(item) ? flattenArray(item) : item);
  }, []);
}

const nested = [1, [2, 3], [4, [5, 6]]];
console.log("Flattened:", flattenArray(nested)); // [1, 2, 3, 4, 5, 6]

// Solution 15.2: Group by property
function groupBy(array, key) {
  return array.reduce((groups, item) => {
    const group = item[key];
    groups[group] = groups[group] || [];
    groups[group].push(item);
    return groups;
  }, {});
}

const people = [
  { name: "Alice", age: 25, city: "NYC" },
  { name: "Bob", age: 30, city: "LA" },
  { name: "Charlie", age: 25, city: "NYC" },
];

console.log("Grouped by age:", groupBy(people, "age"));

// Solution 15.3: Array intersection
function intersection(arr1, arr2) {
  return arr1.filter((item) => arr2.includes(item));
}

const arr1 = [1, 2, 3, 4, 5];
const arr2 = [3, 4, 5, 6, 7];
console.log("Intersection:", intersection(arr1, arr2)); // [3, 4, 5]

// Solution 15.4: Remove falsy values
function removeFalsy(arr) {
  return arr.filter(Boolean);
}

const mixed = [0, 1, false, 2, "", 3, null, undefined, 4];
console.log("Remove falsy:", removeFalsy(mixed)); // [1, 2, 3, 4]

// Solution 15.5: Chunk array
function chunkArray(arr, size) {
  const chunks = [];
  for (let i = 0; i < arr.length; i += size) {
    chunks.push(arr.slice(i, i + size));
  }
  return chunks;
}

const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9];
console.log("Chunked:", chunkArray(numbers, 3)); // [[1, 2, 3], [4, 5, 6], [7, 8, 9]]

// Exercise 16: Regular Expressions
console.log("\n16. REGULAR EXPRESSIONS - SOLUTIONS");
console.log("------------------------------------");

// Solution 16.1: Email validation
function validateEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

console.log("Email validation:", validateEmail("test@example.com")); // true
console.log("Email validation:", validateEmail("invalid-email")); // false

// Solution 16.2: Extract numbers
function extractNumbers(str) {
  const numberRegex = /\d+/g;
  return str.match(numberRegex) || [];
}

const text = "I have 5 apples and 3 oranges";
console.log("Extracted numbers:", extractNumbers(text)); // ["5", "3"]

// Solution 16.3: Replace patterns
function replacePatterns(str) {
  return str.replace(/\b\w+/g, (word) => word.toUpperCase());
}

console.log("Replace patterns:", replacePatterns("hello world")); // "HELLO WORLD"

// Solution 16.4: Phone number validation
function validatePhone(phone) {
  const phoneRegex = /^\(\d{3}\) \d{3}-\d{4}$/;
  return phoneRegex.test(phone);
}

console.log("Phone validation:", validatePhone("(123) 456-7890")); // true
console.log("Phone validation:", validatePhone("123-456-7890")); // false

// Solution 16.5: Extract URLs
function extractUrls(text) {
  const urlRegex = /https?:\/\/[^\s]+/g;
  return text.match(urlRegex) || [];
}

const textWithUrls = "Visit https://example.com and http://test.org";
console.log("Extracted URLs:", extractUrls(textWithUrls));

// Solution 16.6: Password strength validation
function validatePassword(password) {
  const minLength = 8;
  const hasUpperCase = /[A-Z]/.test(password);
  const hasLowerCase = /[a-z]/.test(password);
  const hasNumbers = /\d/.test(password);
  const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password);

  return {
    isValid:
      password.length >= minLength &&
      hasUpperCase &&
      hasLowerCase &&
      hasNumbers &&
      hasSpecialChar,
    checks: {
      minLength: password.length >= minLength,
      hasUpperCase,
      hasLowerCase,
      hasNumbers,
      hasSpecialChar,
    },
  };
}

console.log("Password validation:", validatePassword("MyPass123!"));

// Exercise 17: DOM Manipulation (Browser Environment)
console.log("\n17. DOM MANIPULATION - SOLUTIONS");
console.log("----------------------------------");
console.log("Note: These solutions work in browser environment");

// Solution 17.1: Element selection
// const elementById = document.getElementById('myId');
// const elementsByClass = document.getElementsByClassName('myClass');
// const elementsByTag = document.getElementsByTagName('div');

// Solution 17.2: Modify content and attributes
// elementById.textContent = 'New content';
// elementById.setAttribute('class', 'new-class');

// Solution 17.3: Add and remove CSS classes
// elementById.classList.add('active');
// elementById.classList.remove('inactive');
// elementById.classList.toggle('visible');

// Solution 17.4: Create and append elements
// const newElement = document.createElement('div');
// newElement.textContent = 'New element';
// document.body.appendChild(newElement);

// Solution 17.5: Event handling
// elementById.addEventListener('click', function(event) {
//     console.log('Element clicked!');
// });

// Exercise 18: Local Storage
console.log("\n18. LOCAL STORAGE - SOLUTIONS");
console.log("-------------------------------");
console.log("Note: These solutions work in browser environment");

// Solution 18.1: Store data
// localStorage.setItem('username', 'john_doe');
// localStorage.setItem('userData', JSON.stringify({ name: 'John', age: 30 }));

// Solution 18.2: Retrieve data
// const username = localStorage.getItem('username');
// const userData = JSON.parse(localStorage.getItem('userData'));

// Solution 18.3: Update and delete data
// localStorage.setItem('username', 'jane_doe'); // Update
// localStorage.removeItem('username'); // Delete specific item
// localStorage.clear(); // Delete all

// Solution 18.4: Storage event handling
// window.addEventListener('storage', function(event) {
//     console.log('Storage changed:', event.key, event.newValue);
// });

// Exercise 19: API Integration
console.log("\n19. API INTEGRATION - SOLUTIONS");
console.log("---------------------------------");

// Solution 19.1: Basic fetch request
async function fetchUserData(userId) {
  try {
    const response = await fetch(
      `https://jsonplaceholder.typicode.com/users/${userId}`
    );
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const userData = await response.json();
    return userData;
  } catch (error) {
    console.error("Error fetching user data:", error);
    return null;
  }
}

// Usage example (commented out to avoid actual API call)
// fetchUserData(1).then(user => console.log('User data:', user));

// Solution 19.2: POST request
async function createPost(postData) {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(postData),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const newPost = await response.json();
    return newPost;
  } catch (error) {
    console.error("Error creating post:", error);
    return null;
  }
}

// Exercise 20: Advanced Algorithms
console.log("\n20. ADVANCED ALGORITHMS - SOLUTIONS");
console.log("-------------------------------------");

// Solution 20.1: Binary search
function binarySearch(arr, target) {
  let left = 0;
  let right = arr.length - 1;

  while (left <= right) {
    const mid = Math.floor((left + right) / 2);

    if (arr[mid] === target) {
      return mid;
    } else if (arr[mid] < target) {
      left = mid + 1;
    } else {
      right = mid - 1;
    }
  }

  return -1;
}

const sortedArray = [1, 3, 5, 7, 9, 11, 13, 15];
console.log("Binary search:", binarySearch(sortedArray, 7)); // 3

// Solution 20.2: Bubble sort
function bubbleSort(arr) {
  const n = arr.length;
  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      if (arr[j] > arr[j + 1]) {
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
      }
    }
  }
  return arr;
}

const unsorted = [64, 34, 25, 12, 22, 11, 90];
console.log("Bubble sort:", bubbleSort([...unsorted]));

// Solution 20.3: Quick sort
function quickSort(arr) {
  if (arr.length <= 1) return arr;

  const pivot = arr[Math.floor(arr.length / 2)];
  const left = arr.filter((x) => x < pivot);
  const middle = arr.filter((x) => x === pivot);
  const right = arr.filter((x) => x > pivot);

  return [...quickSort(left), ...middle, ...quickSort(right)];
}

console.log("Quick sort:", quickSort([...unsorted]));

// Solution 20.4: Two sum problem
function twoSum(nums, target) {
  const map = new Map();

  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i];
    if (map.has(complement)) {
      return [map.get(complement), i];
    }
    map.set(nums[i], i);
  }

  return [];
}

console.log("Two sum:", twoSum([2, 7, 11, 15], 9)); // [0, 1]

// Solution 20.5: Palindrome checker
function isPalindrome(str) {
  const cleaned = str.toLowerCase().replace(/[^a-z0-9]/g, "");
  return cleaned === cleaned.split("").reverse().join("");
}

console.log(
  "Palindrome check:",
  isPalindrome("A man, a plan, a canal: Panama")
); // true

// Solution 20.6: Fibonacci sequence
function fibonacci(n) {
  if (n <= 1) return n;
  return fibonacci(n - 1) + fibonacci(n - 2);
}

// Optimized version with memoization
function fibonacciMemo(n, memo = {}) {
  if (n in memo) return memo[n];
  if (n <= 1) return n;

  memo[n] = fibonacciMemo(n - 1, memo) + fibonacciMemo(n - 2, memo);
  return memo[n];
}

console.log("Fibonacci (10):", fibonacciMemo(10)); // 55

// Solution 20.7: Anagram checker
function areAnagrams(str1, str2) {
  const normalize = (str) =>
    str
      .toLowerCase()
      .replace(/[^a-z]/g, "")
      .split("")
      .sort()
      .join("");
  return normalize(str1) === normalize(str2);
}

console.log("Anagram check:", areAnagrams("listen", "silent")); // true

console.log("\n🎉 All solutions completed!");
console.log("==========================");
console.log("You now have comprehensive examples of JavaScript concepts!");
console.log("Practice these regularly to master JavaScript! 🚀");
