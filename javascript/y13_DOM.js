console.log("yash")

// let yashgiri = document.getElementsByClassName("box")
// console.log(yashgiri)

// yashgiri[2].style.backgroundColor = "yellow"   


// document.getElementById("box3").style.backgroundColor = "grey"

// document.querySelector(".box").style.backgroundColor = "yellow"

document.querySelectorAll(".box").forEach(e =>{
    e.style.backgroundColor = "brown"
})


/* 
let cont = document.getElementsByTagName("div")
undefined

cont
HTMLCollection(6) [div.container, div.box, div.box, div#box3.box, div.box, div.box, box3: div#box3.box]

cont[3].matches("#box3")
true


cont
HTMLCollection(6) [div.container, div.box, div.box, div#box3.box, div.box, div.box, box3: div#box3.box]
 
document.querySelector(".container").contains(cont[2])
true
 
document.querySelector(".container").contains(cont[7])
false

*/