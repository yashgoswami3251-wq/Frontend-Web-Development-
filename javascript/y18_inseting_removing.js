/* // perform in console 

document.querySelector(".container").innerHTML
'\n        <div class="box" style="display: flex;">Hey i am yash</div>\n        <div class="box">Hey i am yash</div>\n    '

document.querySelector(".container").innerText
'Hey i am yash\nHey i am yash'

document.querySelector(".box").hasAttribute("style")
true

document.querySelector(".container").outerHTML
'<div class="container">\n        <div class="box" style="display: flex;">Hey i am yash</div>\n        <div class="box">Hey i am yash</div>\n    </div>'

document.querySelector(".box").getAttribute("style")
'display: flex;'

document.querySelector(".box").setAttribute("style","display: inline")

// to use to add class or remove 

document.querySelector(".container").classList.add("red")
undefined

document.querySelector(".container").classList.add("yash")
undefined

document.querySelector(".container").classList.remove("yash")
undefined

document.querySelector(".container").classList.toggle("red")

*/