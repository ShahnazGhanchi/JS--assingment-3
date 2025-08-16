
// ////chapter 21---25//////

//////////////Q1///////////



// let firstName = prompt("Enter your first name ");

// let lastName = prompt("Enter your last name ");
// document.writeln(firstName + " "  + lastName);

// let mobile = prompt("Enter your favorite mobile");
// document.writeln("My favorite mobile phone is "+  " " + mobile );

///////////////////Q2////////////

// let str = "Pakistani";

// let index = str.indexOf("k");

// document.writeln("Index of 'n' is: " + index);
// document.writeln("Index of 'k' is: " + index);

// let str = "Hello world";

// let index = str. lastIndexOf("l");
// document.writeln("Last index of l is: " + index);

/////////////////Q3//////////////////

// let str = "Pakistani";
// let char = str[3];
// document.writeln("Character at 3 index is :" + " " + char);
///////////Q7/////////////

// let str = " My favorite city is Hyderabad";
// let newStr = str.replace("Hyderabad", "Islamabad");
//  document.writeln(newStr);

//   let str = "Ali and Sami are best friend .They play cricket and foot ball together."
//   let newStr = str.replaceAll("and","&");
//   document.writeln(newStr);
/////////////////Q8/////////////////////

  
//   let str = "Ali and Sami are best friend .They play cricket and foot ball together."
//   let newStr = str.replace(/and/gi,"&");
// let newStr = str.replaceALL("and","&");  also use 

//   document.writeln(newStr);


//////////////Q9//////////////////

// var str = "2345";
// var num = parseInt(str);
// console.log("Value:", num);
// console.log("Type:", typeof num);

// var str = "5647";
// console.log("Value:", str);
// console.log("Type:", typeof str);

// let userInput = prompt("Enter a word:");
// let upperCaseInput = userInput.toUpperCase();

// document.writeln("Uppercase: " + upperCaseInput);


////////////Q10////////////////

// let str = "my name is shahanaz ghanchi";
// let words = str.split(" ");

// let capitalizedWords = words.map(function(word) {
//   return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
// });

// let result = capitalizedWords.join(" ");
// document.writeln("Capitalized: " + result);


/////////////////Q11/////////////////

// var input = prompt("Enter your skill ");
// var word = input.split(" ");
// var tittleCase = word.map(function(word){
//     return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
// })
// let result = tittleCase.join(" ");
// document.writeln("tittleCase :" + result);

//////////////////Q12///////////////

// var num = 456.78;

// // Step 1: Convert number to string
// var str = num.toString();

// // Step 2: Remove the dot
// var result = str.replace(".", "");

// document.writeln("Number: " + num);
// document.writeln("result: " + result);

///////Q14///////////

// var bakeryItem = ["cake","chips","pancake","cupcake","biscuits"];
// var userInput = prompt("WelCome to ghanchis bakery ! what do want Sir/Mam");
// var lowerCaseInput = userInput.toLowerCase();

// var found = false;
// for (var i = 0; i<bakeryItem.length; i++){
//     if(bakeryItem[i].toLowerCase()===lowerCaseInput){
//     found = true;
//     break
// }
// }
// if (found) {
//   document.writeln("yes! We have this item in our bakery!");
// } else {
//   document.writeln(" Sorry, this item is not available.");
// }

///////////Q15///////////////////
// function isValidPassword(password) {
//     // Condition 1: Length should be 6 or more
//     if (password.length < 6) {
//         return false;
//     }

//     // Condition 2: Should contain only a-z, A-Z, 0-9
//     let validChars = /^[A-Za-z0-9]+$/;
//     if (!validChars.test(password)) {
//         return false;
//     }

//     // Condition 3: Should NOT start with a number
//     if (!isNaN(password[0])) {
//         return false;
//     }
// }

//     return true;


// // Prompt user to enter password
// let userPassword = prompt("Enter your password:");

// // Validate and show result
// if (isValidPassword(userPassword)) {
//     document.writeln("<h3> Password accepted!</h3>");
// } else {
//     document.writeln("<h3 style='color:red;'>❌ Enter valid password</h3>");
//     document.writeln("<p>Character code a-z, A-Z, 0-9 refer to ASCII Table at the end of the document.</p>");
// }
//////////////////////////Q16/////////////////


// var university = "University of Karachi";
// var result = university.split("");
// console.log(result);

//////////////////Q17////////////////

// var Input = prompt("Enter any country name");
// var lastChar = Input.charAt(Input.length-1);
// if (Input) {
//   var lastChar = Input[Input.length - 1];
//   alert("You entered: " + Input + "\nLast character is: " + lastChar);
// } else {
//   alert("You did not enter anything!");
// }

////////////////////Q18////////////////



// var str = " The quick brown fox jump over the lazy dog "
// var lowerStr = str.toLowerCase();
// var words = lowerStr.trim().split(" ");
// var count = 0;

// for (var i = 0; i < words.length; i++) {
//   if (words[i] === "the") {
//     count++;
//   }
// }

// console.log("The word 'the' appears " + count + " times.");



// //////////////// cahpter 26---30//////////

// /// Q1//////

// var number = +prompt("Enter any positive number");
// document.writeln("<h3> number" + number + "</h3>");
// document.writeln("Round of value :" + Math.round(number) + "<br>");
// document.writeln("ceil value :" + Math.ceil(number) + "<br>");
// document.writeln("floor value : " + Math.floor(number) + "<br>");

///////Q2///////

// var number = +prompt("Enter any negative  number");
// document.writeln("<h3> number" + number + "</h3>");
// document.writeln("Round of value :" + Math.round(number) + "<br>");
// document.writeln("ceil value :" + Math.ceil(number) + "<br>");
// document.writeln("floor value : " + Math.floor(number) + "<br>");

/////////////Q3/////
// var number = +prompt("Enter any number");

// document.writeln("<h3>Number: " + number + "</h3>");
// document.writeln("Absolute value: " + Math.abs(number));
/////////   Q4///////

// function rollDice() {
//             // Math.random() → 0 to <1
//             // Multiply by 6 → 0 to <6
//             // Floor and add 1 → 1 to 6
//             let diceValue = Math.floor(Math.random() * 6) + 1;
//             document.getElementById("result").innerHTML = "You rolled: " + diceValue;
//         }

//////////Q5//////////////
//          function tossCoin() {
//             // 0 = Heads, 1 = Tails
//             let toss = Math.floor(Math.random() * 2); 
//             let result = toss === 0 ? "Heads" : "Tails";
//             document.getElementById("result").innerHTML = "You got: " + result;
//         }
    
// ///////Q7/////////

// var num = +prompt("Enter your weight in kilograms  (e.g., 50 or 50kg)");
// var weight = parseFloat(num);
// document.writeln("The weight of user is " + weight + "kilograms")

// ///////Q8//////////////

//   var secretNumber = Math.floor(Math.random() * 10) + 1;
//    var guess = parseInt(prompt("Guess a number between 1 and 10"));
//    if(guess===secretNumber){
//     document.writeln("🎉 Congratulations! You guessed the secret number: " + secretNumber);
//    }else{
//     document.writeln("sorry ! The secret number is :" + secretNumber);
//    }

//////31----34////////////////////////

////////Q1/////////////
//  Q2////



// var months = ["January","Feburary","March","April","May" ,"June","July","August","September","October",
//     "November","December"];
// var currentDate = new Date();
// var monthIndex = currentDate.getMonth();
// var month = months[monthIndex];
// console.log(" The current month is " + month);

///////Q3////////



//  var days = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
//     var currentDate = new Date();
//     var dayIndex = currentDate.getDay();   
//     var day = days[dayIndex];
//     var shortDay = day.substring(0, 3);
//     alert("Today is :   " +    shortDay);   

// //////q4////// 
// var days = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
//     var currentDate = new Date();
//     var dayIndex = currentDate.getDay();   
//     var day = days[dayIndex];
//     if(day ===  "Saturday" || day === "Sunday"){
//   alert("Its a fun day");

//     }else {
//         alert("Today is  : " + day);
// }

 


    