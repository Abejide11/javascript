 

// getElementById
// getElementsByClassName
// getElementsByTagName
// querySelector
// querySelectorAll


const text = document.getElementById("day5");
text.innerHTML = "";

const clickButton = document.getElementById("day5Button");
day5Button.addEventListener("mouseover", function(){
    day5Button.style.backgroundColor="blue"

})
 day5Button.addEventListener("mouseout", function(){
    day5Button.style.backgroundColor= ""
 })

day5Button.addEventListener("click",function(){
    alert("you are sending a text")
})

const inputField = document.getElementById("putValue");

const clickButton = document.getElementById("day5Button");

const day5Paragraph = document.getElementById("day5");

inputField.addEventListener("input", function () {

    console.log(inputField.value);

});
clickButton.addEventListener("click", function () {

    let inputValue = inputField.value;

    day5Paragraph.innerHTML = inputValue; 
    inputField.value="" 

    

});


 
const form = document.getElementById("myForm")
const input = document.getElementById("nameInput")
const output = document.getElementById("output")

form.addEventListener("submit", function(event){
    event.preventDefault();
    output.innerHTML += "Hello "+  input.value + " you're welcome to Javascript Class" + "<br>"
    output.style.color="green"
    input.value=""
    
})




