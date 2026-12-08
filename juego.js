"use strict";
const tableroElement = document.getElementById("tablero");
const intentosElement = document.getElementById("intentos");
const paresElement = document.getElementById("pares");
const btnReiniciar = document.getElementById("btn-reiniciar");
const simbolosBase = ["🚀", "🎮", "🎧", "🌟", "🍕", "🐱", "🎨", "⚡"];
let cartas = [];
let cartasSeleccionadas = [];
let bloqueoTablero = false;
let intentos = 0;
let paresEncontrados = 0;
function mezclar(lista) {
    const copia = [...lista];
    for (let i = copia.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copia[i], copia[j]] = [copia[j], copia[i]];
    }
    return copia;
}
function iniciarJuego() {
    intentos = 0;
    paresEncontrados = 0;
    cartasSeleccionadas = [];
    bloqueoTablero = false;
    actualizarMarcadores();
    const simbolosDuplicados = [...simbolosBase, ...simbolosBase];
    const simbolosMezclados = mezclar(simbolosDuplicados);
    cartas = simbolosMezclados.map((simbolo, index) => ({
        id: index,
        simbolo: simbolo,
        volteada: false,
        encontrada: false,
    }));
    renderizarTablero();
}
function renderizarTablero() {
    tableroElement.innerHTML = "";
    cartas.forEach((carta) => {
        const divCarta = document.createElement("div");
        divCarta.classList.add("carta");
        if (carta.volteada || carta.encontrada) {
            divCarta.classList.add("volteada");
            divCarta.textContent = carta.simbolo;
        }
        else {
            divCarta.textContent = "?";
        }
        if (carta.encontrada) {
            divCarta.classList.add("encontrada");
        }
        divCarta.addEventListener("click", () => manejarClickCarta(carta));
        tableroElement.appendChild(divCarta);
    });
}
function manejarClickCarta(carta) {
    if (bloqueoTablero || carta.volteada || carta.encontrada) {
        return;
    }
    carta.volteada = true;
    cartasSeleccionadas.push(carta);
    renderizarTablero();
    if (cartasSeleccionadas.length === 2) {
        intentos++;
        actualizarMarcadores();
        comprobarPar();
    }
}
function comprobarPar() {
    const [carta1, carta2] = cartasSeleccionadas;
    if (carta1.simbolo === carta2.simbolo) {
        carta1.encontrada = true;
        carta2.encontrada = true;
        paresEncontrados++;
        cartasSeleccionadas = [];
        actualizarMarcadores();
        renderizarTablero();
        if (paresEncontrados === simbolosBase.length) {
            setTimeout(() => {
                alert(`¡Ganaste! Completaste el juego en ${intentos} intentos.`);
            }, 300);
        }
    }
    else {
        bloqueoTablero = true;
        setTimeout(() => {
            carta1.volteada = false;
            carta2.volteada = false;
            cartasSeleccionadas = [];
            bloqueoTablero = false;
            renderizarTablero();
        }, 800);
    }
}
function actualizarMarcadores() {
    intentosElement.textContent = intentos.toString();
    paresElement.textContent = paresEncontrados.toString();
}
btnReiniciar.addEventListener("click", iniciarJuego);
iniciarJuego();
