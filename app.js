// //Chapter 01 "JS alert"

// var jsScript = "Java Script Aleret";
// alert(jsScript + "\n \n Error! Please enter the valid password.");
// alert(jsScript + "\n \n Welcome to JS Land...." + "\n Happy Coding!");
// alert(jsScript + "\n \n Welcome to JS Land....");
// alert(jsScript + "\n \n Happy Coding!");
// alert(jsScript + "\n \n Hello... I can run JS through my web browser's console");

// // Chapter 02 "Variables for Strings"

// var myName = "Zeeshan Iqbal";
// var myAge = "17 years old";
// var myData = "Certified Mobile Application Developer";

// var message = "Hello World";
// alert(message);
// alert(myName);
// alert(myAge);
// alert(myData);
// alert("PIZZA\nPIZZ\nPIZ\nPI\nP");

// Chapter 03 "Variables for Numbers"

// var userAge= prompt("Enter your age ")
// var userVisit = prompt("How many times you visited this site")
// alert("You are " + userAge + " years old");
// alert("You have visited this site " + userVisit + " times");

// var dateofBirth= prompt("Enter your Date of Birth ")
// document.write("<h1>Your Date of Birth is " + dateofBirth + "</h1>");

// var userName= prompt("Plz enter your good name")
// var productQuantity= prompt("Plz enter the product quantity")
// var productName= prompt("Plz enter the product name")

// document.write("<h1><br>" + userName + " order " + productQuantity +  " " + productName + " from ZI Stores </h1>")

// chapter 04 "VARIABLE NAMES: LEGAL & ILLEGAL"

// document.write("<h1><br><u>Rules for naming JS variables </u></h1>")
// document.write("<br> Variable name can only contain, numbers, $ and _, For example: $ my 1st variable")
// document.write("<br> Variable must begin with a letter, $ or _, For example: $name, _name, or name")
// document.write("<br> Variable names are case sensitive")
// document.write("<br> Variable names should not be JS keywords")

// chapter 05 "Math Expressions"

// // 1st task
// var a= +prompt("Plz type your 1st number")
// var b= +prompt("Plz type your 2nd number")
// var c= a+b
// document.write("Sum of " + a + " and " + b + " is " + c)

// 2nd task
// var a= +prompt("Plz type your 1st number")
// var b= +prompt("Plz type your 2nd number")
// var c= a-b
// var d= a*b
// var e= a/b
// var f= a+b


// document.write("The subtraction of " + a + " and " + b + " is " + c)
// document.write("<br> The Multiplication of " + a + " and " + b + " is " + d)
// document.write("<br>The Division of " + a + " and " + b + " is " + e)
// document.write("<br>The Sum of " + a + " and " + b + " is " + f)

// 3rd task

// var a= +prompt("Plz type the Initial value")
// var b= a+1
// var c= b+7
// var d= c-1
// var e= d/3

// document.write("<h1><u> Value after variable decleration is undefined </u></h1>")
// document.write("<br> Initial Value is "+ a)
// document.write("<br> Value after increment is "+ b)
// document.write("<br> Value after addition is "+ c)
// document.write("<br> Value after decrement is "+ d)
// document.write("<br> The reminder is "+ e)


// 4th task

alert("Cost of one movie ticket is 600 PKR")
var ticketPrice= 600
var ticketQuantity= prompt("How many tickets would you like to buy")
var totalAmount= ticketPrice*ticketQuantity

document.write("Total cost to buy " + ticketQuantity + " tickets to the movies is " + totalAmount)

