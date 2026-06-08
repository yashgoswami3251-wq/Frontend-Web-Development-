console.log("Hello world")

let age = 18

if(age != 18)
    console.log("You can drive")
else
    console.log("You cannot drive")

let n = "3"
if(n === 3)                // === is check type or value  and == is check only value 
    console.log("true")
else
    console.log("False")


let num = 10

if(num % 3 == 0)
    console.log("Number is divisible by 3")
else
    console.log("Number is not divisible by 3")


let age1 = 3
let result = age1 > 18 ? " You can drive " : "You cannot drive"
console.log(result)

/* Loops in js*/

// for(let i = 1; i<100; i++){
//     console.log(i)
// }

// for-in loop

let obj = {
    "name":"yash",
    "city":"Bhavanagar",
    "work":"Programmer"
}

for(const key in obj){
    console.log(key)
}

// for-of loop

for(const c of "yashgiri"){
    console.log(c)
}

// while loop 

let a = 1;
while(a<=10){
    console.log(a)
    a++;
}

// Do while loop

let j = 1;
do{
    console.log(j)
    j++;
}while(j<10);