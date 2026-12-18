const notasNegras = {
    "C#4": 1,
    "D#4": 2,
    "F#4": 4,
    "G#4": 5,
    "A#4": 6,
    "C#5": 8,
    "D#5": 9,
    "F#5": 11,
    "G#5": 12,
    "A#5": 13,
};

Object.entries(notasNegras).forEach(([nota, posicion]) => {
    const tecla = document.querySelector(`[data-note="${nota}"]`);
    if (tecla) {
        tecla.style.left = `calc(5px + (100% - 10px) * ${posicion} / 14)`;
    }
});

const mapaTeclado = {
    "a": "C4",
    "w": "C#4",
    "s": "D4",
    "e": "D#4",
    "d": "E4",
    "f": "F4",
    "t": "F#4",
    "g": "G4",
    "y": "G#4",
    "h": "A4",
    "u": "A#4",
    "j": "B4",
    "k": "C5",
    "o": "C#5",
    "l": "D5",
    "p": "D#5",
    "ñ": "E5",
    "z": "F5",
    "x": "F#5",
    "c": "G5",
    "v": "G#5",
    "b": "A5",
    "n": "A#5",
    "m": "B5"
};

const piano = document.getElementById("piano");
const synth = new Tone.PolySynth(Tone.Synth).toDestination();
const teclas = document.querySelectorAll(".tecla");

async function tocarNota(nota) {
    await Tone.start();
    synth.triggerAttackRelease(nota, "8n");
}

teclas.forEach(tecla => {
    tecla.addEventListener("pointerdown", () => {
        tocarNota(tecla.dataset.note);
    });
});

document.addEventListener("keydown", (event) => {
    if (event.repeat) return;
    const nota = mapaTeclado[event.key.toLowerCase()];
    if (nota) {
        tocarNota(nota);
        const tecla = document.querySelector(`[data-note="${nota}"]`);
        if (tecla) tecla.classList.add("activa");
    }
});

document.addEventListener("keyup", (event) => {
    const nota = mapaTeclado[event.key.toLowerCase()];
    if (nota) {
        const tecla = document.querySelector(`[data-note="${nota}"]`);
        if (tecla) tecla.classList.remove("activa");
    }
});

Object.entries(mapaTeclado).forEach(([letra, nota]) => {
    const tecla = document.querySelector(`[data-note="${nota}"]`);
    if (tecla) {
        tecla.dataset.key = letra;
    }
});
