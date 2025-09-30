// 1st question
// var date = new Date();
// document.write (date);
// 1st question

// 2nd question
// var month = new Date().getMonth();
// var arr = ["January","February","March","April","May","June","July","August","September","October","November","December"];
// alert("Current month : "+arr[month]);
// 2nd question

// 3rd question
// var day = new Date().getDay();
// var arr = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
// alert("Today is "+ arr[day]);
// 3rd question

// 4th question
// var day = new Date().getDay();
// var arr = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
// var fun = arr[day];
// if(fun=="Sun" || fun=="Sat"){
//     alert("It's Fun Day");
// }
// else{
//     alert("Today is "+ arr[day]);
// }
// 4th question

// 5th question
// var date = new Date().getDate();
// if(date<16){
//     alert("First fifteen days of the month");
// }
// else{
//     alert("Last days of the month");
// }
// 5th question

// 6th question
// var date = new Date();
// alert  ("Current Date : "+date+"\n" +"Elapsed milliseconds since January 1, 1970: "+ new Date().getTime() + "\n" + "Elapsed minutes since January 1, 1970: " + (new Date().getTime()/(1000*60)));
// 6th question

// 7th question
// var hours = new Date().getHours();
// if(hours<12){
//     alert("It's am");
// }
// else{
//     alert("It's pm");
// }
// 7th question

// 8th question
// var laterDate = new Date(2020,12,0);
// alert(laterDate);
// 8th question

// 9th question
// var ramadanStart = new Date("June 18, 2015");
// var today = new Date();
// var diff = today.getTime() - ramadanStart.getTime();
// var daysPassed = Math.floor(diff / (1000 * 60 * 60 * 24));
// alert("Days passed since 1st Ramadan: " + daysPassed);
// 9th question

// 10th question
// var referenceDate = new Date("Dec 05, 2015 22:50:16");
// var start2015 = new Date("Jan 1, 2015 00:00:00");
// var diff = referenceDate.getTime() - start2015.getTime();
// var secondsElapsed = Math.floor(diff / 1000);
// document.write("On reference date: " + referenceDate + "<br>");
// document.write("Seconds elapsed since beginning of 2015: " + secondsElapsed);
// 10th question

// 11th question
// var today = new Date();
// var hundredYearsBack = new Date(today - (100 * 365 * 24 * 60 * 60 * 1000));
// alert("Date 100 years back: " + hundredYearsBack);
// 11th question

// 12th question
// var age = prompt("Please enter your age:");
// var today = new Date();
// var currentYear = Math.floor(today.getTime() / (1000 * 60 * 60 * 24 * 365)) + 1970;
// var birthYear = currentYear - age;
// document.write("Your age is: " + age + "<br>");
// document.write("Your birth year is: " + birthYear);
// 12th question

// 13th question
var customerName = "ABC Customer";
var currentDate = new Date();
var monthNames = ["January", "February", "March", "April", "May", "June", 
                  "July", "August", "September", "October", "November", "December"];
var currentMonth = monthNames[currentDate.getMonth()];
var numberOfUnits = 410;
var chargesPerUnit = 16;
var latePaymentSurcharge = 350;
var netAmountPayable = numberOfUnits * chargesPerUnit;
var grossAmountPayable = netAmountPayable + latePaymentSurcharge;
netAmountPayable = netAmountPayable.toFixed(2);
grossAmountPayable = grossAmountPayable.toFixed(2);
document.write("<h1>K-Electric Bill</h1>");
document.write("Customer Name: <b>" + customerName + "</b><br>");
document.write("Month: <b>" + currentMonth + "</b><br>");
document.write("Number of Units: <b>" + numberOfUnits + "</b><br>");
document.write("Charges per Unit: <b>" + chargesPerUnit + "</b><br><br>");
document.write("Net Amount Payable (within Due Date): <b>" + netAmountPayable + "</b><br>");
document.write("Late Payment Surcharge: <b>" + latePaymentSurcharge.toFixed(2) + "</b><br>");
document.write("Gross Amount Payable (after Due Date): <b>" + grossAmountPayable + "</b>");
// 13th question