console.log("App: Script principal cargado.");
// Sonidos diferenciados
const successSound = new Audio('https://cdn.pixabay.com/audio/2022/10/16/audio_131bfae5b2.mp3'); // sonido éxito
const errorSound = new Audio('https://cdn.pixabay.com/audio/2022/03/15/audio_115bfae5b2.mp3'); // sonido error
const clickSound = new Audio('https://cdn.pixabay.com/audio/2022/07/26/audio_124bfae5b2.mp3'); // sonido click

// Confeti simple
function launchConfetti() {
    const canvas = document.getElementById('confetti-canvas');
    if (!canvas) return;
    for (let i = 0; i < 40; i++) {
        const conf = document.createElement('div');
        conf.style.position = 'absolute';
        conf.style.left = Math.random() * 90 + '%';
        conf.style.top = '-20px';
        conf.style.width = '10px';
        conf.style.height = '10px';
        conf.style.background = `hsl(${Math.random()*360},80%,70%)`;
        conf.style.borderRadius = '50%';
        conf.style.opacity = 0.8;
        conf.style.transition = 'top 1.2s cubic-bezier(.4,1.4,.6,1)';
        canvas.appendChild(conf);
        setTimeout(() => {
            conf.style.top = (Math.random()*60+40) + '%';
        }, 10);
        setTimeout(() => { conf.remove(); }, 1300);
    }
}

// Historial
const historyList = document.getElementById('history-list');
function addToHistory(text) {
    if (!historyList) return;
    const li = document.createElement('li');
    li.textContent = text;
    historyList.insertBefore(li, historyList.firstChild);
    // Limitar historial a 10
    while (historyList.children.length > 10) historyList.removeChild(historyList.lastChild);
}

document.getElementById("calculate").addEventListener("click", () => {
    const resultElem = document.getElementById("result");
    resultElem.classList.remove("visible");
    clickSound.currentTime = 0;
    clickSound.play();
    setTimeout(() => {
        try {
            const { num1, num2, operation } = getInputValues();
            validateInputs(num1, num2);

            let result;
            let opText = '';
            switch (operation) {
                case "add":
                    result = add(num1, num2);
                    opText = 'Sumar';
                    break;
                case "subtract":
                    result = subtract(num1, num2);
                    opText = 'Restar';
                    break;
                case "multiply":
                    result = multiply(num1, num2);
                    opText = 'Multiplicar';
                    break;
                case "divide":
                    result = divide(num1, num2);
                    opText = 'Dividir';
                    break;
                default:
                    throw new Error("Operación no válida.");
            }

            updateResult(`Resultado: ${result}`);
            addToHistory(`${num1} ${opText} ${num2} = ${result}`);
            successSound.currentTime = 0;
            successSound.play();
            launchConfetti();
        } catch (error) {
            updateResult(`Error: ${error.message}`);
            addToHistory(`Error: ${error.message}`);
            errorSound.currentTime = 0;
            errorSound.play();
        }
        resultElem.classList.add("visible");
    }, 100);
});