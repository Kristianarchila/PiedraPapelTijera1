const piedra = document.getElementById("piedra");
const papel = document.getElementById("papel");
const tijera = document.getElementById("tijera");

const history = document.getElementById("history");
const eleccionComp = document.getElementById("eleccionComputadora");
const comCard = document.getElementById("comCard");
const playerScore = document.getElementById("playerScore");
const computerScore = document.getElementById("computerScore");
const draws = document.getElementById("draws");
const jugados = document.getElementById("jugados");
const mensajeResultado = document.getElementById("mensajeResultado");

let contadorUsuario = 0;
let contadorComputadora = 0;
let partidasEmpatadas = 0;
let totalJugadas = 0;
let historial = [];

const opciones = {
  piedra: {
    nombre: "Piedra",
    ganaA: "Tijera",
    src: "https://gastonpereyra.github.io/rock-scissor-paper/img/rock-icon-grey.png"
  },
  papel: {
    nombre: "Papel",
    ganaA: "Piedra",
    src: "https://gastonpereyra.github.io/rock-scissor-paper/img/paper-icon-grey.png"
  },
  tijera: {
    nombre: "Tijera",
    ganaA: "Papel",
    src: "https://gastonpereyra.github.io/rock-scissor-paper/img/scissors-icon-grey.png"
  }
};

piedra.addEventListener("click", () => jugar("piedra"));
papel.addEventListener("click", () => jugar("papel"));
tijera.addEventListener("click", () => jugar("tijera"));

// Función para limpiar la selección visual
function limpiarSeleccion() {
  piedra.classList.remove("card-select");
  papel.classList.remove("card-select");
  tijera.classList.remove("card-select");
}

function jugar(eleccionJugador) {
  limpiarSeleccion();

  // Marca la carta seleccionada
  if (eleccionJugador === "piedra") piedra.classList.add("card-select");
  else if (eleccionJugador === "papel") papel.classList.add("card-select");
  else if (eleccionJugador === "tijera") tijera.classList.add("card-select");

  const eleccionComputadora = Object.keys(opciones)[Math.floor(Math.random() * 3)];
  const jugador = opciones[eleccionJugador];
  const computadora = opciones[eleccionComputadora];

  eleccionComp.textContent = computadora.nombre;
  comCard.src = computadora.src;

  totalJugadas++;

  let resultado;

  if (jugador.nombre === computadora.nombre) {
    partidasEmpatadas++;
    resultado = "Empate";
    agregarAlHistorial(resultado);
  } else if (jugador.ganaA === computadora.nombre) {
    contadorUsuario++;
    resultado = "Gana jugador";
    agregarAlHistorial(resultado);
  } else {
    contadorComputadora++;
    resultado = "Gana computadora";
    agregarAlHistorial(resultado);
  }

  playerScore.textContent = contadorUsuario;
  computerScore.textContent = contadorComputadora;
  draws.textContent = partidasEmpatadas;
  jugados.textContent = totalJugadas;

  // Mostrar mensaje resultado
  let mensaje;

  if (resultado === "Empate") {
    mensaje = `Tú elegiste ${jugador.nombre} y la computadora también eligió ${computadora.nombre}. ¡Es un empate!`;
  } else if (resultado === "Gana jugador") {
    mensaje = `Tú elegiste ${jugador.nombre}, la computadora eligió ${computadora.nombre}. ¡Ganaste! 🎉`;
  } else {
    mensaje = `Tú elegiste ${jugador.nombre}, la computadora eligió ${computadora.nombre}. ¡Perdiste! 😞`;
  }

  mensajeResultado.textContent = mensaje;
}

function agregarAlHistorial(resultado) {
  historial.push(resultado);
  if (historial.length > 5) {
    historial.shift();
  }

  history.innerHTML = "";
  historial.forEach((resultado, index) => {
    const li = document.createElement("li");
    li.textContent = `Partida ${index + 1}: ${resultado}`;
    history.appendChild(li);
  });
}
