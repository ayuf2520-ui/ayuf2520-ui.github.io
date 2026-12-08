const button = document.getElementByld("hellobutton");
const intro = document.getElementByld("introduction");

const sayThanks = function() {
    intro.textContent = "Hello! Thanks for visiting my page!";
};

button.AddEventListener("click",sayThanks);