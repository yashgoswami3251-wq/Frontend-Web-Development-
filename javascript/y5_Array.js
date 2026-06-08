// in js array collection of multiple data types 

let arr = [1,2,3,4,5,]
arr[0] = 5666

console.log(arr,typeof arr) // type of array is object 
console.log(arr.length)
console.log(arr[0])

console.log("To string: "+arr.toString())
console.log("Join: "+ arr.join(" and "))
console.log("Pop: "+arr.pop())
/*

b = [5,2,3,4]
console.log(b)
console.log(b.pop())
console.log(b.shift())      // automatically take first element --> 5
console.log(b.unshift(20)) // add element first index like --> 20,5,2,3,4
console.log(b.push(10))    // push like 20,5,2,3,4,10 add index at a last 

*/

// pop() remove last index ele antonym shift() remove firsrt index ele || push() add last index antonym unshift() add first index

// a1 = [2,1,23]
// b1 = [4,5,6]
// c1 = [6,7,8]

// a1.concat(b1,c1)
// console.log(a1)

let numbers = [1,2,3,4,5,6,7]
numbers.splice(1,3)          // remove 1,_,_,_,5,6,7 
console.log(numbers)