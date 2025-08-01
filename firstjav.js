// console.log("Hello World!")
// let number = 2;
// let number2 = "2";
// let number3 = 4;
// let number4 = 1;

// console.log(number);
// console.log(number2);
// console.log("I will see this in my console");

// console.log(3+7);
// console.log(7-3);
// console.log(3*5);
// console.log(6/2);

// console.log(number3);
// console.log(number + number3);
// console.log(number + number2);
// console.log(number + number3 - number4);

// let answer = number + number3 - number4;
// console.log(answer);

// let first = "Manager" 
// let first1 = "Abdul"
// let fullname = first + " "+ first1;

// console.log(fullname);
// console.log(true)
// console.log(false)
// console.log(null)

// console.log(undefined)
// let unknown = "2";
// console.log(typeof unknown)



// console.log(7%2)

// //Arrays
// const myArray =["item1", 3, true, null, undefined,[]]
// console.log(myArray)
// console.log(myArray[0])
// console.log(myArray[5])
// console.log(myArray.length)
// console.log(["item1", 4])

// const newArray = ["item 1 ", "item 2", "item 3", ]
// //ES5 syntax
// console.log(newArray[0] + " " + newArray[1])
// //ES6 syntax
// console.log(`${newArray[0]} ${newArray[1]}`)

// let firstName = "Manager"; 
// let lastName = "Abdul";
// //es5
// let fullName = "My name is " + " "+ firstName + " " + lastName;
// console.log(fullName);
// // es6
// let myFullName = `My name is ${firstName} ${lastName}`
// console.log(myFullName)


// let about = "My name is ABDUL RASAk";
// let age = " 1 years of age" ;
// let school = "BuggyBillions";
// let nation = " my nationality is nigeria"
// let state = " from oyo stae "
// let city = " indigene of ogbomosho"
// //es5
// let Answer = about + " " + " " + age + " " + school + " " + nation + " " + state + " " + city;
// console.log(Answer)

// //es6
// let AnsWer = `aboutme ${about} ${age} ${school} ${nation} ${state} ${city}`
// console.log(AnsWer)

// //Arrays
// const meArray = ["about", "age", "school", "nation", "state", "city",]
// console.log(meArray) 

// const myArray2 = ["Manager", "dev", "LAUTECH"]

// //ES5
// let es5Sentence = 


// let cars = ["lexus", "camaro", "lambo", "golf","prado","benz","peugeout","honda","leg"]
// console.log("initial cars array", cars)
// console.log(cars.length)

// //pop, push, shift, unshift, slice, splice, split

// console.log(cars.pop())
// console.log( "cars array after popping", cars)

// console.log(cars.push("ferrari"))
// console.log( "cars array after pushing", cars)

// console.log(cars.shift())
// console.log( "cars array after shifting", cars)

// console.log(cars.unshift("Buggati"));
// console.log( "cars array after unshifting", cars);

// console.log(cars.slice(1,2))
// let newCarsArray = cars.slice(1,3);
// console.log( "newCarsArray", newCarsArray)

// let hanAndFerArr = [];
// hanAndFerArr.push(cars[1])
// hanAndFerArr.push(cars[8])
// console.log("hanAndFerArr", hanAndFerArr)

// console.log(cars.splice(1,3))

// console.log(cars[1])
// console.log(cars[1].split(""))

// let someThing = "What are we doing Today?"
// console.log(someThing.split(""))

// var ourFirstObject = {
//     name: "Manager", 
//     course: "Computer Science",
//     school: "LAUTECH",
// };

// console.log(ourFirstObject);
// console.log(ourFirstObject.name);
// console.log(ourFirstObject.course);
// console.log(ourFirstObject.school);

// var ourSecondObject = {
//     name: "Manager",
//     religion: "Muslim",
//     course: "computer science",
//     school: "LAUTECH",
//     city: "Ogbomoso",
//     age: "1 year of age",
//     food: "Bean porridge",
//     complexion: "dark",
//     hobbyexploration: ["Academics", "watching football", "vacation", "learning",],
// } 
// const myArray = ["Academics", "watching football", "vacation", "learning",]

// console.log(ourSecondObject)
// console.log(ourSecondObject.name)
// console.log(ourSecondObject.religion)
// console.log(ourSecondObject.course)
// console.log(ourSecondObject.school)
// console.log(ourSecondObject.city)
// console.log(ourSecondObject.age)
// console.log(ourSecondObject.food)
// console.log(ourSecondObject.complexion)
// console.log(ourSecondObject.hobbyexploration)
// //es6
// console.log(`${myArray[0]} ${myArray[1]}`)
// console.log(`${myArray[2]} ${myArray[3]}`)
// //es5
// console.log(myArray)
// console.log(myArray[0])
// console.log(myArray[1])
// console.log(myArray[2])
// console.log(myArray[3])

// let weeks = ["Monday", "Tuesdays", "Weednessday","Thursday","Friday", "saturday", "sunday",]
// console.log(weeks)

// console.log(weeks.unshift("Weekend"))
// console.log("weeks array after unshifting", weeks)

// let replaceHobby = ourSecondObject.hobbyexploration.splice(1, 1, "fighting")
// console.log(replaceHobby);
// console.log(ourSecondObject.hobby);


// // pop > remove from back
// // push > add from back
// //shift > remove from front
// //unshift > add from front
// // slice >  is two params a is start index and b is end index
// //spilce > is two params also where a is the starting index and B is the number of item to remove
// // split is used to break down a string


// // FUNCTIONS

// //Normal, arrow-head, imef immediately-evolked-function

// function logToMyConsole() {
//    return console.log("saying Hi from your function")
// };
// logToMyConsole()


// function addTwoNumbers(a,b){
//   console.log(a+b)
// };
// // addTwoNumbers(2,2)
// // addTwoNumbers(30,11)
// // addTwoNumbers(20,10);

// function subTwoNumbers(a,b){
//     console.log(a-b)
// };
// // subTwoNumbers(2,2)
// // subTwoNumbers(30,11)
// // subTwoNumbers(20,10)

// function MultTwoNumbers(a,b){
//     console.log(a*b)
// };
// MultTwoNumbers(2,2)
// MultTwoNumbers(30,11)
// MultTwoNumbers(20,10)

// function diviTwoNumbers(a,b){
//   console.log(a/b)
// };
// diviTwoNumbers(2,2)
// diviTwoNumbers(30,11)
// diviTwoNumbers(20,10)

// alert("Hello!!!")
// var userInput = prompt("input something!")
// console.log("User entered:", userInput)

// const ourNames = ["Harunzy", "Alade", "Abdul","Favour",];

// console.log(Math.random())
// console.log(Math.random() * ourNames.length)
// console.log(Math.floor(Math.random() * ourNames.length))
// console.log(randoomIndex)
// console.log("random name:", ourNames[randoomIndex])

// function GenerateRandomIndex(range){
//   console.log = Math.floor(Math.random() * range)
//   console.log(randoomIndex)
// };

// GenerateRandomIndex(8)
// GenerateRandomIndex(40)
// GenerateRandomIndex(10000)

//Named
// function addTwoNumbers(a,b){
//   console.log("from named function", a+b);
// }
// addTwoNumbers(3,1)

// //Arrow
// const addTwoNumbers2 = (a,b) =>{
//   console.log("from arrow function ", a+b);
// }
// addTwoNumbers2(2,5)

// //anonymous 

// const addTwoNumbers3 = function(a,b) {
//   console.log("from anonymous function", a+b);
// }
// addTwoNumbers3(20,35)

// //Iife ime
// (function(a,b){
//   console.log("from Iife function", a+b);
// }(3,5)
// );
// console.log("from Iife function", result)

// const result = ( function (a,b) {
//   return a + b
// }(3,5)
// );

// CONTROLLED STRUCTURE
// used in decision making

//conditional statements  have if/else
//switch cases
//tenarey statements

//IF stetements

// let x = 7;
// if (x == 7) {
//   console.log("Yes")
// } else {
//   console.log("No")
// }

// if (x != 5) {
//   console.log("Yes")
// } else{
//   console.log("No")
// }

// let y = "7";

// if (y !== 7) {
//   console.log("Yes")
// } else{
//   console.log("No")
// }

// let z = 20;
// if (z > 10) {
//   console.log("Yes")
// } else {
//   console.log("No")
// }

// if (z < 10) {
//   console.log("Yes")
// } else {
//   console.log("No")
// }

// if ( z > 10) {
//   console.log("z is greater than 10")
// } else if (z < 10) {
//   console.log("z is less than 10")
// } else {
//   console.log("can't determine z")
// }

// if (z >= 20) {
//   console.log("z is greater than or equal to 20")
// } else if (z <= 20) {
//   console.log("z is not greater than or equal to 20")
// }else {
//   console.log("Z is not greater than or equal to 20")
// }

// // CAO comprehensive assignment operators

// let f = 3;
// console.log("f after adding", f)
// let newf = f + 3


// f += 3
// console.log("f after adding ", f )
// f -= 2
// console.log(" f after sub", f)
// f /= 2
// console.log(" f after divi", f)
// f *= 2
// console.log(" f after Mult", f)

// f--;
// console.log("f after sub with --", f)
// f++;
// console.log("f after adding with ++", f)


//Assignment

// function checkEvenOdd(number) {
//   if (number % 2 === 0) {
//     return "Even";
//   } else {
//     return "Odd";
//   }
// }

// console.log(checkEvenOdd(-4)); 
// console.log(checkEvenOdd(-7)); 
// console.log(checkEvenOdd(0));   

// function play() {
//   let userChoice = prompt ("Pick a choice")

//   let gameOptions = ["Rock", "Papper", "Scissors"];
//   let randoomIndex = Math.floor(Math.random() * gameOptions.lengths)
  
//   let computerChoice = gameOptions[randoomIndex];

//   console.log("user picked: ", userChoice, "computer picked:", computerChoice)
// };
// play();


// July 14
//switch

// let day = 4;
// switch (day){
//   case 1:
//     console.log("Monday");
//     break;
//     case 2:
//       console.log("Tuesday")
//       break;
//       case 3:
//         console.log("Wednessday")
//          break;
//       case 4:
//         console.log("Thursday")
//          break;
//       case 5:
//         console.log("Friday")
// }

// Switch with numbers

// let operators = "+"
// let num1 = 10;
// let num2 = 5;
// switch (operators) {
//   case  "+":
//   console.log(num1+num2);
//   // break;
//    case  "-":
//   console.log(num1-num2);
//   // break
//    case  "*":
//   console.log(num1*num2);
//   // break
//    case  "/":
//   console.log(num1/num2);
//   // break;
//   default:
//    console.log("Invalid Operators"); 
// }

// let month = prompt();
// month.toLocaleLowerCase;
// let season;

// switch (month) {
//   case "December":
//   case "January":
//   case "Febuary":
//     season = "winter";
//     break;
//   case "march":
//   case "april":
//   case "may":
//     season = "spring";
//     break;
//   case "june":
//   case "july":
//   case "august":
//     season = "summer";
//     break;
//   case "september":
//   case "october":
//   case "November":
//     season = "autumm";
//     break;
//   default:
//     season = " Dev ";

// }
// console.log("season:" + season);



// let operators = prompt("A number between 0 and 100");
// operators = Number(operators)

// switch(true) {
//   case operators >= 100 && operators <=70:
//     console.log("Gbayii");
//     break;
//     case operators >= 70 && operators < 60 :
//       break;
//       console.log("Sharp");
//       break;
//       case operators >= 60 &&  operators < 50:
//         console.log("Ogo");
//         break;
//         case operators >= 50 && operators < 40:
//           console.log("Jackii");
//           break;
//           case operators >= 40 && operators < 0:
//             console.log("olodo");
//                break; 
//             default:
//               console.log("Invalid Operator");
//               break;
// }

// 15 july

// LOOP
// types of loop 

// for(let i =1; i <= 15; i++) {
//   if(i % 2 == 1) continue;
//   console.log(i)
//   console.log(i);
// }

// const devs = ["Manager", "Abdul maleek", "dev imole", "dev john","harunzy", "akmal", "dave","steve"];
// const target = "akmal";

// for(let i = 0; i < devs.length; i++) {
//   if (devs[i] === target) {
//     console.log(`${target} is number ${i}`);
//   break;
// }
//   }

  // MAP FUNCTION
  // map functions that gives the square num ber of

  // const number = [ 1, 2, 3, 4, 5];
  // const square = number.map(num => num * num);
  // console.log("original: ", number)
  // console.log("square: ", square, );

  // const score = [
  //   {name: "dev", score: 72},
  //   {name: "dev1", score: 72},
  //   {name: "dev2", score: 72},
  //   {name: "dev3", score: 72},
  // ];

  // let x = 10;
  
  // if (x == 9 && typeof x == "string") {
  //   console.log("Both condition are true")
  // } else{
  //   console.log("one or more of the condition is false")
  // }

  // let y = 20;

  // if ( y == 10 && typeof  y == "string") {
  //   console.log("true")
  // } else {
  //   console.log("false")
  // }

  
  
  // if (x == 9 || typeof x == "string") {
  //   console.log("Both condition are true")
  // } else{
  //   console.log("one or more of the condition is false")
  // }

  // function grantAccess () {
  //   const userAge = prompt ("Enter your age to get access !");
  // if ( userAge < 18) {
  //   alert("You are too young! go home")
  // } else if (userAge > 50) {
  //   alert("you are too! don't break your bones");
  // } else if (userAge >= 18 && userAge <= 50) {
  //   alert ("Welcome to our club house");
  // } else if (userAge <= 18 || userAge >= 100);
    
  // };

  // grantAccess();

  // function canWatchMovie (age, isParent) {
  //   if (age >= 18 || age >= 13 && isParent) {
  //     console.log("WELCOME")
  //   } else {
  //     console.error("unauthorized")
  //   }
  // }

  // canWatchMovie(13, true)
  // canWatchMovie(13, false)

  // function examTaken (didExam, score, medicalLeave, ) {
  //  if(didExam && score >= 75  || !didExam && medicalLeave  ) {
  //   console.log("can write exam")
  //  } else {
  //   console.log("can't write the exam")
  //  }
  // };
  // examTaken(true, 75, true)
  // examTaken(true, 50, true)
  // examTaken(false, 0, true)

  // let aCondition = false;
  // console.log(!aCondition)

  // function canAccessDungeon (playerLevel, hasBeatenKeeper, hasMagicKey, hasGuildPass, withcoin500upwards,) {
  //   if(playerLevel >=20 && hasBeatenKeeper || hasMagicKey ||hasGuildPass && withcoin500upwards )  {
  //     console.log("You can Access Dungeon")
  //   } else {
  //     console.log("You can't Access Dungeon")
  //   }
  // };
  // canAccessDungeon (20, true,true,false, 0)
  // canAccessDungeon (25, false,true,false, 0)
  // canAccessDungeon (18, true,true,false, 600)
  // canAccessDungeon (30, false,false,true, 400)

  // let z = 10;
  
  // z == 20 ? console.log("z is 20") : console.log("False")

  // z == 20 ? console.log("z is 20") : z == 1 ? console.log("z is 10") : console.log("z is not 10 or 20");
  // z >= 20 ? console.log("True") : console.log("False")
  // // ? if
  // // : else

  

// loop in function

// const dev = {
//   name: "Manager",
//   age: 10,
//   country: "Nigeria",
// };
// for (let key in dev) {
//   console.log(key+": "+ dev[key]);
// }

//loop statement that fetch even number or odd numbers

// switch cases 

// let today = "Tuesday"

// switch (today) {
//   case "Monday":
//     console.log("Today is Monday")
//   break;

//   case "Tuesday":
//     console.log("Today is Tuesday")
//   break;
//   case "Wednessday":
//     console.log("Today is Wednessday")
//   break;

//   default:
//     console.log("can't determine what today is!!")
//     break;
// }

// switch (today) {
//   case "Monday":
//     console.log("start of the week")
//   break;

//   case "Tuesday":
//     console.log("Today is Tuesday")
//   // break;
//   case "Wednessday":
//     console.log("Today is Wednessday")
//   // break;
//   case "Thursday":
//     console.log("just normal weeks day")
//     case "Friday":
//     console.log("Almost weekend Yah!");
//     break;
//     case "Saturday":
//       case "Sunday":
//         console.log("It's weekend finally")

//   default:
//     console.log(" what day of the week  is it !!")
//     break;
// }

// for (let i = 10; i > 0; i--) {
//   console.log(i)
// }

// let x = 1;
// while (x <= 5) {
//   console.log("i saw this x", x);
//   x++;
//   console.log("i increased the x to this: ", x)
// };

// let userInput = prompt("Write a message here")
// while (userInput) {
//  userInput= prompt ("write a message here")
// }
// for (let i = 1; i > 50; i++) {
//   if (1%2 == 0) {
//     console.log(i)
//   }
// }

// do while, runs atleasts once


// let d = 6;
// do{
//   console.log("original d", d);
//   d++;
//   console.log("after increasing d", d);
// } while (d <= 5);

// let password;
// do{
//   password = prompt("Enter a password hint: 12345")
// } while (password !== 12345);


// const what = 5
// what = 10;

// let what2 = 6;
// what2 = 30;

// var what3;
// what3 = 20

// console.log(what)


// for (let index = 0; index < array.length; index++) {
//   const element = array[index];
  
// }

// var ourFirstObject = {
//   name: "Manager",
//   course: "computer science",
//   school: "LAUTECH",
//   hubby: ["reading", "eating"]

// }

// for (const key  in ourFirstObject) {
//   console.log(key +  "is ", ourFirstObject[key])
// } 

// let cars = ["lexus", "honda", "camery", "benz", "prado", "golf",]
//  for (const car of cars) {
//   console.log(car)
//  }

 let today = new Date();
console.log(today);

// loops 
// interators
// for -> definitely number of times to occur,
//  while -> action to occur while a condition is true 
// do---while -> to make an action happen atleats once regardless of the condition
// for ...in->  loop an array
//  for ...of loop of an objects

let condition = null

// let name = 'uthman'

// console.log('uthmn' == name);

console.log(condition);


false, null, undefined => same

if (!condition) {
  console.log('here');
}else if(condition) {
  console.log('null here');
} else if (condition == undefined){
  console.log('undefined');
} else{
  console.log('finally');
  
}

if (condition) {
  
}
// let score = 700

// if (score <= 39){
//   console.log("fail");
// } else if(score <= 49) {
//   console.log("pass");
// } else if (score <= 59) {
//   console.log("fair");
// } else if(score <= 69) {
//   console.log("Very Good");
// } else if (score <= 79) {
//   console.log("Excellent");
// } else if (score <= 89) {
//   console.log("Distingh")
// } else {
//   console.log("Welldone")
// }

let mkarket = "Get in"

if (mkarket ===  "Noodles") {
  console.log("buy egg"); 
} else if (mkarket === "pepper") {
  console.log("buy oil");
} else if (mkarket === "Get in") {
  console.log("cook");
} else {
  console.log("come back home");
  
}

let market = "milk";

if (market === "egg") {
  console.log("Buy egg");
} else if (market === "rice") {
  console.log("Buy rice");
} else if (market === "meat") {
  console.log("Buy meat");
} else if (market === "fish") {
  console.log("Buy fish");
} else if (market === "bread") {
  console.log("Buy bread");
} else if (market === "oil") {
  console.log("Buy oil");
} else if (market === "beans") {
  console.log("Buy beans");
} else if (market === "milk") {
  console.log("Buy milk");
} else if (market === "yam") {
  console.log("Buy yam");
} else if (market === "salt") {
  console.log("Buy salt");
} else {
  console.log("Item not available");
}


let score = [] 

if ( score <= 39) {
  console.log("You're too low to proceed");
} else if (score <= 49) {
  console.log("More Trial");
} else if (score <= 59) {
  console.log("You can proceed");
} else if (score <= 69) {
  console.log("Very Good");
} else if(score <= 79) {
  console.log("yop");
} else if (score <=89) {
  console.log("gat you");
  
} else {
  console.log("You're too high catch up later");
  
}

// DOM 



  

