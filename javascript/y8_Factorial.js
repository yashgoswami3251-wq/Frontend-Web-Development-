let a=prompt("Enter the Number to find its Factorial")
let result1=1;

for (let i = 1; i <= a; i++) {
    result1 *= i;
}
console.log(result1)


let number = prompt("Enter number you print factorial :")
let result = 1;

for (let i = 1; i <= number; i++) {
    result *= i;
}

console.log("Factorial of " + number + " is: " + result);