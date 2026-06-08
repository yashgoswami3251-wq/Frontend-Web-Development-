let a = 6;

function factorial(a) {
    let fac = 1;

    for (let i = 1; i<=a; i++) {
        fac = fac * i
    } 
    return fac 
}

console.log(factorial(a))