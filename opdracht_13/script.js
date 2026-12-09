const leeftijd = Number(prompt("Hoe oud ben je?"));
const resultaat = document.getElementById("blablabla");

if (leeftijd < 18) {
    resultaat.textContent = "Je mag hier nog niet naar binnen.";
    resultaat.style.color = "red";
} else {
    resultaat.textContent = "Welkom!";
    resultaat.style.color = "green";
}
