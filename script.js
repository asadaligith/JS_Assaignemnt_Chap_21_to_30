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
// 1. Write a code to generate and print a random number between 0 and 1

let randomNum = Math.random();
console.log("Random number between 0 and 1:", randomNum);

// 2. Write a code to generate and print a random whole number between 1 and 10.

let randomWholeNum = Math.random();
randomWholeNum = Math.floor(randomWholeNum * 10) + 1;
console.log("Random whole number between 1 and 10:", randomWholeNum);

// 3. Converting Strings to Integers and Decimals

let strNum = "42";
let intNum = parseInt(strNum);
console.log("Converted integer:", intNum);

let floatNum = parseFloat("3.14");
console.log("Converted float:", floatNum);

// ***********************  End *********************** //

// **********************  Start *********************** //
// Converting Strings to Numbers and Numbers to Strings

// 1. let num = 250; Write a code to convert num to a string and print it

let num4 = 250;
let strFromNum = num4.toString();
console.log("Converted string:", strFromNum);

// 2. let strNum = "45.67"; Write a code to convert strNum to a number using Number() and print it.

let strNum2 = "45.67";
let numFromStr = Number(strNum2);
console.log("Converted number using Number():", numFromStr);

// 3. let num = 5.6789; Write a code to round num to 2 decimal places and print it.

let num5 = 5.6789;
let roundedNum = num5.toFixed(2);
console.log("Rounded number to 2 decimal places:", roundedNum);

// 4. let num = 3.1415926535; Write a code to limit num to 4 decimal places and print it.

let num6 = 3.1415926535;
let limitedDecimalNum = num6.toFixed(4);
console.log("Number limited to 4 decimal places:", limitedDecimalNum);

// ***********************  End *********************** //

// *********************** Complete *********************** //



