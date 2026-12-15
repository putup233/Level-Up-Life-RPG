import { loadState, saveState } from "./storage.js";

let state = loadState();
const $ = (id) => document.getElementById(id);
const today = () => {
  const d = new Date();
  const local = new Date(d.getTime() - d.getTimezoneOffset() * 60000);
  return local.toISOString().slice(0, 10);
};
$("workout-date").value = today();
$("sleep-date").value = today();

function persist() { saveState(state); render(); }
function award(xp, gold) {
  state.xp += xp;
  state.gold += gold;
  while (state.xp >= 100) {
    state.xp -= 100;
    state.level += 1;
    state.stats.mind += 1;
  }
}
function render() {
  $("gold-value").textContent = state.gold;
  $("level-value").textContent = state.level;
  $("profile-level").textContent = state.level;
  $("profile-xp").textContent = `${state.xp} XP`;
  $("profile-gold").textContent = state.gold;
  $("xp-label").textContent = `${state.xp} / 100 XP`;
  $("xp-progress").style.width = `${state.xp}%`;
  $("stat-strength").textContent = state.stats.strength;
  $("stat-stamina").textContent = state.stats.stamina;
  $("stat-vitality").textContent = state.stats.vitality;
  $("stat-mind").textContent = state.stats.mind;
  $("training-days").value = state.goals.trainingDays;
  const items = [
    ...state.workouts.map(x => ({ date:x.date, title:`Training: ${x.name}`, detail:`${x.minutes} Minuten` })),
    ...state.sleep.map(x => ({ date:x.date, title:"Schlaf", detail:`${x.hours} Stunden` })),
    ...state.steps.map(x => ({ date:x.date, title:"Schritte", detail:`${Number(x.count).toLocaleString("de-DE")} Schritte` })),
    ...state.weights.map(x => ({ date:x.date, title:"Gewicht", detail:`${x.kg} kg` }))
  ].sort((a,b) => b.date.localeCompare(a.date)).slice(0,8);
  $("activity-list").innerHTML = items.length ? items.map(x =>
    `<div class="activity-item"><strong>${escapeHTML(x.title)}</strong><br><span class="muted">${escapeHTML(x.date)} · ${escapeHTML(x.detail)}</span></div>`
  ).join("") : '<p class="muted">Noch keine Einträge.</p>';
  $("today-summary").textContent = `${state.workouts.filter(x=>x.date===today()).length} Trainingseintrag(e) heute. Jeder Schritt zählt – Erholung genauso.`;
}
function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[c]));
}
function showPage(name) {
  document.querySelectorAll(".page").forEach(p => p.classList.toggle("active", p.dataset.page === name));
  document.querySelectorAll(".nav-button").forEach(b => b.classList.toggle("active", b.dataset.page === name));
  window.scrollTo({ top:0, behavior:"smooth" });
}
document.querySelectorAll("[data-page]").forEach(el => {
  if (el.classList.contains("nav-button")) el.addEventListener("click", () => showPage(el.dataset.page));
});
document.querySelectorAll("[data-go]").forEach(el => el.addEventListener("click", () => showPage(el.dataset.go)));

$("save-training-goal").addEventListener("click", () => {
  state.goals.trainingDays = Number($("training-days").value);
  persist();
  alert("Dein Wochenziel wurde gespeichert.");
});
$("save-workout").addEventListener("click", () => {
  const name = $("workout-name").value.trim();
  const minutes = Number($("workout-minutes").value);
  if (!name || !Number.isFinite(minutes) || minutes < 1) return alert("Bitte Training und gültige Dauer eintragen.");
  state.workouts.push({ id:crypto.randomUUID(), name, minutes, date:$("workout-date").value || today(), notes:$("workout-notes").value.trim() });
  award(20, 10);
  state.stats.strength += 1;
  $("workout-name").value = ""; $("workout-minutes").value = ""; $("workout-notes").value = "";
  persist(); alert("Training gespeichert. Gute Arbeit – gönn dir auch Erholung!");
});
$("save-sleep").addEventListener("click", () => {
  const hours = Number($("sleep-hours").value);
  if (!Number.isFinite(hours) || hours <= 0 || hours > 24) return alert("Bitte eine Schlafdauer zwischen 0 und 24 Stunden eintragen.");
  state.sleep.push({ id:crypto.randomUUID(), hours, date:$("sleep-date").value || today() });
  award(8, 4); state.stats.vitality += 1;
  $("sleep-hours").value = ""; persist(); alert("Schlaf gespeichert. Erholung ist Fortschritt.");
});
$("save-steps").addEventListener("click", () => {
  const count = Number($("steps-count").value);
  if (!Number.isFinite(count) || count < 0) return alert("Bitte eine gültige Schrittzahl eintragen.");
  state.steps.push({ id:crypto.randomUUID(), count, date:today() });
  award(5, 2); state.stats.stamina += 1;
  $("steps-count").value = ""; persist(); alert("Schritte gespeichert.");
});
$("save-weight").addEventListener("click", () => {
  const kg = Number($("weight-value").value);
  if (!Number.isFinite(kg) || kg <= 0 || kg > 500) return alert("Bitte ein gültiges Gewicht eintragen.");
  state.weights.push({ id:crypto.randomUUID(), kg, date:today() });
  award(3, 1);
  $("weight-value").value = ""; persist(); alert("Eintrag gespeichert. Gewicht ist nur ein Teil deines Fortschritts.");
});
$("export-data").addEventListener("click", () => {
  const blob = new Blob([JSON.stringify(state,null,2)], {type:"application/json"});
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a"); a.href=url; a.download="level-up-life-backup.json"; a.click();
  URL.revokeObjectURL(url);
});
$("import-data").addEventListener("change", async (event) => {
  const file = event.target.files?.[0]; if (!file) return;
  try {
    const imported = JSON.parse(await file.text());
    if (!imported || typeof imported !== "object" || !imported.stats) throw new Error("Ungültiges Backup");
    state = { ...state, ...imported };
    saveState(state); render(); alert("Backup wurde wiederhergestellt.");
  } catch { alert("Die Datei konnte nicht als Level Up Life-Backup gelesen werden."); }
  event.target.value = "";
});
if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  window.addEventListener("load", () => navigator.serviceWorker.register("./sw.js").catch(() => {}));
}
render();
