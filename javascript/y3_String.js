// String imutabel can't change

let a = "yash"
console.log(a[0])
console.log(a.length)

/*
. \n --> newline
. \t --> newtab
. \r --> Carrisge return 
*/

let b = "Kalpesh"
console.log("To uppercase: "+b.toUpperCase())
console.log("To lowercase: "+b.toLowerCase())
console.log("Length: "+b.length)         // length count start how much character here is 7 char 
console.log("Slice: "+b.slice(0,5))
console.log("Replace: "+b.replace("Kalpesh","yash"))
console.log("Cancat: "+b.concat(a,"giri"))
console.log("CharAT: "+b.charAt(6))     // char at count 0 to n