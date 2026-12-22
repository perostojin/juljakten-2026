"use strict";

const steps = [
  { title: "Den försvunna siffran", text: "Tomten behöver er hjälp! Fem siffror har försvunnit. Lös gåtorna och följ spåren för att återställa den hemliga kombinationen.\n\nEn siffra saknas i talserien:", type: "sequence", digit: "8", fragment: "A", answer: ["8", "åtta"], help: "Titta på de två föregående talen och försök få fram nästa.", next: "Jag håller vinter året runt, även när solen står högt. Här väntar mjölken på sin tur och maten får vila i kyla. Hitta nästa QR-kod där." },
  { title: "Tomtens hemliga tal", text: "Tomten tänker på ett tal. Om han fördubblar talet, lägger till 6 och sedan delar resultatet med 3, får han talet 6.\n\nVilket tal tänker han på?", digit: "6", fragment: "ÅP", answer: ["6", "sex"], help: "Börja på 6 och gör varje räkneoperation baklänges, i omvänd ordning.", next: "Jag har rygg men inga ben att gå med. När ni vill slappa framför en film är jag ofta er bästa vän. Leta där ni brukar slå er ned." },
  { title: "Det krypterade meddelandet", text: "Nissarna har krypterat nästa siffra så att ingen obehörig ska kunna läsa den. Vilken siffra gömmer sig i meddelandet?", type: "cipher", digit: "3", fragment: "SK", answer: ["3", "tre"], help: "20 är alfabetets tjugonde bokstav. Byt ut varje tal mot sin bokstav.", next: "Här snurrar vardagen runt, runt och runt. Det som kommer hit smutsigt brukar lämna platsen rent. Sök där kläder får en ny början." },
  { title: "Nissens hemliga ritning", text: "En av nissarna har ritat en mystisk symbol. För att hitta nästa kodtecken måste ni räkna alla trianglar i bilden – både stora och små.", type: "triangle", digit: "5", fragment: "SS", answer: ["5", "fem"], help: "Glöm inte att räkna figuren som består av alla de mindre trianglarna.", next: "Här ser du ditt eget ansikte utan att ta en bild. Här börjar och slutar många dagar med vatten och en tandborste. Nästa spår väntar i närheten." },
  { title: "Vem ljuger?", text: "Fem nissar har fått i uppdrag att vakta den sista siffran. Den är en av siffrorna nedan. Fyra nissar talar sanning, men en nisse ljuger. Vilken är siffran?", type: "liars", digit: "7", fragment: "KA", answer: ["7", "sju"], help: "Prova en siffra i taget och räkna hur många nissar som talar sanning. Det ska vara precis fyra.", next: "När vinterns kyla lämnas utanför får era ytterkläder vila här. Leta där jackorna brukar hänga." },
  { title: "Den hemliga kombinationen", text: "Ni har hittat samtliga siffror, men tomten har blandat ihop ordningen. Följ instruktionerna för att hitta rätt kombination.", type: "order", answer: ["75836"], help: "Placera den största siffran först i rätt ruta. Fortsätt sedan med ledtrådarna en i taget.", next: "Här kan toner bli till melodier och stillhet förvandlas till musik. Nästa och sista QR-kod väntar där musiken får eget rum." },
  { title: "Julens sista hemlighet", text: "Ni har haft svaret framför er hela tiden…\n\nPlatsen där julens hemlighet väntar har redan avslöjats under er resa. Varje siffra bär på en hemlighet. När siffrorna har hittat sin rätta plats, kommer även bokstäverna att hitta sin.\n\nMen kom ihåg: även rätt kombination behöver ett sista tecken. Jag kommer efter A, men före C. Utan mig är ert uppdrag inte fullbordat.", type: "final", answer: ["kassaskåp", "kassaskåpet"], help: "Ordna bokstavsfragmenten i samma ordning som den färdiga sifferkombinationen. Vilken bokstav är nummer två i alfabetet?" }
];

const STORAGE_KEY = "juljakten-2026-v1";
const $ = id => document.getElementById(id);
const normalize = value => String(value ?? "").trim().toLocaleLowerCase("sv").replace(/\s+/g, "");
const stepValue = new URL(location.href).searchParams.get("step");
const requested = stepValue === null ? 1 : Number(stepValue);
const stepNum = Number.isInteger(requested) && requested >= 1 && requested <= steps.length ? requested : 1;
const step = steps[stepNum - 1];
let state = [];
let storageOK = true;

function readProgress() {
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    if (!Array.isArray(stored)) return [];
    // Only contiguous, completed steps are accepted.
    const result = [];
    for (let i = 1; i <= steps.length && stored.includes(i); i++) result.push(i);
    return result;
  } catch { storageOK = false; return state; }
}
function saveProgress() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }
  catch { storageOK = false; }
}
function make(tag, className, value) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (value !== undefined) el.textContent = value;
  return el;
}
function makeToken(s, found) {
  const token = make("div", `token${found ? " found" : ""}`);
  token.append(make("strong", "", found ? s.digit : "?"), make("small", "", found ? s.fragment : "—"));
  token.setAttribute("aria-label", found ? `${s.digit}, fragment ${s.fragment}` : "Ej hittad");
  return token;
}
function renderCollection() {
  $("count").textContent = `${Math.min(state.length, 5)} av 5`;
  $("tokens").replaceChildren(...steps.slice(0, 5).map((s, i) => makeToken(s, state.includes(i + 1))));
  $("progress").replaceChildren(...steps.map((s, i) => make("span", state.includes(i + 1) ? "done" : i + 1 === stepNum ? "current" : "")));
}
function symbols(values, className = "puzzle-row") {
  const row = make("div", className);
  row.append(...values.map(v => make("span", "symbol", v)));
  return row;
}
function listClues(values, gnomes = false) {
  const list = make(gnomes ? "ul" : "ol", gnomes ? "gnomes" : "clues");
  values.forEach((value, i) => {
    const li = make("li");
    if (gnomes) {
      const badge = make("span", "gnome-badge", String(i + 1).padStart(2, "0"));
      badge.setAttribute("aria-hidden", "true");
      const content = make("div");
      content.append(make("strong", "", `Nisse ${i + 1}`), make("span", "", value));
      li.append(badge, content);
    } else li.textContent = value;
    list.append(li);
  });
  return list;
}
function drawTriangle() {
  const canvas = make("canvas", "triangle");
  canvas.width = 580; canvas.height = 450;
  canvas.setAttribute("role", "img");
  canvas.setAttribute("aria-label", "En stor liksidig triangel med en upp-och-nedvänd triangel inritad mellan sidornas mittpunkter.");
  canvas.textContent = "En stor triangel med linjer mellan alla tre sidors mittpunkter.";
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.strokeStyle = "#e5c181"; ctx.lineWidth = 5; ctx.lineJoin = "round";
    for (const points of [[[290, 20], [56, 426], [524, 426]], [[173, 223], [407, 223], [290, 426]]]) {
      ctx.beginPath(); ctx.moveTo(...points[0]); points.slice(1).forEach(p => ctx.lineTo(...p)); ctx.closePath(); ctx.stroke();
    }
  }
  return canvas;
}
function renderPuzzle() {
  const box = $("puzzle"); box.replaceChildren();
  switch (step.type) {
    case "sequence": box.append(symbols(["1", "1", "2", "3", "5", "?"])); break;
    case "cipher": box.append(make("div", "cipher", "20 – 18 – 5"), make("p", "cipher-note", "A = 1, B = 2, C = 3 …")); break;
    case "triangle": box.append(drawTriangle(), make("p", "question", "Hur många trianglar kan ni hitta?")); break;
    case "liars": box.append(symbols(["1", "2", "4", "7", "9"]), listClues(["Siffran är udda.", "Siffran är större än 4.", "Siffran är inte 7.", "Siffran är antingen 4 eller 7.", "Siffran är mindre än 9."], true)); break;
    case "order": box.append(symbols(steps.slice(0,5).map(s => s.digit)), listClues(["Den största siffran står på en udda position, men varken först eller sist.", "Siffran 5 står omedelbart före den största siffran.", "Den sista siffran är jämn.", "Den första siffran är större än den sista."])); break;
    case "final": box.append(symbols([...steps[5].answer[0]], "final-order")); break;
  }
}
function scanNote() {
  return make("p", "scan-note", "Hitta nästa QR-kod och skanna den med samma mobil och webbläsare för att fortsätta.");
}
function renderSuccess() {
  const success = $("successBox"); success.replaceChildren();
  $("answerForm").hidden = true; $("help").hidden = true; success.hidden = false;
  if (step.type === "final") {
    success.append(make("h3", "", "Julens hemlighet är löst!"), make("p", "", "Ni har hittat både platsen och kombinationen. Gå till kassaskåpet och slå in:"), make("strong", "final-code", "75836B"), make("p", "", "God jul, kära julagenter! 🎁"));
    return;
  }
  if (step.digit) {
    const reward = make("div", "reward");
    const text = make("div"); text.append(make("h3", "", "Rätt! Kodtecken hittat."), make("p", "", "Fragmentet har sparats i er samling."));
    reward.append(makeToken(step, true), text); success.append(reward);
  } else success.append(make("h3", "", "Kombinationen är korrekt!"), make("p", "", "Ni är bara en gåta från julens hemlighet."));
  success.append(make("p", "next-label", "Nästa gömställe"), make("p", "next-hint", step.next), scanNote());
  if (!storageOK) success.append(make("p", "feedback", "Webbläsaren kan inte spara framsteg. Öppna spelet i en vanlig webbläsare innan ni fortsätter."));
}
function render() {
  renderCollection();
  const allowed = stepNum <= state.length + 1;
  $("stepBadge").textContent = `Gåta ${stepNum} av ${steps.length}`;
  $("feedback").textContent = "";
  $("lockedBox").hidden = allowed;
  $("successBox").hidden = true;
  $("answerForm").hidden = !allowed;
  $("help").hidden = !allowed;
  if (!allowed) {
    $("riddleTitle").textContent = "Spåret är inte upplåst än";
    $("riddleText").textContent = "Lös gåtorna i ordning. Spåren sparas på samma mobil och i samma webbläsare.";
    $("puzzle").replaceChildren();
    const link = make("a", "", state.length ? "Tillbaka till senaste lösta gåta" : "Till första gåtan");
    link.href = `?step=${Math.max(1, state.length)}`;
    $("lockedBox").replaceChildren(link);
    return;
  }
  $("riddleTitle").textContent = step.title; $("riddleText").textContent = step.text;
  $("helpText").textContent = step.help; $("help").open = false;
  renderPuzzle();
  $("letterField").hidden = step.type !== "final";
  $("answerLabel").textContent = step.type === "final" ? "Var väntar julens hemlighet?" : step.type === "order" ? "Skriv den femsiffriga kombinationen" : "Skriv ert svar";
  const input = $("answerInput"); input.placeholder = step.type === "order" ? "Fem siffror" : "Ert svar…";
  input.inputMode = step.type === "order" ? "numeric" : "text";
  input.maxLength = step.type === "order" ? 5 : 45;
  $("letterInput").placeholder = "En bokstav";
  $("submitBtn").textContent = step.type === "final" ? "Avslöja julens hemlighet" : "Lås upp ledtråden";
  if (state.includes(stepNum)) renderSuccess();
}

$("answerForm").addEventListener("submit", event => {
  event.preventDefault();
  state = readProgress();
  if (stepNum > state.length + 1 || state.includes(stepNum)) { render(); return; }
  const given = normalize($("answerInput").value);
  const answerOK = step.answer.some(a => normalize(a) === given);
  const letterOK = step.type !== "final" || normalize($("letterInput").value) === "b";
  if (!answerOK || !letterOK) {
    $("feedback").textContent = answerOK && !letterOK ? "Platsen stämmer, men det sista tecknet är inte rätt än." : "Inte riktigt… fundera ett varv till!";
    return;
  }
  state.push(stepNum); saveProgress(); renderCollection(); renderSuccess();
});
$("resetBtn").addEventListener("click", () => {
  if (!confirm("Vill ni verkligen börja om? Alla insamlade kodtecken försvinner.")) return;
  state = []; saveProgress(); location.href = "?step=1";
});
window.addEventListener("storage", event => { if (event.key === STORAGE_KEY) { state = readProgress(); render(); } });
window.addEventListener("pageshow", () => { state = readProgress(); render(); });

for (let i = 0; i < 24; i++) {
  const flake = make("span", "flake", "·");
  flake.style.left = `${Math.random() * 100}%`;
  flake.style.fontSize = `${12 + Math.random() * 20}px`;
  flake.style.animationDuration = `${8 + Math.random() * 12}s`;
  flake.style.animationDelay = `${-Math.random() * 18}s`;
  $("snow").append(flake);
}
state = readProgress(); render();
