// simple function that returns the type of a value
function getType(value) {
  return typeof value;
}
console.log("getType:", getType(123));
console.log("getType:", getType("yasmeen"));

// simple function for addition
function add(a, b) {
  return a + b;
}
console.log("add:", add(2, 3));

// simple function for subtraction
function subtract(a, b) {
  return a - b;
}
console.log("subtract:", subtract(5, 2));

// simple function for multiplication
function multiply(a, b) {
  return a * b;
}
console.log("multiply:", multiply(4, 3));

// simple function for division
function divide(a, b) {
  return a / b;
}
console.log("divide:", divide(10, 2));

// simple function that checks if value is NaN
function isValueNaN(value) {
  return isNaN(value);
}
console.log("isValueNaN with 'abc':", isValueNaN("abc"));
console.log("isValueNaN with 10:", isValueNaN(10));

// simple function that checks if number is even
function isEven(number) {
  if (number % 2 === 0) {
    return true;
  } else {
    return false;
  }
}
console.log("isEven 4:", isEven(4));
console.log("isEven 7:", isEven(7));

// simple function that joins two strings with space
function joinWithSpace(str1, str2) {
  return str1 + " " + str2;
}
console.log("joinWithSpace:", joinWithSpace("yasmeen", "khaled"));

// simple function that makes string uppercase
function toUpperCaseString(str) {
  return str.toUpperCase();
}
console.log("toUpperCaseString:", toUpperCaseString("yasmeen khaled"));

// simple function that gets character at index
function getCharAtIndex(str, index) {
  return str[index];
}
console.log("getCharAtIndex (yasmeen, 2):", getCharAtIndex("yasmeen", 2));

// simple function that greets a person
function greet(name) {
  return "Hello, " + name;
}
let fullName = "yasmeen khaled";
console.log("greet:", greet(fullName));

// simple function that checks if value is null or undefined
function isNullOrUndefined(value) {
  return value === null || value === undefined;
}
console.log("isNullOrUndefined null:", isNullOrUndefined(null));
console.log("isNullOrUndefined 'yasmeen':", isNullOrUndefined("yasmeen"));

// simple function that gets random number between min and max
function getRandomBetween(min, max) {
  return Math.random() * (max - min) + min;
}
console.log("getRandomBetween 1-10:", getRandomBetween(1, 10));

// simple function that checks sign of number
function checkNumberSign(number) {
  if (number > 0) {
    return "Positive";
  } else if (number < 0) {
    return "Negative";
  } else {
    return "Zero";
  }
}
console.log("checkNumberSign 5:", checkNumberSign(5));
console.log("checkNumberSign -3:", checkNumberSign(-3));
console.log("checkNumberSign 0:", checkNumberSign(0));

// simple function that safely evaluates math expression
function safeEvaluate(expression) {
  try {
    let result = eval(expression);
    return result;
  } catch (error) {
    return "Error in expression";
  }
}
console.log("safeEvaluate '1 + 2 * 3':", safeEvaluate("1 + 2 * 3"));
console.log("safeEvaluate '2 + yasmeen':", safeEvaluate("2 + yasmeen"));
