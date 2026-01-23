var ch = prompt("Enter a character:");

if (!isNaN(ch)) {
    console.log("It is a Number");
}
else if (ch >= 'A' && ch <= 'Z') {
    console.log("It is an Uppercase Letter");
}
else if (ch >= 'a' && ch <= 'z') {
    console.log("It is a Lowercase Letter");
}
else {
    console.log("It is neither a number nor a letter");
}




var a = 90
var b = 90
if (a > b) {
    console.log("it is an bigger number" + a);

}
else if (b > a) {
    console.log("it is bigger number" + b);

}
else {
    console.log("both are equal");
}


var num = 0
if (num > 0) {
    console.log("number is positive")
}
else if (num < 0) {
    console.log("number is negative ")
}

else {
    console.log("number is zero")
}

// var correctpass = "munib1234"
// var password = prompt("enter your password");

// if (password === "" || password === null);
// {
//     alert("please enter your password")
// }

// elseif (password === correctpass);
// {
//     alert("your password is correct")

// }
// else{
//     alert("password is incorrect");
// }

var hour = 12
if (hour < 19) {
    console.log("good morning")
}
else {
    console.log("good evening")
}


var time = 1900;

if (time >= 0 && time < 1200) {
    console.log("Good Morning");
}
else if (time >= 1200 && time < 1700) {
    console.log("Good Afternoon");
}
else if (time >= 1100 && time < 2100) {
    console.log("Good Evening");
}
else if (time >= 2100 && time <= 2359) {
    console.log("Good Night");
}
else {
    console.log("wrong time");
}

 var eduQualifications =[ 'ssc', 'hsc', 'bcs','bs','bcom','ms','m.phill','phd']
 console.table(eduQualifications)

 var myfriends= ["muhammad" ,"munib", "hanzala", "ali" ]
 console.table(myfriends)

 var array = [""]
 console.table(array)