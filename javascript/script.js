
    // alert("Hello world ");

console.log("Hello world...")

var a = 5;
var b = 5;
var c = "yash"

console.log(a+b+"\n"+c)
console.log(typeof c , typeof b)

let H = 66;
{
    let H = 56;       // let is block of scope and var is globel scope 
    console.log(H)
}
console.log(H)


let g = 16;
if(g <= 10){
    console.log("G is lessthan 10")
}else{
    console.log("G is greaterthan 10")
}

for(let i = 1; i<= 10; i++){
    if(i == 6){
        continue;
    }
    console.log(i)
}

// const a1 = 6;
// a1 = a1+1 ;     // Not Allowed because a1 is constant

let x = "yash giri"
let y = 23;
let z = 3.55;
const p = true;    // boolean
let q = undefined;
let r = null;    

console.log(x,y,z,p,q,r)
console.log(typeof x,typeof y,typeof z,typeof p,typeof q,typeof r)   // type of null is object 


let o = {                     // it's called object 
    "name":"yashgiri",
    "job code":5600
}

console.log(o)
o.salary = "10000"
console.log(o)

let student = {
    "name":"yashgiri",
    "mobilenumber":9316934085,
    "marks":76     
}

console.log(student)