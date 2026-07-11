// 🔘 Making buttons work
// 🚨 Creating popups and alerts
// 📂 Showing and hiding menus
// 🖱️ Handling clicks and user actions
// 🎞️ Building simple image sliders
// ✅ Validating forms
// 📋 Copying text
// 🔄 Changing content on a page without refreshing
// 🛒 Building an “Add to Cart” feature for simple shopping pages
// 📝 Creating a simple To-Do List app





const form = document.getElementById("form")
const input = document.getElementById("nameInput")
const output = document.getElementById("output")

form.addEventListener("submit", function(event){
    event.preventDefault();
  
    const li = document.createElement("li");
    li.textContent = input.value;

    li.style.color = "blue";

    output.appendChild(li);

    input.value = "";
})

const mainText = () => {

    let text = document.getElementById("text").innerText;

    navigator.clipboard.writeText(text);

    alert("Text Copied!");
}

document.getElementById("copy")
.addEventListener("click", mainText);



const menu = document.getElementById("menu");
const openBtn = document.getElementById("openBtn");
const closeBtn = document.getElementById("closeBtn");


openBtn.addEventListener("click", () => {
    menu.style.display = "block";
    openBtn.style.display = "none";  
});

// CLOSE MENU
closeBtn.addEventListener("click", () => {
    menu.style.display = "none";
    openBtn.style.display = "block"; 
});
