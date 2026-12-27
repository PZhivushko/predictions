let typingTimers = [];
let sequenceTimers = [];
let burstTimer = null;

function clearAllTimers() {
    typingTimers.forEach(clearTimeout);
    typingTimers = [];
    sequenceTimers.forEach(clearTimeout);
    sequenceTimers = [];
    if (burstTimer) {
        clearTimeout(burstTimer);
        burstTimer = null;
    }
}

function getVerdict(percent) {
    if (percent >= 85) return "Почти наверняка!";
    if (percent >= 65) return "Шансы очень высокие.";
    if (percent >= 45) return "Всё 50 на 50 — зависит от вас.";
    if (percent >= 20) return "Шансы невелики, но они есть.";
    return "Звёзды говорят, что вряд ли.";
}

function triggerGlowBurst(ballStage) {
    if (!ballStage) return;
    ballStage.classList.remove('glow-burst');
    void ballStage.offsetWidth;
    ballStage.classList.add('glow-burst');
    burstTimer = setTimeout(() => {
        ballStage.classList.remove('glow-burst');
    }, 1800);
}

function changeText(newText, textElement) {
    typingTimers.forEach(clearTimeout);
    typingTimers = [];
    textElement.textContent = "";

    for (let i = 0; i < newText.length; i++) {
        const timerId = setTimeout(() => {
            textElement.textContent = newText.substring(0, i + 1);
        }, i * 50);
        typingTimers.push(timerId);
    }
}

function runSequence(phrases, finalAnswer, stepDelay, elements, onDone) {
    const { textElement, ballStage } = elements;
    clearAllTimers();
    if (ballStage) ballStage.classList.remove('glow-burst');
    textElement.classList.remove('prediction-ready');

    phrases.forEach((phrase, index) => {
        const id = setTimeout(() => {
            changeText(phrase, textElement);
        }, index * stepDelay);
        sequenceTimers.push(id);
    });

    const finalId = setTimeout(() => {
        textElement.classList.add('prediction-ready');
        changeText(finalAnswer, textElement);
        triggerGlowBurst(ballStage);
        if (onDone) onDone();
    }, phrases.length * stepDelay);
    sequenceTimers.push(finalId);
}

function initPrediction() {
    const form = document.getElementById('question-form');
    const input = document.getElementById('question-input');
    const askBtn = document.getElementById('ask-btn');
    const textElement = document.getElementById('prediction-text');
    const ballStage = document.getElementById('ball-stage');

    if (!form || !input || !askBtn || !textElement) return;

    const predictions = [
        "В этом году вас ждут новые возможности и успехи.",
        "Будьте осторожны с финансовыми решениями в ближайшие месяцы.",
        "Любовь и дружба принесут вам радость и поддержку.",
        "Ваша энергия и энтузиазм помогут вам достичь целей.",
        "Не бойтесь рисковать, это может привести к неожиданным успехам.",
        "Здоровье и благополучие будут важными аспектами вашей жизни.",
        "Ваша интуиция поможет вам принимать правильные решения.",
        "В этом году вы сможете реализовать свои творческие идеи.",
        "Будьте открыты новым знакомствам и возможностям.",
        "Семья и близкие будут источником радости и поддержки.",
        "Ваша настойчивость и трудолюбие принесут плоды.",
        "Не забывайте уделять время себе и своим увлечениям."
    ];

    const mainPhrases = [
        "Гадаем...",
        "Вскрываем тайны будущего...",
        "Открываем завесу тайны...",
        "Волшебный шар готовит предсказание...",
        "Секреты будущего раскрываются...",
        "Магический шар готовит ответ..."
    ];

    const probPhrases = [
        "Гадаем...",
        "Сверяемся со звёздами...",
        "Вычисляем вероятность...",
        "Магический шар готовит ответ..."
    ];

    const elements = { textElement, ballStage };
    const mainPrediction = predictions[Math.floor(Math.random() * predictions.length)];

    // 1. Сначала основное предсказание при загрузке
    runSequence(mainPhrases, mainPrediction, 2800, elements, () => {
        const revealDelay = mainPrediction.length * 50 + 800;
        const revealId = setTimeout(() => {
            form.classList.remove('is-hidden');
        }, revealDelay);
        sequenceTimers.push(revealId);
    });

    // 2. После показа основного предсказания — проверка вероятности события
    form.addEventListener('submit', function (event) {
        event.preventDefault();
        const query = input.value.trim();
        if (!query) {
            textElement.classList.remove('prediction-ready');
            changeText("Сначала напишите событие!", textElement);
            input.focus();
            return;
        }

        askBtn.disabled = true;
        input.disabled = true;

        const percent = Math.floor(Math.random() * 101);
        const answer = `Вероятность: ${percent}%. ${getVerdict(percent)}`;

        runSequence(probPhrases, answer, 2400, elements, () => {
            askBtn.disabled = false;
            input.disabled = false;
        });
    });
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initPrediction);
} else {
    initPrediction();
}
