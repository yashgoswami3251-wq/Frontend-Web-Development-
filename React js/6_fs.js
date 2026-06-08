const { error } = require("console")
let fs = require("fs")

console.log("Starting")
// fs.writeFileSync("yash.txt","yash is good boy")

fs.writeFile("yash2.txt","Yash is a good boy",()=>{
    console.log("done")
    fs.readFile("yash2.txt" , (error, data)=>{
        console.log(error, data.toString())
    })
})

fs.appendFile("yash2.txt", "     Yash is also good boy", (e, d)=>{
    console.log(d)
})
console.log("Ending")