// Escena guiada por scroll: el avatar se acerca y se desplaza por "planos de cámara".
// Cada plano = { s: zoom, x: desplazamiento horizontal (% del ancho), y: vertical (%) }.
const shots = [
  { s: 1.0, x: 0,   y: 0   },  // hero: retrato completo, centrado
  { s: 1.6, x: -22, y: 4   },  // ICESI: se acerca y pasa a la izquierda
  { s: 2.2, x: -20, y: 14  },  // dropshipping: lentes
  { s: 1.7, x: -24, y: -6  },  // meta ads: pelo
  { s: 1.5, x: -22, y: -18 },  // web: camiseta
  { s: 1.3, x: -24, y: 0   },  // ahora
  { s: 1.2, x: -22, y: 2   },  // comunidad
];

const avatar = document.getElementById("avatar");
const scrim = document.querySelector(".scrim");
const rail = document.querySelector(".glass-rail");
const chrome = document.getElementById("chrome");
const entries = [...document.querySelectorAll(".tl-entry")];
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const lerp = (a, b, t) => a + (b - a) * t;
const ease = t => t * t * (3 - 2 * t);

let cur = { s: 1, x: 0, y: 0 };
let target = { ...cur };

function progress() {
  const max = document.documentElement.scrollHeight - innerHeight;
  return max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0;
}

function update() {
  const p = progress();
  // Plano de cámara según el scroll
  const f = p * (shots.length - 1);
  const i = Math.min(shots.length - 2, Math.floor(f));
  const t = ease(f - i);
  target = {
    s: lerp(shots[i].s, shots[i + 1].s, t),
    x: lerp(shots[i].x, shots[i + 1].x, t),
    y: lerp(shots[i].y, shots[i + 1].y, t),
  };
  // Panel oscuro a la derecha aparece al salir del hero
  const heroOut = Math.min(1, Math.max(0, (scrollY - innerHeight * 0.25) / (innerHeight * 0.6)));
  scrim.style.opacity = heroOut;
  rail.style.opacity = heroOut;
  chrome.style.opacity = 1 - heroOut * 0.85;
  // Entrada activa de la línea de tiempo
  const mid = innerHeight * 0.55;
  entries.forEach(e => {
    const r = e.getBoundingClientRect();
    e.classList.toggle("on", r.top < mid && r.bottom > innerHeight * 0.25);
  });
}

function frame() {
  const k = reduce ? 1 : 0.08;
  cur.s = lerp(cur.s, target.s, k);
  cur.x = lerp(cur.x, target.x, k);
  cur.y = lerp(cur.y, target.y, k);
  avatar.style.transform =
    `translate(calc(-50% + ${cur.x}vw), calc(-50% + ${cur.y}vh)) scale(${cur.s})`;
  requestAnimationFrame(frame);
}

addEventListener("scroll", update, { passive: true });
addEventListener("resize", update);
update();
frame();
document.getElementById("y").textContent = new Date().getFullYear();
