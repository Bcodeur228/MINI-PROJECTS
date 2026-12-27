const SVG_NS = "http://www.w3.org/2000/svg";
const MAX_DIAMONDS = 15; // Au-delà, les losanges ne tiennent pas dans le haut du verre.

// Date du jour. Pour tester, ajouter ?date=2028-12-31 à l'adresse de la page.
function getToday() {
  const test = new URLSearchParams(window.location.search).get("date");
  return test ? new Date(`${test}T12:00:00`) : new Date();
}

// Rang du jour, nombre de jours de l'année et jours restants avant le Nouvel An.
function getYearInfo(date) {
  const year = date.getFullYear();
  // Date.UTC évite les erreurs dues au changement d'heure.
  const toDays = (y, m, d) => Date.UTC(y, m, d) / 86400000;
  const day = toDays(year, date.getMonth(), date.getDate()) - toDays(year, 0, 1) + 1;
  const total = toDays(year + 1, 0, 1) - toDays(year, 0, 1);
  return { day, total, left: total - day + 1 };
}

// Affiche la date du jour en français.
function showToday(now) {
  const text = new Intl.DateTimeFormat("fr-FR", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(now);

  const element = document.getElementById("today");
  element.textContent = text.charAt(0).toUpperCase() + text.slice(1);

  // La même date dans un format lisible par les machines : AAAA-MM-JJ.
  element.dateTime = now.toLocaleDateString("en-CA");
}

// Crée un élément SVG avec ses attributs et l'ajoute à un parent.
function addShape(parent, tag, attributes) {
  const shape = document.createElementNS(SVG_NS, tag);
  for (const [name, value] of Object.entries(attributes)) {
    shape.setAttribute(name, value);
  }
  parent.appendChild(shape);
  return shape;
}

// Un losange par jour restant, en remplissant les rangées de bas en haut.
function drawDiamonds(now, left) {
  if (left > MAX_DIAMONDS) return;
  const group = document.getElementById("diamonds");

  for (let i = 0; i < left; i++) {
    const row = Math.floor(i / 5);
    const inRow = Math.min(5, left - row * 5);
    const x = 200 + ((i % 5) - (inRow - 1) / 2) * 28;
    const y = 258 - row * 28;

    const date = new Date(now);
    date.setDate(now.getDate() + i);

    const diamond = addShape(group, "g", { class: i === 0 ? "diamond today-diamond" : "diamond" });
    diamond.style.animationDelay = `${2.5 + i * 0.08}s`;
    addShape(diamond, "path", { d: `M${x} ${y - 13}L${x + 13} ${y}L${x} ${y + 13}L${x - 13} ${y}Z` });
    addShape(diamond, "text", { x, y: y + 4 }).textContent = date.getDate();
  }
}

// Avant l'arrivée des losanges, le sable occupe le haut du verre et s'écoule peu à peu.
function drawReserve(left, total) {
  if (left <= MAX_DIAMONDS) return;
  const top = 330 - (30 + 105 * (left / total));
  document.getElementById("reserve").setAttribute("d", `M110 ${top}L200 ${top + 10}L290 ${top}V330H110Z`);
}

// Le tas du bas grandit avec l'année ; les grains tombent sur sa pointe.
function drawSand(day, total) {
  const progress = day / total;
  const tip = 488 - 110 * progress;
  const side = 488 - 60 * progress;
  document.getElementById("pile").setAttribute("d", `M110 488V${side}L200 ${tip}L290 ${side}V488Z`);

  const grains = document.getElementById("grains");
  grains.style.setProperty("--fall", `${tip - 325}px`);
  for (let i = 0; i < 5; i++) {
    const grain = addShape(grains, "circle", { cx: 200, cy: 325, r: 2 });
    grain.style.animationDelay = `${3 + i * 0.2}s`;
  }
}

// Fait défiler le nombre, de plus en plus lentement, jusqu'aux jours restants.
function showCountdown(now, left) {
  const word = left > 1 ? "jours" : "jour";
  document.getElementById("label").textContent = `${word} avant ${now.getFullYear() + 1}`;

  const element = document.getElementById("count");
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    element.textContent = left;
    return;
  }

  const from = left + 55; // Valeur de départ du défilement.
  const delay = 3000; // En millisecondes : après le sablier.
  const duration = 1500;
  element.textContent = from;

  let start;
  function step(time) {
    start ??= time;
    const progress = Math.min(Math.max((time - start - delay) / duration, 0), 1);
    const eased = 1 - (1 - progress) ** 3; // Ralentit à la fin.
    element.textContent = Math.round(from - (from - left) * eased);
    if (progress < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

// Affiche le rang du jour et le pourcentage de l'année, avec une virgule.
function showProgress(day, total) {
  const percent = (day / total) * 100;
  const text = percent.toLocaleString("fr-FR", {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  });

  document.getElementById("day-number").textContent = `Jour ${day} sur ${total}`;
  document.getElementById("percent").textContent = `${text} %`;
  document.getElementById("fill").style.width = `${percent}%`;
}

const now = getToday();
const { day, total, left } = getYearInfo(now);
showToday(now);
drawSand(day, total);
drawReserve(left, total);
drawDiamonds(now, left);
showCountdown(now, left);
showProgress(day, total);

// Passage à minuit : toutes les secondes, on regarde si le jour a changé.
// Si oui, la page se recharge et tout est recalculé.
const shownDay = now.toDateString();
setInterval(() => {
  if (getToday().toDateString() !== shownDay) {
    window.location.reload();
  }
}, 1000);
