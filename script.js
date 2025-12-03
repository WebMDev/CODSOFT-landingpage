const text = document.getElementById("changingText");
const names = ["⭐ タヨマジ", "⭐ TAYOMAJI"];
let index = 0;

setInterval(() => {
  text.style.opacity = 0; // fade out

  setTimeout(() => {
    index = (index + 1) % names.length;
    text.textContent = names[index];
    text.style.opacity = 1; // fade in
  }, 500);

}, 2000);
