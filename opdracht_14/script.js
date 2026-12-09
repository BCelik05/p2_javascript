const drinken = prompt("Wat wil je drinken?")
const resultaat = document.getElementById("blablabla")

if (drinken === "cola") {
    resultaat.textContent = "Je krijgt een blikje cola 🥤";
    resultaat.style.color = "red";
} else if (drinken === "water") {
    resultaat.textContent = "Goed bezig, lekker gezond 💧";
    resultaat.style.color = "blue";
} else if (drinken === "koffie") {
    resultaat.textContent = "Energie incoming ☕";
    resultaat.style.color = "brown";
} else {
    resultaat.textContent = "Dat drankje is helaas op";
}