// Show a message when the button is clicked
const button = document.getElementById("hello-button");
const message = document.getElementById("message");

button.addEventListener("click", function () {
    message.textContent = "Hello! Thanks for visiting my portfolio.";
});
