    // Task 1

    let number = 7;

    if(number % 2 == 0 ){
        console.log("This is Even Number");
    }
    else if(number % 2 == 1){
        console.log("This is Odd Number");
    }
    else{
        console.log("please Enter Number");
    }

    // Task 2

    let num = -5;

    if(num > 0){
        console.log("positive");
    }
    else if(num < 0){
        console.log("Negative");
    }
    else{
        console.log("Zero");
    }


    // Task 3

    let age = 20;

    if(age >= 18){
        console.log("eligible");
    }
    else if (age < 18){
        confirm.log("Not Eligible");
    }


    // Task 4

    let a = 15;
    let b = 30;

    if(a > b){
        console.log("A is Greaterthan");
    }

    else if(a < b){
        console.log("B is Greaterthan");
    }

    else if(a == b){
        console.log("equal");
    }


    // Task 5

    let n = 15;

    if(n % 3 == 0 && n % 5 == 0 ){
        console.log(" divisible by both");
    }
    else{
        console.log("Not divisible by  both");
    }

    // Task 6

    let password = "admin123";

    if(password == "admin123"){
        console.log("Access granted");
    }
    else{
        console.log("Access denied");
    }


    // Task 7

    let value = 25;

    if(value >= 10 && value <= 50 ){
        console.log("In range");
    }
    else{
        console.log("Out of range");
    }


    // Task 8


    let year = 2024;

    if(year % 400 == 0 ){
        console.log("Leap Year");
    }

    else if(year % 100 == 0){
        console.log("Not leap Year");
    }

    else if (year % 4 == 0){
        console.log("Leap Year");
    }

    else{
        console.log("Not Leap Year");
    }


    // Task 9

    let temp = 35;

    if(temp < 15){
        console.log("Cold");
    }
    else if(temp >= 15 && temp <= 30 ){
        console.log("Warm");
    }

    else if(temp > 30){
        console.log("Hot");
    }


    // Task 10
let score = 85;

if(score >= 90){
    console.log("You Pass A Grade");
}
else if(score >= 80 && score <= 89){
    console.log("You Pass Your Grade B");
}
else if(score >= 70 && score <= 79){
    console.log("Your Grade C");
}
else if(score >= 60 && score <= 69){
    console.log("Your Grade D");
} 
else{
    console.log("Your Grade F");
}





        let num1 = Number(prompt("Enter No 1"));
        let num2 = Number(prompt("Enter No 2"));

        let operator = prompt("Enter oprater");

        if(operator === "+"){
            console.log(num1 + num2);
        }

        else if(operator === "-"){
            console.log(num1 - num2);
        }

        else if(operator === "*"){
            console.log(num1 * num2);
        }

        else if(operator === "/"){
            console.log(num1 / num2);
        }

        else if(operator === "%"){
            console.log(num1 % num2);
        }

        else{
            console.log("Invalid Operator")
        };


// Task 1

let n1 = 5;

n1 = 15; 

console.log(n1);
// Task 2

let n2 = 5;
n2 += 15;
console.log(n2);


// Tsak 3

let n3 = 50;

n3 -= 20;

console.log(n3);



// Tsak 4

let n4 = 100;

n4 -= 30;

console.log(n4);



// Tsak 5

let n5 = 1000;

n5 *= 2;

console.log(n5);



// Tsak 6

let n6 = 400;

n6 /= 4;

console.log(n6);



// Tsak 7

let n7 = 15;

n7 /= 4;

console.log(n7);