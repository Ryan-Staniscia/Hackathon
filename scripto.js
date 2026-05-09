const emojiCripto = {
    "a": "🐝",
    "b": "⚽",
    "c": "🐶",
    "d": "🎲",
    "e": "🐘",
    "f": "🔪",
    "g": "🐱",
    "h": "🚁",
    "i": "⛪",
    "j": "🥼",
    "k": "🥝",
    "l": "🍋",
    "m": "🌽",
    "n": "🚢",
    "o": "👁‍🗨",
    "p": "🎨",
    "q": "🧩",
    "r": "🤖",
    "s": "💰",
    "t": "🌮",
    "u": "🦄",
    "v": "🧛‍♂️",
    "w": "🚺",
    "x": "🍵",
    "y": "☯",
    "z": "💫",
    " ": "🌌"
}

const som = new Audio('/midia/error-glitch.mp3');

function tocarSom() {
    som.currentTime = 0;
    som.play().catch(() => { });
}

document.getElementById("cripto").addEventListener("click", () => {
    criptografar();
    tocarSom();
});
function criptografar() {
    const input = document.getElementById('login');
    const display = document.getElementById('resultado');

    let textoOriginal = input.value.toLowerCase();

    if (!textoOriginal) return alert("Digite algo no campo de Login!");

    let palavras = textoOriginal.split("");
    let mensagemFinal = palavras.map(palavra => {

        return emojiCripto[palavra] || obfuscate("palavra");
    }).join("");

    input.value = "*".repeat(textoOriginal.length);

    let frames = 0;
    const caracteres = ":-)^_^:-D(❁´◡`❁)(●'◡'●)╰(*°▽°*)╯ಠ_ಠ(╯°□°）╯︵ ┻━┻( ´･･)ﾉ(._.`)";
    const intervalo = setInterval(() => {

        tocarSom(); // to chamando a função de tocar o som aqui para tocar junto com o efeito gostoso

        let randomText = " ";

        for (let i = 0; i < mensagemFinal.length; i++) {
            randomText += caracteres.charAt(Math.floor(Math.random() * caracteres.length));
        }

        display.innerText = randomText;
        frames++;

        if (frames > 15) {
            clearInterval(intervalo);
            display.innerText = mensagemFinal;
        }
    }, 70);
}

window.addEventListener('DOMContentLoaded', () => {
    const card = document.getElementById('LoginCard');

    setTimeout(() => {
        card.classList.add('ativo');
    }, 300);
});