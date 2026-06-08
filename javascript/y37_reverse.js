let str = "yash"
function reverse(str){
    let str1 = ""
    for(let i=str.length-1; i>=0; i--){
        str1+=str[i]
    }
        console.log(str)
        let str2 = str + "  " + str1
        console.log(str2)
}
reverse(str)

// let str = "Harry"
// function revstr(str){
//     let str1 = ""
//     for (let i = str.length -1 ; i >=0; i--) {
//         str1+= str[i]
//     }
//     console.log(str1)
//     let str2 = str+" => " + str1
//     console.log(str2)
// }
// revstr(str)