// method:-2

let boxes = document.querySelector(".container").children

function getrandomcolor(){
    let value1 = Math.ceil(0 + Math.random() * 255); // Math.ceil = is use to ineteger num (a=0 + Math.random() * (a - b=255))
    let value2 = Math.ceil(0 + Math.random() * 255);
    let value3 = Math.ceil(0 + Math.random() * 255);
    return `rgb(${value1},${value2},${value3})` 
}
Array.from(boxes).forEach(e=>{
    e.style.backgroundColor = getrandomcolor()
    e.style.color = getrandomcolor()
})


/* method:-1

// box:-0 

let d = Math.floor(Math.random() * 3)

if (d == 0) {

    let yashgiri = document.getElementsByClassName("box")

    yashgiri[0].style.backgroundColor = "yellow"
    
}
else if (d == 1) {

    let yashgiri = document.getElementsByClassName("box")

    yashgiri[0].style.backgroundColor = "red"
}
else if (d == 2) {

    let yashgiri = document.getElementsByClassName("box")

    yashgiri[0].style.backgroundColor = "grey"

}

// box:-1

let a = Math.floor(Math.random() * 3)

if (a == 0) {

    let yashgiri = document.getElementsByClassName("box")

    yashgiri[1].style.backgroundColor = "green"
}
else if (a == 1) {

    let yashgiri = document.getElementsByClassName("box")

    yashgiri[1].style.backgroundColor = "brown"
}
else if (a == 2) {

    let yashgiri = document.getElementsByClassName("box")

    yashgiri[1].style.backgroundColor = "purple"    
}

// box:-2

let b = Math.floor(Math.random() * 3)

if (b == 0) {
    let yashgiri = document.getElementsByClassName("box")

    yashgiri[2].style.backgroundColor = "aqua"
}
else if (b == 1) {

    let yashgiri = document.getElementsByClassName("box")

    yashgiri[2].style.backgroundColor = "antiquewhite"
}
else if (b == 2) {

    let yashgiri = document.getElementsByClassName("box")

    yashgiri[2].style.backgroundColor = "cadetblue"
}

// box:-3

let c = Math.floor(Math.random() * 3)

if (c == 0) {

    let yashgiri = document.getElementsByClassName("box")

    yashgiri[3].style.backgroundColor = "chartreuse"
}
else if (c == 1) {

    let yashgiri = document.getElementsByClassName("box")

    yashgiri[3].style.backgroundColor = "chocolate"
}
else if (c == 2) {

    let yashgiri = document.getElementsByClassName("box")

    yashgiri[3].style.backgroundColor = "cornflowerblue"
}

// box:-4

let f = Math.floor(Math.random() * 3)

if (f == 0) {

    let yashgiri = document.getElementsByClassName("box")

    yashgiri[4].style.backgroundColor = "darkslategray"
}
else if (f == 1) {

    let yashgiri = document.getElementsByClassName("box")

    yashgiri[4].style.backgroundColor = "darkmagenta"
}
else if (f == 2) {

    let yashgiri = document.getElementsByClassName("box")
    
    yashgiri[4].style.backgroundColor = "darkcyan"
}

*/