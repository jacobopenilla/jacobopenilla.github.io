// Saludo que cambia de idioma
const words = ["amigo", "friend", "ami", "amico", "朋友"];
const swap = document.getElementById("swap");
let w = 0;
if (swap && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  setInterval(() => {
    swap.style.opacity = 0;
    setTimeout(() => { w = (w + 1) % words.length; swap.textContent = words[w]; swap.style.opacity = 1; }, 350);
  }, 2600);
}

// Ventanas que aparecen al hacer scroll
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .12 });
document.querySelectorAll(".reveal").forEach(el => io.observe(el));

// Botón "minimizar" de cada ventana (colapsa/abre el contenido)
document.querySelectorAll(".win").forEach(win => {
  const body = win.querySelector(".body");
  const toggle = () => {
    if (!win.classList.contains("collapsed")) body.style.maxHeight = body.scrollHeight + "px";
    requestAnimationFrame(() => { win.classList.toggle("collapsed"); if (!win.classList.contains("collapsed")) body.style.maxHeight = body.scrollHeight + "px"; });
  };
  win.querySelector(".min")?.addEventListener("click", toggle);
  win.querySelector(".x")?.addEventListener("click", toggle);
});

// El avatar "respira" y sube un poco con el scroll
const avatar = document.getElementById("avatar");
let t = 0;
function loop() {
  t += 0.02;
  const y = Math.min(scrollY, 900) * 0.04;
  const bob = Math.sin(t) * 4;
  avatar.style.transform = `translate(-50%, ${-y + bob}px) rotate(${Math.sin(t * .6) * 1.2}deg)`;
  avatar.style.opacity = Math.max(.45, 1 - scrollY / 900);
  requestAnimationFrame(loop);
}
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) loop();

document.getElementById("y").textContent = new Date().getFullYear();
