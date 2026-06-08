// block of code 

function yash(name){
    console.log("Hey " + name + " i am good")
}
yash("kishan")
yash("viru")


function sum(a, b){
    console.log(a+b)
}
sum(5,3)

function mul(b, c , d = 4){
    // console.log(b*c)
    return b*c*d
}
result = mul(5,6)
console.log("The multiplication number is "+result)


const func1 = (x)=>{
    console.log("I am arrow function "+x)
}
func1(89)

// function nice(name){
//     console.log("hey " + name + " i am good")
// }

// nice("yash");
// nice("Jay");

// const yash = (x)=>{
//     console.log("i am arrow function :", x);
// }
// yash(78)
// yash(77)