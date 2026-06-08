function adjective() {
    let a = "Crazy"
    let b = "Amazing"
    let c = "Fire"

    let d = Math.floor(Math.random() * 3)

    if (d == 0) {
        return a
    }
    else if (d == 1) {
        return b
    }
    else if (d == 2) {
        return c
    }
}

function shopName() {
    let a = "Engine"
    let b = "Foods"
    let c = "Garments"

    let d = Math.floor(Math.random() * 3)
    if (d == 0) {
        return a
    }
    else if (d == 1) {
        return b
    }
    else if (d == 2) {
        return c
    }
}

function anotherWord() {
    let a = "Bros"
    let b = "Limited"
    let c = "Hub"

    let d = Math.floor(Math.random() * 3)

    if (d == 0) {
        return a
    }
    else if (d == 1) {
        return b
    }
    else if (d == 2) {
        return c
    }
}

console.log("Business Name :", adjective(), shopName(), anotherWord())


function surname() {
    let a = "Gauswami"
    let b = "Gauswami"
    let c = "Gauswami"

    let d = Math.floor(Math.random() * 3)

    if (d == 0) {
        return a
    }
    else if (d == 1) {
        return b
    }
    else if (d == 2) {
        return c
    }
}
function name() {
    let a = "yashgiri"
    let b = "kalpeshgiri"
    let c = "virugiri"

    let d = Math.floor(Math.random() * 3)

    if (d == 0) {
        return a
    }
    else if (d == 1) {
        return b
    }
    else if (d == 2) {
        return c
    }
}

function fathername() {
    let a = "Jaydevgiri"
    let b = "Ashokgiri"
    let c = "Ghanshyamgiri"

    let d = Math.floor(Math.random() * 3)

    if (d == 0) {
        return a
    }
    else if (d == 1) {
        return b
    }
    else if (d == 2) {
        return c
    }
}

console.log("Fullname :- ", surname(), name(), fathername())