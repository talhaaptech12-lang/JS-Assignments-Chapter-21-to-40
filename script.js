                        // Chapter 21 to 25

// Question No. 1

//     var firstName = prompt("Enter your first Name")
//     var lastName = prompt("Enter your LastName")

//    var fullName =  firstName + lastName 
//    console.log("wellcome " , fullName)

// Question No. 2

// var Mobile = prompt("Enter your Mobile Name")
// console.log(Mobile.length)

// Question No. 3

// var Country = "Pakistani"
// console.log(Country.indexOf("n"))

// Question No. 4
// var greet = "Hello World";
// console.log(greet.lastIndexOf("l"))

// Question No. 5

// var country = "Pakistani";
// console.log("Character at index 3:", country.charAt(3))

// Question No. 6

//     var firstName = prompt("Enter your first Name")
//     var lastName = prompt("Enter your LastName")

//    var fullName =  firstName.concat(lastName)  
//    console.log("wellcome " , fullName)

// Question No. 7

// var city = "Hyderabad";
// console.log(city.replace("Hyder", "Islam"))

// Question No. 8

// var para = "Ali and Hammad are good friends and they are playing football."

// console.log(para.replaceAll("and", "&"))

// Question No. 09

// var str = "472";
// var num = Number(str)
// console.log(typeof num)

// Question No. 10

// var userInp= prompt("Enter a word");
// console.log(userInp.toLowerCase())


// Question No. 11
// var userInput = prompt("Enter a word")
// console.log(userInput.charAt(0).toUpperCase()+ userInput.slice(1))

// Question No. 12

// var num = "23.33";
// console.log(num.replace("." , ""))
// Question No. 13
// var userInput = prompt("Enter your name without Special Char")
// var specialChar= "@.!,"
// if(userInput === specialChar){
//     console.log("enter a valid")
// }else{
//     console.log("successful")
// }

// Question No. 14

// var arry=["cake", "cookie","pie","choco"]

// var userInput=prompt("what do you want");
//     var found = false;
// for(let i = 0; i < arry.length; i++){
//     if(arry[i] === userInput.toLowerCase()){
//         console.log("yes available at index Num ", arry.indexOf(userInput), "in our bakery" )
//         found = true;
//         break;
//     }
// }
// if(found == false){
//     console.log("not available")
// }


// Question No. 15



// Question No. 16

//     var university= "University of Karachi"
// var arry = university.split()
// for(let i = 0; i < university.length; i++){
//     console.log(university[i])
// }


// Question No. 17

// var userInput= prompt("enter city name");

// console.log(userInput.charAt(userInput.length - 1))

// Chapter 26 to 30

// Question No. 1

// var userInput = +prompt("Enter a number")

// Part a
// console.log("number", userInput)

// partb
// var round = Math.round(userInput)
// console.log(round)

// part c

// var floor = Math.floor(userInput)
// console.log(floor)

// part d

// var ceil = Math.ceil(userInput)
// console.log(ceil)


// Question no. 2

// var userInput = +prompt("Enter a number")

// Part a
// console.log("number", userInput)

// partb
// var round = Math.round(userInput)
// console.log(round)

// part c

// var floor = Math.floor(userInput)
// console.log(floor)

// part d

// var ceil = Math.ceil(userInput)
// console.log(ceil)

// Question NO. 3

// var num = -49;

// var num2 = Math.abs(num)

// console.log(num2)


// Question NO. 4

// var num = Math.random()*10
// console.log("random dice value is " , Math.round(num))

// Question No. 5

// var num = Math.random()*10
// console.log(Math.round(num))


// if(Math.round(num) === 1){
//     console.log("its a tail")
// }else if(Math.round(num) === 2){
//     console.log("its a head")
// }else{
//     console.log("try again")
// }

// Question No. 6

// var num = Math.random()*100

// console.log(Math.round(num))

// Question No. 7

// var userWeight = prompt("Enter your Weight in kg");

// console.log(parseInt(userWeight))
// console.log(parseFloat(userWeight))

// Question No. 8

//  var secretNum = Math.random()*10.;
// var roundOffSecNum=  Math.round(secretNum)
//  console.log(roundOffSecNum)
// var userInput = +prompt("enter a number b/w 1 to 10")

// if(roundOffSecNum === userInput){
// console.log("cong!")
// }else{
//     console.log("Try Again!")
// }

// Chapter 31 to 40
// Question No. 1
// var currentTime= new Date()
// console.log(currentTime)

// Question No. 2

// var date = new Date();
// var month = ["jan","feb","mar","apr","may","jun","july","aug","sep","oct","nov","dec"]
// var monthName= month[date.getMonth()]
// console.log(monthName)

// Question No. 3

// var day =  new Date();
// var days = ["sunday","saturday","monday","tuesday","wednesday","thursday","Friday"];
// var currentDay = days[day.getDay()].slice(0,3)
// console.log(currentDay)

// Question No. 4
// var day =  new Date();
// var days = ["sunday","saturday","monday","tuesday","wednesday","thursday","Friday"];
// var currentDay = days[day.getDay()].slice(0,3)
// console.log(currentDay)
// if(currentDay === "sun" || currentDay === "sat"){
//     console.log("its Funday")
// }else{
//     console.log("keep working")
// }

// Question No. 5
// var date = new Date();
// var currDate = date.getDate()
// console.log(currDate)

// if(currDate <= 15){
//     console.log("First fifteen days of the month")
// }else{
//     console.log("last days of the month")
// }

// Question No.06
// var date = new Date();
// console.log(date)
// var Milisec = Date.now()
// console.log(Milisec)
// var minutes = Date.now()/ (1000*60)
// console.log(minutes)

// Question No.07

// var date = new Date()
// var hours = date.getHours()
// console.log(hours)

// if(hours <= 12){
// console.log("It's AM")
// }else{
//     console.log("It's PM")
// }

// Question No. 08

// var date = new Date()
// var lastday = new Date(date.getFullYear(), date.getMonth() + 1, 0)
// console.log(lastday.getDate())

// Question No. 09

// var ramadan=  new Date("2015-06-18").getTime()
// console.log(ramadan)
// var currentDate= new Date().getTime()
// console.log(currentDate)
// var difference =  currentDate - ramadan
// console.log(difference)
// var pastDays= Math.floor(difference / 86400000)
// console.log(pastDays)

// Question No.10
// var date = new Date("2015").getTime()
// console.log(date)
// var currentDate= new Date().getTime();
// console.log(currentDate)
// var difference = currentDate - date 
// console.log(difference)
// var seconds = difference / 1000
// console.log(seconds)

// Question No.11
// var currTime = new Date();
// console.log(currTime)
// var oneHourBefore = new Date(currTime.getTime() - 3600000)
// console.log(oneHourBefore)

// Question No. 12

// var currDate = new Date();
// console.log(currDate)
// var pastDate = new Date();
// pastDate.setFullYear(pastDate.getFullYear() - 100)
// console.log(pastDate)

// Question No. 13
// var userAge = prompt("Enter your Age");
// var currentYear = new Date().getFullYear();
// var difference = currentYear - userAge
// console.log(difference)

// Question No. 14

// var customerName= "ABC Company";
// var months = ["jan", "feb", "mar", "apr", "may", "june", "july","aug","sep","oct","nov","dec"]
// var month = months[new Date().getMonth()];
// console.log(month)
// var numberOfUnits = 420;
// var chargesPerUnit = 20;
//  var latePaymentSurcharge =  350;
//  var paymentLastDate = new Date().getDate();
// var netPaymentWithInDueDate = numberOfUnits * chargesPerUnit;
//  if(paymentLastDate <= 15){
//  console.log(month , "bill is ", netPaymentWithInDueDate, "Rupees")
//  }else{
// var grossAmountPayble = netPaymentWithInDueDate + latePaymentSurcharge
//  console.log(grossAmountPayble)
//  }

// Chapter 35 to 38

// Question No. 1

// function time(){
//     console.log(new Date())
// }
// time()

// Question No 2
// var firstName = prompt("Enter your First Name")
// var lastName = prompt("Enter your Last Name")
// function greet(){
//     console.log("Welcome ", firstName + " " + lastName)
// }
// greet()

// Question No. 3

// var firstInput= +prompt("Enter a first Number")
// var secondInput= +prompt("Enter a 2nd Number");

// function sum(){
//     console.log(firstInput + secondInput)
// }
// sum()


// Question No. 4

// function working (num1, num2 , operator){
// var result = num1 + num2;
//     return result
// }
// console.log(working(2, 2, "+"))

// Question No. 5

// function squares(number){
// var result = number * number
// return result
// }
// console.log(squares(5))


// Question no. 6

// function factorial (number){
//     var fact = 1;
//     for(let i = 1; i <= number; i++ ){
//         fact = fact *i
//     }
//     return fact;
// }
// console.log(factorial(5))

// Question No 7
// function counting(num1, num2){
    
//     for(let i = num1; i <= num2; i++){
//         console.log(i)
//     }
    
// }
// counting(1,5)


// Question No. 8


// function hypotnus(base, perpendicular){
// function squares(){
//    return (base * base) + (perpendicular * perpendicular)
// }
// var result = Math.sqrt(squares())
// return result
// }
// console.log(hypotnus(2,2))

// Question No 09

// argument as value
// function areaOfRect(hieght, width){
// console.log(hieght*width)
// }
// areaOfRect(2,3)

// argument as variable

// function areaOfRect(hieght, width){
// let area = hieght * width;
// return area
// }
// var hieght = 7;
// var width = 3;
// console.log(areaOfRect(hieght, width))

// Question No. 10

// function palindrome(word){
//     var reverse = word.split("").reverse().join("");
//     if(word === reverse){
//         console.log("its Palindrome")
//     }else{
//         console.log("its not a palindrome")
//     }
// }
// palindrome("mas")

// Question no. 11

// function capital(word){
// var cap = word.toUpperCase()
// return cap
// }

// console.log(capital("ali is"))

// Question no. 12
    // function checkWord(sentence){
    //  var   words = sentence.split(" ")
    //  var longestWord = ""
    //     for(let i = 0; i < words.length; i++){
    //         if(words[i].length > longestWord.length){
    //             longestWord = words[i]
    //         }
    //     }
    //     return longestWord;
    // }
    // console.log(checkWord("this is development"));
// Question No. 13

// function counter(sentence, specifiedLetter){
//     var count = 0;
//     for(let i = 0; i < sentence.length; i++){
//         if(sentence[i] === specifiedLetter){
//             count++
//         }
//     }
//     return count;
// }
// console.log(counter("ali is a boy with a good quality", "t"))

// Question No.14

// function calCircumference(radius){
//     var circumnference = 2*3.142*radius;
//     return circumnference
// }
// console.log(calCircumference(2))

// function calAreaOfCircle(radius){
//     var areaOfCircle = 3.142*radius*radius;
//     return areaOfCircle;
// }
// console.log(calAreaOfCircle(5))

// Chapter 38 to 42


// Question No. 1
// function power(a,b){
    
//     return a ** b
// }
// console.log(power(2,3))

// Question No.2

// function checkLeapYear(year) {
//     if (year % 400 === 0 || (year % 4 === 0 && year % 100 !== 0)) {
//         return "Leap Year";
//     } else {
//         return "Not a Leap Year";
//     }
// }

// console.log(checkLeapYear(2024));

// Question No. 4

// var totalMarks = 300;
// function main(marks1,marks2,marks3){
//     console.log( average(marks1,marks2,marks3).toFixed(2))
//      console.log(percentage(marks1,marks2,marks3).toFixed(2))
// }
// function average(marks1,marks2,marks3){
// return (marks1+marks2+marks3)/3
// }
// function percentage(marks1,marks2,marks3){
// return ((marks1+marks2+marks3)/totalMarks)*100
// }
// main(87,29,57)

// // Question No. 6
// function remove(sentence){
// if(sentence.length <= 25 ){
//     var result = "";
//     for(let i =0; i < sentence.length; i++){
//         if(sentence[i] === "a" || sentence[i] === "e" || sentence[i] === "i" || sentence[i] === "o" || sentence[i] === "u"){
//             continue;
//         }
//         result += sentence[i] 
//     }

// return result;
// }
// return ("25 char allowed only")
    
// }
// console.log(remove("hello world"))  

// Question Node. 7

// function (sentence){
// switch(sentence ){
//     case:
// }
// }

// // Question No. 8
// function kmToMeters(km) {
//     return km * 1000;
// }

// function kmToInches(km) {
//     return km * 39370.1;
// }

// function kmToFeet(km) {
//     return km * 3280.84;
// }

// function kmToCentimeters(km) {
//     return km * 100000;
// }


// console.log("Meters:", kmToMeters(10));
// console.log("Inches:", kmToInches(10));
// console.log("Feet:", kmToFeet(10));
// console.log("Centimeters:", kmToCentimeters(10));

// Question No. 9

// function overTimePay(overTimeHrs){
// //    var workingHrs = 8;
//    var overTimePayment = 0;
//     if(overTimeHrs > 0){
//        overTimePayment=  overTimeHrs * 12
//     }
//     return overTimePayment
// }
// console.log(overTimePay(2))
