// Cambia la palabra "amigo" por otros idiomas, como en la referencia.
const words = ["amigo", "friend", "ami", "amico", "朋友"];
const el = document.getElementById("swap");
let i = 0;
if (el && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  el.style.transition = "opacity .35s";
  setInterval(() => {
    el.style.opacity = 0;
    setTimeout(() => {
      i = (i + 1) % words.length;
      el.textContent = words[i];
      el.style.opacity = 1;
    }, 350);
  }, 2600);
}
document.getElementById("y").textContent = new Date().getFullYear();
