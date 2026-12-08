interface Carta {
  id: number;
  simbolo: string;
  volteada: boolean;
  encontrada: boolean;
}

const tableroElement = document.getElementById("tablero") as HTMLDivElement;
const intentosElement = document.getElementById("intentos") as HTMLElement;
const paresElement = document.getElementById("pares") as HTMLElement;
const btnReiniciar = document.getElementById("btn-reiniciar") as HTMLButtonElement;

const simbolosBase: string[] = ["🚀", "🎮", "🎧", "🌟", "🍕", "🐱", "🎨", "⚡"];

let cartas: Carta[] = [];
let cartasSeleccionadas: Carta[] = [];
let bloqueoTablero: boolean = false;
let intentos: number = 0;
let paresEncontrados: number = 0;

function mezclar<T>(lista: T[]): T[] {
  const copia = [...lista];
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }
  return copia;
}

function iniciarJuego(): void {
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

function renderizarTablero(): void {
  tableroElement.innerHTML = "";

  cartas.forEach((carta) => {
    const divCarta = document.createElement("div");
    divCarta.classList.add("carta");

    if (carta.volteada || carta.encontrada) {
      divCarta.classList.add("volteada");
      divCarta.textContent = carta.simbolo;
    } else {
      divCarta.textContent = "?";
    }

    if (carta.encontrada) {
      divCarta.classList.add("encontrada");
    }

    divCarta.addEventListener("click", () => manejarClickCarta(carta));
    tableroElement.appendChild(divCarta);
  });
}

function manejarClickCarta(carta: Carta): void {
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

function comprobarPar(): void {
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
  } else {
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

function actualizarMarcadores(): void {
  intentosElement.textContent = intentos.toString();
  paresElement.textContent = paresEncontrados.toString();
}

btnReiniciar.addEventListener("click", iniciarJuego);
iniciarJuego();