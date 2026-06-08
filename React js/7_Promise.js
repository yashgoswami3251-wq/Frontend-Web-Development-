import fs from "fs/promises"

let a = await fs.readFile("yash.txt")

let b = await fs.appendFile("yash.txt", "\n\n\n\n\nyash is amazing person")

console.log(a.toString())