var addbutton =document.querySelector(".add-button")
var popupbox =document.querySelector(".popup")
var overlaybox =document.querySelector(".overlay")
addbutton.addEventListener("click",function butt()
    {
        overlaybox.style.display="block"
        popupbox.style.display="block"
    }
)
var cancelbutton =document.getElementById("cancel-button")
cancelbutton.addEventListener("click",function cancelbutton(event)
{
    event.preventDefault();
    popupbox.style.display="none"
    overlaybox.style.display="none"
})
//create form tag name and conatiner name
var container = document.querySelector(".container")
var addbookk =document.getElementById("add-book")
var titleinput =document.getElementById("Title-input")
var Authorinput =document.getElementById("Author-input")
var Textarea =document.getElementById("textarea-input")

addbookk.addEventListener("click",function(event)
{
    event.preventDefault()
    var div =document.createElement("div")
    div.setAttribute("class","book-container")
    div.innerHTML=`<h2>${titleinput.value}</h2>
    <h5>${Authorinput.value}</h5>
    <p>${Textarea.value}</p>
    <button>delete</button>`
    container.append(div)
    popupbox.style.display="none"
    overlaybox.style.display="none"
})
var button =document.getElementById("bbutt")
var bookcontainer =document.querySelector(".book-container")
button.addEventListener("click",function()
{
button.parentElement.remove()
} )
/*addbookk.addEventListener("click",function()
{
    bookcontainer.style.display="block"
})*/