// TASK 1

var num = parseFloat(prompt("Enter a positive number :"))

document.write("Number :" + num + "<br>")
document.write("Round off value :" + Math.round(num) + "<br>")
document.write("Floor value :" + Math.floor(num) + "<br>" + "<br>")

// TASK 2

var num = parseFloat(prompt("Enter a negative number :"))

document.write("Number :" + num + "<br>")
document.write("Round off value :" + Math.round(num) + "<br>")
document.write("Floor value :" + Math.floor(num) + "<br>" + "<br>")

// TASK 3

var num = parseFloat(prompt("Enter a number :"))

document.write("Number :" + num + "<br>")
document.write("Floor value :" + Math.abs(num) + "<br>"  + "<br>")

// TASK 4

var x = Math.random()
var y = (x*6) +1
var z = Math.floor(y)

console.log("Dice value :" + z)

// TASK 5

var x = Math.random()
var y = (x*2) +1
var z = Math.floor(y)

console.log("Coin value :" + z)

// TASK 6

var x = Math.random()
var y = (x*100) +1
var z = Math.floor(y)

console.log("Random Number :" + z)

// TASK 7

var weight = parseFloat(prompt("Enter your weight :"))

document.write("Your weight is :" + weight + "<br>")

// TASK 8

var s = Math.random() 
var t = (s*10) +1
var u = Math.floor(t)
var g = parseInt(prompt("Guess a number between 1 and 10:"))

if(g === u){
    alert("Congratulations! You guessed the secret number")
}
else{
    document.write("Sorry! The secret number was " + u + "<br>" + "<br>")
}

// TASK 9

var date = new Date()
console.log(date)

// TASK 10

var months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]
var current = new Date().getMonth()
alert(months[current])

// TASK 11

var days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]
var today = new Date(). getDay()
alert(days[today])

// TASK 12

var today = new Date().getDay()
if(today === 0 || today === 6){
  alert("It's Fun Day")
}

// TASK 13

var today = new Date().getDate()
if(today < 16){
  alert("First fifteen days of the month")
}
else{
  alert("Last days of the month")
}

// TASK 14

var hour = new Date().getHours()
if(hour < 12){
    alert("It's AM")
}
else{
    alert("It's PM")
}

// TASK 15

var laterDate = new Date(2020, 11, 31)
console.log(laterDate)

// TASK 16

var ramadan = new Date(2015, 5, 18)
var days = Math.floor((new Date() - ramadan) / (1000 * 60 * 60 * 24))
alert(days + " " + " days have passed since 1st Ramadan")

// TASK 17

var start = new Date(2015, 0, 1)
var reference = new Date(2015, 11, 5)
var d = reference - start
var seconds = Math.floor(d / 1000)
document.write("Seconds elapsed: " + " " + seconds + "<br>" + "<br>")

// TASK 18

var date = new Date()
var hours = date.getHours()
date.setHours(hours + 1)
document.write("Date & Time After 1 Hour: " + date + "<br>" + "<br>")

// TASK 19

var date = new Date()
date.setFullYear(date.getFullYear() - 100)
alert("Date 100 years back:" + " " + date)

// TASK 20

var age = prompt("Please enter your age :")
age = Number(age)
var year = new Date().getFullYear()
var birth = year - age
document.write("Your birth year is: " + birth + "<br>" + "<br>")








