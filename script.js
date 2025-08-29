// JavaScript Assignment chap 21 - 30

// **********************  Start *********************** //

// Strings: Measuring Length and Extracting Part
//1. let str = "Hello, World!"; Write a code to measure the length of str and print it

let str = "Hello, World!";
let lengthOfStr = str.length;
console.log("Length of str:", lengthOfStr);


// 2. let str = "Hello, World!"; Write a code to extract and print the substring "World" from str

let substring = str.slice(7, 12);
console.log("Extracted substring:", substring);


// 3. let sentence = "The cat is sleeping"; Write a code to check if "cat" exists in sentence and print true or false.

let sentence = "The cat is sleeping";
let containsCat = sentence.includes("cat");
console.log("Does the sentence contain 'cat'?", containsCat);


// let sentence = "The cat is sleeping"; Write a code to find and print the starting index of "sleep" in sentence.

let indexOfSleep = sentence.indexOf("sleep");
console.log("Starting index of 'sleep':", indexOfSleep);

// ***********************  End *********************** //

// **********************  Start *********************** //

// Strings: Finding a Character at a Location

// 1. let text = "JavaScript"; Write a code to print the character at index 3 of text.
let text = "JavaScript";
let charAtIndex3 = text.charAt(3);
console.log("Character at index 3:", charAtIndex3);


// 2. let text = "Programming"; Write a code to print the last character of text.

let text2 = "Programming";
let lastChar = text2.charAt(text2.length - 1);
console.log("Last character of text2:", lastChar);

// ***********************  End *********************** //

// **********************  Start *********************** //

// Rounding Numbers

// 1. let num = 7.8; Write a code to round num to the nearest integer and print it.

let num = 7.8;
num = Math.round(num);
console.log("Rounded number:", num);

// 2. let num = 5.9; Write a code to use Math.floor() on num and print the result.

let num2 = 5.9;
num2 = Math.floor(num2);
console.log("Math.floor result:", num2);

// 3. let num = 4.2; Write a code to use Math.ceil() on num and print the result.

let num3 = 4.2;
num3 = Math.ceil(num3);
console.log("Math.ceil result:", num3);
 // ***********************  End *********************** //

// **********************  Start *********************** //

// Generating Random Numbers