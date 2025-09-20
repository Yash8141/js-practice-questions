// ========================================
// COMPLETE JAVASCRIPT SOLUTIONS
// Comprehensive Solutions for ALL JavaScript Topics
// ========================================

console.log("📚 COMPLETE JAVASCRIPT SOLUTIONS");
console.log("=================================");
console.log("Master every JavaScript concept with detailed explanations!\n");

// ========================================
// PART 1: FUNDAMENTALS SOLUTIONS
// ========================================

console.log("📚 PART 1: FUNDAMENTALS SOLUTIONS");
console.log("==================================");

// Exercise 1: Complete Data Types & Variables
console.log("\n1. COMPLETE DATA TYPES & VARIABLES - SOLUTIONS");
console.log("----------------------------------------------");

// Solution 1.1: All primitive data types
const stringVar = "Hello World"; // String
const numberVar = 42; // Number
const bigIntVar = 123456789012345678901234567890n; // BigInt
const booleanVar = true; // Boolean
const undefinedVar = undefined; // Undefined
const nullVar = null; // Null
const symbolVar = Symbol("id"); // Symbol

console.log("String:", stringVar, typeof stringVar);
console.log("Number:", numberVar, typeof numberVar);
console.log("BigInt:", bigIntVar, typeof bigIntVar);
console.log("Boolean:", booleanVar, typeof booleanVar);
console.log("Undefined:", undefinedVar, typeof undefinedVar);
console.log("Null:", nullVar, typeof nullVar);
console.log("Symbol:", symbolVar, typeof symbolVar);

// Solution 1.2: Reference data types
const objectVar = { name: "John", age: 30 }; // Object
const arrayVar = [1, 2, 3, 4, 5]; // Array
const functionVar = function () {
  return "Hello";
}; // Function
const dateVar = new Date(); // Date
const regexVar = /hello/gi; // RegExp

console.log("Object:", objectVar, typeof objectVar);
console.log("Array:", arrayVar, typeof arrayVar);
console.log("Function:", functionVar, typeof functionVar);
console.log("Date:", dateVar, typeof dateVar);
console.log("RegExp:", regexVar, typeof regexVar);

// Solution 1.3: Variable declarations
var oldStyle = "var declaration"; // Function scoped
let blockScoped = "let declaration"; // Block scoped
const constant = "const declaration"; // Block scoped, immutable

console.log("Var:", oldStyle);
console.log("Let:", blockScoped);
console.log("Const:", constant);

// Solution 1.4: Type coercion
console.log("Type coercion examples:");
console.log("String + Number:", "5" + 3); // "53"
console.log("Number + String:", 5 + "3"); // "53"
console.log("Boolean + Number:", true + 1); // 2
console.log("String to Number:", Number("123")); // 123
console.log("Number to String:", String(123)); // "123"

// Solution 1.5: Type checking
function typeCheck(value) {
  return {
    value: value,
    type: typeof value,
    isArray: Array.isArray(value),
    isNull: value === null,
    isUndefined: value === undefined,
    isNaN: Number.isNaN(value),
    isFinite: Number.isFinite(value),
  };
}

console.log("Type checking:", typeCheck(42));
console.log("Type checking:", typeCheck([1, 2, 3]));
console.log("Type checking:", typeCheck(null));

// Exercise 2: Complete String Methods
console.log("\n2. COMPLETE STRING METHODS - SOLUTIONS");
console.log("---------------------------------------");

const text = "Hello World JavaScript";

// Solution 2.1: Character access methods
console.log("charAt(0):", text.charAt(0)); // "H"
console.log("charCodeAt(0):", text.charCodeAt(0)); // 72
console.log("codePointAt(0):", text.codePointAt(0)); // 72
console.log("[] access:", text[0]); // "H"

// Solution 2.2: String search methods
console.log("indexOf('World'):", text.indexOf("World")); // 6
console.log("lastIndexOf('l'):", text.lastIndexOf("l")); // 9
console.log("search(/World/):", text.search(/World/)); // 6
console.log("includes('JavaScript'):", text.includes("JavaScript")); // true
console.log("startsWith('Hello'):", text.startsWith("Hello")); // true
console.log("endsWith('Script'):", text.endsWith("Script")); // true

// Solution 2.3: String modification methods
console.log("concat('!', '!'):", text.concat("!", "!")); // "Hello World JavaScript!!"
console.log("replace('World', 'Universe'):", text.replace("World", "Universe"));
console.log("replaceAll('l', 'L'):", text.replaceAll("l", "L"));

// Solution 2.4: String extraction methods
console.log("slice(6, 11):", text.slice(6, 11)); // "World"
console.log("substring(6, 11):", text.substring(6, 11)); // "World"
console.log("substr(6, 5):", text.substr(6, 5)); // "World"

// Solution 2.5: String case methods
console.log("toLowerCase():", text.toLowerCase()); // "hello world javascript"
console.log("toUpperCase():", text.toUpperCase()); // "HELLO WORLD JAVASCRIPT"
console.log("toLocaleLowerCase():", text.toLocaleLowerCase());
console.log("toLocaleUpperCase():", text.toLocaleUpperCase());

// Solution 2.6: String trimming methods
const spacedText = "  Hello World  ";
console.log("trim():", `"${spacedText.trim()}"`); // "Hello World"
console.log("trimStart():", `"${spacedText.trimStart()}"`); // "Hello World  "
console.log("trimEnd():", `"${spacedText.trimEnd()}"`); // "  Hello World"

// Solution 2.7: String padding methods
const shortText = "42";
console.log("padStart(5, '0'):", shortText.padStart(5, "0")); // "00042"
console.log("padEnd(5, '0'):", shortText.padEnd(5, "0")); // "42000"

// Solution 2.8: String repetition and splitting
console.log("repeat(3):", "Hello ".repeat(3)); // "Hello Hello Hello "
console.log("split(' '):", text.split(" ")); // ["Hello", "World", "JavaScript"]

// Solution 2.9: String matching methods
const email = "user@example.com";
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
console.log("match(emailRegex):", email.match(emailRegex));
console.log("matchAll(/l/g):", [...text.matchAll(/l/g)]);

// Solution 2.10: Template literals and tagged templates
const name = "John";
const age = 30;
const template = `Hello, my name is ${name} and I am ${age} years old`;
console.log("Template literal:", template);

// Tagged template function
function highlight(strings, ...values) {
  return strings.reduce((result, string, i) => {
    return result + string + (values[i] ? `<mark>${values[i]}</mark>` : "");
  }, "");
}
console.log(
  "Tagged template:",
  highlight`Hello ${name}, you are ${age} years old`
);

// Solution 2.11: String static methods
console.log(
  "String.fromCharCode(72, 101, 108, 108, 111):",
  String.fromCharCode(72, 101, 108, 108, 111)
);
console.log("String.fromCodePoint(128512):", String.fromCodePoint(128512)); // 😀
console.log("String.raw`Hello\nWorld`:", String.raw`Hello\nWorld`);

// Exercise 3: Complete Number Methods
console.log("\n3. COMPLETE NUMBER METHODS - SOLUTIONS");
console.log("---------------------------------------");

// Solution 3.1: Number static methods
console.log("Number.isNaN(NaN):", Number.isNaN(NaN)); // true
console.log("Number.isFinite(42):", Number.isFinite(42)); // true
console.log("Number.isInteger(42):", Number.isInteger(42)); // true
console.log("Number.parseFloat('3.14'):", Number.parseFloat("3.14")); // 3.14
console.log("Number.parseInt('42'):", Number.parseInt("42")); // 42

// Solution 3.2: Number instance methods
const num = 3.14159;
console.log("toFixed(2):", num.toFixed(2)); // "3.14"
console.log("toPrecision(3):", num.toPrecision(3)); // "3.14"
console.log("toExponential(2):", num.toExponential(2)); // "3.14e+0"
console.log("toString(16):", num.toString(16)); // "3.243f6a8885a3"
console.log("valueOf():", num.valueOf()); // 3.14159

// Solution 3.3: Math methods
console.log("Math.abs(-5):", Math.abs(-5)); // 5
console.log("Math.ceil(3.2):", Math.ceil(3.2)); // 4
console.log("Math.floor(3.8):", Math.floor(3.8)); // 3
console.log("Math.round(3.5):", Math.round(3.5)); // 4
console.log("Math.max(1, 2, 3):", Math.max(1, 2, 3)); // 3
console.log("Math.min(1, 2, 3):", Math.min(1, 2, 3)); // 1
console.log("Math.random():", Math.random()); // Random number 0-1
console.log("Math.sqrt(16):", Math.sqrt(16)); // 4
console.log("Math.pow(2, 3):", Math.pow(2, 3)); // 8
console.log("Math.sin(Math.PI/2):", Math.sin(Math.PI / 2)); // 1

// Solution 3.4: BigInt operations
const bigNum1 = 123456789012345678901234567890n;
const bigNum2 = 987654321098765432109876543210n;
console.log("BigInt addition:", bigNum1 + bigNum2);
console.log("BigInt multiplication:", bigNum1 * bigNum2);
console.log("BigInt division:", bigNum2 / bigNum1);

// Solution 3.5: Number formatting and internationalization
const price = 1234.56;
console.log("toLocaleString():", price.toLocaleString()); // "1,234.56"
console.log("toLocaleString('de-DE'):", price.toLocaleString("de-DE")); // "1.234,56"
console.log(
  "toLocaleString('en-US', {style: 'currency', currency: 'USD'}):",
  price.toLocaleString("en-US", { style: "currency", currency: "USD" })
); // "$1,234.56"

// Exercise 4: Complete Boolean & Logical Operations
console.log("\n4. COMPLETE BOOLEAN & LOGICAL OPERATIONS - SOLUTIONS");
console.log("-----------------------------------------------------");

// Solution 4.1: Truthy and falsy values
const falsyValues = [false, 0, -0, 0n, "", null, undefined, NaN];
const truthyValues = [true, 1, "hello", [], {}, function () {}];

console.log("Falsy values:");
falsyValues.forEach((value) => {
  console.log(`${value} is ${Boolean(value) ? "truthy" : "falsy"}`);
});

console.log("Truthy values:");
truthyValues.forEach((value) => {
  console.log(`${value} is ${Boolean(value) ? "truthy" : "falsy"}`);
});

// Solution 4.2: Logical operators
const a = true;
const b = false;
const c = "hello";

console.log("Logical AND (&&):", a && b); // false
console.log("Logical OR (||):", a || b); // true
console.log("Logical NOT (!):", !a); // false
console.log("Nullish coalescing (??):", null ?? "default"); // "default"

// Solution 4.3: Short-circuit evaluation
function sideEffect() {
  console.log("Side effect executed!");
  return true;
}

console.log("Short-circuit with &&:", false && sideEffect()); // false, no side effect
console.log("Short-circuit with ||:", true || sideEffect()); // true, no side effect

// Solution 4.4: Comparison operators
console.log("Equality (==):", 5 == "5"); // true (type coercion)
console.log("Strict equality (===):", 5 === "5"); // false (no type coercion)
console.log("Inequality (!=):", 5 != "5"); // false
console.log("Strict inequality (!==):", 5 !== "5"); // true
console.log("Greater than (>):", 5 > 3); // true
console.log("Less than (<):", 3 < 5); // true
console.log("Greater than or equal (>=):", 5 >= 5); // true
console.log("Less than or equal (<=):", 3 <= 5); // true

// Solution 4.5: Type coercion in comparisons
console.log("Type coercion examples:");
console.log("'5' == 5:", "5" == 5); // true
console.log("'5' === 5:", "5" === 5); // false
console.log("true == 1:", true == 1); // true
console.log("true === 1:", true === 1); // false
console.log("null == undefined:", null == undefined); // true
console.log("null === undefined:", null === undefined); // false

console.log("\n🎉 PART 1 SOLUTIONS COMPLETED!");
console.log("==============================");
console.log("You've mastered the fundamentals of JavaScript!");
console.log("Continue to Part 2 for Arrays & Objects! 🚀");

// ========================================
// PART 2: ARRAYS & OBJECTS SOLUTIONS
// ========================================

console.log("\n\n📖 PART 2: ARRAYS & OBJECTS SOLUTIONS");
console.log("=====================================");

// Exercise 5: Complete Array Methods
console.log("\n5. COMPLETE ARRAY METHODS - SOLUTIONS");
console.log("--------------------------------------");

// Solution 5.1: Mutating methods
let arr = [1, 2, 3, 4, 5];
console.log("Original array:", arr);

// Push and pop
arr.push(6);
console.log("After push(6):", arr); // [1, 2, 3, 4, 5, 6]
arr.pop();
console.log("After pop():", arr); // [1, 2, 3, 4, 5]

// Shift and unshift
arr.unshift(0);
console.log("After unshift(0):", arr); // [0, 1, 2, 3, 4, 5]
arr.shift();
console.log("After shift():", arr); // [1, 2, 3, 4, 5]

// Splice
arr.splice(2, 1, "a", "b");
console.log("After splice(2, 1, 'a', 'b'):", arr); // [1, 2, 'a', 'b', 4, 5]

// Sort and reverse
arr.sort();
console.log("After sort():", arr); // [1, 2, 4, 5, 'a', 'b']
arr.reverse();
console.log("After reverse():", arr); // ['b', 'a', 5, 4, 2, 1]

// Fill
arr.fill(0, 2, 4);
console.log("After fill(0, 2, 4):", arr); // ['b', 'a', 0, 0, 2, 1]

// CopyWithin
arr.copyWithin(0, 3, 5);
console.log("After copyWithin(0, 3, 5):", arr); // [0, 0, 0, 0, 2, 1]

// Solution 5.2: Accessor methods
const numbers = [1, 2, 3, 4, 5];
const moreNumbers = [6, 7, 8];

console.log("concat():", numbers.concat(moreNumbers)); // [1, 2, 3, 4, 5, 6, 7, 8]
console.log("slice(1, 4):", numbers.slice(1, 4)); // [2, 3, 4]
console.log("indexOf(3):", numbers.indexOf(3)); // 2
console.log("lastIndexOf(3):", numbers.lastIndexOf(3)); // 2
console.log("includes(3):", numbers.includes(3)); // true
console.log("join('-'):", numbers.join("-")); // "1-2-3-4-5"
console.log("toString():", numbers.toString()); // "1,2,3,4,5"
console.log("toLocaleString():", numbers.toLocaleString()); // "1,2,3,4,5"

// Solution 5.3: Iteration methods
const data = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

console.log("forEach():");
data.forEach((item, index) => {
  console.log(`Index ${index}: ${item}`);
});

console.log(
  "map() - squares:",
  data.map((x) => x * x)
); // [1, 4, 9, 16, 25, 36, 49, 64, 81, 100]
console.log(
  "filter() - evens:",
  data.filter((x) => x % 2 === 0)
); // [2, 4, 6, 8, 10]
console.log(
  "reduce() - sum:",
  data.reduce((acc, curr) => acc + curr, 0)
); // 55
console.log(
  "reduceRight() - reverse sum:",
  data.reduceRight((acc, curr) => acc + curr, 0)
); // 55
console.log(
  "every() - all positive:",
  data.every((x) => x > 0)
); // true
console.log(
  "some() - has even:",
  data.some((x) => x % 2 === 0)
); // true
console.log(
  "find() - first even:",
  data.find((x) => x % 2 === 0)
); // 2
console.log(
  "findIndex() - first even index:",
  data.findIndex((x) => x % 2 === 0)
); // 1

// Solution 5.4: Array static methods
console.log("Array.from('hello'):", Array.from("hello")); // ['h', 'e', 'l', 'l', 'o']
console.log("Array.of(1, 2, 3):", Array.of(1, 2, 3)); // [1, 2, 3]
console.log("Array.isArray([1, 2, 3]):", Array.isArray([1, 2, 3])); // true
console.log("Array.isArray('hello'):", Array.isArray("hello")); // false

// Solution 5.5: Array iterator methods
const fruits = ["apple", "banana", "cherry"];
console.log("keys():", [...fruits.keys()]); // [0, 1, 2]
console.log("values():", [...fruits.values()]); // ['apple', 'banana', 'cherry']
console.log("entries():", [...fruits.entries()]); // [[0, 'apple'], [1, 'banana'], [2, 'cherry']]

// Solution 5.6: Array destructuring and spread
const [first, second, ...rest] = data;
console.log("Destructuring - first:", first, "second:", second, "rest:", rest);

const spreadArray = [...data, ...moreNumbers];
console.log("Spread operator:", spreadArray);

// Solution 5.7: Array methods with thisArg
const obj = {
  multiplier: 2,
  multiply: function (arr) {
    return arr.map(function (x) {
      return x * this.multiplier;
    }, this);
  },
};
console.log("Array method with thisArg:", obj.multiply([1, 2, 3])); // [2, 4, 6]

// Solution 5.8: Typed arrays
const int8Array = new Int8Array([1, 2, 3, 4, 5]);
const uint8Array = new Uint8Array([1, 2, 3, 4, 5]);
const float32Array = new Float32Array([1.1, 2.2, 3.3, 4.4, 5.5]);

console.log("Int8Array:", int8Array);
console.log("Uint8Array:", uint8Array);
console.log("Float32Array:", float32Array);

// Exercise 6: Complete Object Methods
console.log("\n6. COMPLETE OBJECT METHODS - SOLUTIONS");
console.log("---------------------------------------");

// Solution 6.1: Object creation methods
const obj1 = { name: "John", age: 30 };
const obj2 = Object.create(obj1);
const obj3 = Object.assign({}, obj1, { city: "New York" });

console.log("Object.create():", obj2);
console.log("Object.assign():", obj3);

// Solution 6.2: Object property methods
Object.defineProperty(obj1, "email", {
  value: "john@example.com",
  writable: true,
  enumerable: true,
  configurable: true,
});

Object.defineProperties(obj1, {
  phone: {
    value: "123-456-7890",
    writable: false,
    enumerable: true,
    configurable: true,
  },
  id: {
    value: Symbol("id"),
    enumerable: false,
    configurable: false,
  },
});

console.log("After defineProperty/defineProperties:", obj1);

// Solution 6.3: Object property access methods
console.log("Object.keys():", Object.keys(obj1)); // ['name', 'age', 'email', 'phone']
console.log("Object.values():", Object.values(obj1)); // ['John', 30, 'john@example.com', '123-456-7890']
console.log("Object.entries():", Object.entries(obj1)); // [['name', 'John'], ['age', 30], ...]
console.log(
  "Object.fromEntries():",
  Object.fromEntries([
    ["a", 1],
    ["b", 2],
  ])
); // {a: 1, b: 2}

// Solution 6.4: Object property descriptor methods
console.log("Object.getOwnPropertyNames():", Object.getOwnPropertyNames(obj1));
console.log(
  "Object.getOwnPropertySymbols():",
  Object.getOwnPropertySymbols(obj1)
);
console.log(
  "Object.getOwnPropertyDescriptors():",
  Object.getOwnPropertyDescriptors(obj1)
);

// Solution 6.5: Object property checking methods
console.log("Object.hasOwn(obj1, 'name'):", Object.hasOwn(obj1, "name")); // true
console.log(
  "Object.hasOwn(obj1, 'toString'):",
  Object.hasOwn(obj1, "toString")
); // false
console.log("obj1.hasOwnProperty('name'):", obj1.hasOwnProperty("name")); // true

// Solution 6.6: Object prototype methods
const parent = { species: "human" };
const child = Object.create(parent);
child.name = "Alice";

console.log("Object.getPrototypeOf(child):", Object.getPrototypeOf(child)); // {species: 'human'}
console.log(
  "Object.setPrototypeOf(child, {}):",
  Object.setPrototypeOf(child, {})
);

// Solution 6.7: Object comparison and utility methods
console.log("Object.is(5, 5):", Object.is(5, 5)); // true
console.log("Object.is(NaN, NaN):", Object.is(NaN, NaN)); // true
console.log("Object.is(+0, -0):", Object.is(+0, -0)); // false
console.log("Object.toString():", Object.toString()); // "[object Object]"
console.log("Object.valueOf():", Object.valueOf()); // {}

// Solution 6.8: Object freezing methods
const freezableObj = { a: 1, b: 2 };
Object.freeze(freezableObj);
console.log("Object.isFrozen():", Object.isFrozen(freezableObj)); // true

const sealableObj = { a: 1, b: 2 };
Object.seal(sealableObj);
console.log("Object.isSealed():", Object.isSealed(sealableObj)); // true

const extensibleObj = { a: 1 };
Object.preventExtensions(extensibleObj);
console.log("Object.isExtensible():", Object.isExtensible(extensibleObj)); // false

// Solution 6.9: Object destructuring and spread
const { name, age, ...otherProps } = obj1;
console.log("Destructuring - name:", name, "age:", age, "other:", otherProps);

const spreadObj = { ...obj1, country: "USA" };
console.log("Spread operator:", spreadObj);

// Solution 6.10: Computed property names and method shorthand
const propName = "dynamic";
const objWithComputed = {
  [propName]: "value",
  [Symbol.iterator]() {
    return [1, 2, 3][Symbol.iterator]();
  },
  method() {
    return "shorthand method";
  },
};
console.log("Computed properties:", objWithComputed);

console.log("\n🎉 PART 2 SOLUTIONS COMPLETED!");
console.log("==============================");
console.log("You've mastered Arrays & Objects!");
console.log("Continue to Part 3 for Control Flow & Loops! 🚀");
