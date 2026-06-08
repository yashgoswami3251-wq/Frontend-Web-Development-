// let a = [1,9,3,4,5,6]

// for (let index = 0; index < a.length; index++) {
//     const element = a[index];
//     console.log(element)
// }



// a.forEach((value,index,arr) => {
//     console.log(value,index,arr)
// });

let obj = {
    a:1,
    b:2,
    c:3
}

for (const key in obj) {
    if (!Object.hasOwn(obj, key)) continue;
    const element = obj[key];
    console.log(key,element); 
}

let a = [12,3,4,1,2,6,8,14]

for (const value of a) {
    console.log(value)
}

// let newarr = []
// for (let index = 0; index < a.length; index++) {
//     const element = a[index];
//     newarr.push("Square of "+ element +" is :"+element**2)
// }

let newarr = a.map((e) =>{
    return e**2
}
)
console.log(newarr)

const greaterThanseven = (e) =>{    // it's print only greaterthan seven to use filter method
    if(e>7){
        return true
    }
    return false
}
console.log(a.filter(greaterThanseven))