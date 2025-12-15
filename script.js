let timerInterval;
let seconds = 0;
let isRunning = false;

const charCountInput = document.getElementById('charCount');
const timerDisplay = document.getElementById('timer');
const startBtn = document.getElementById('startBtn');
const stopBtn = document.getElementById('stopBtn');
const speedValueDisplay = document.getElementById('speedValue');

function formatTime(totalSeconds) {
    const m = Math.floor(totalSeconds / 60);
    const s = totalSeconds % 60;
    return `${m}分${s}秒`;
}

function updateTimer() {
    seconds++;
    timerDisplay.textContent = formatTime(seconds);
    calculateSpeed();
}

function startTimer() {
    if (isRunning) return;

    // Check input before starting to ensure valid calculation
    const charCount = parseInt(charCountInput.value, 10);
    if (!charCountInput.value || isNaN(charCount) || charCount <= 0) {
        alert("文字数を入力してください。");
        charCountInput.focus();
        return;
    }

    seconds = 0;
    timerDisplay.textContent = formatTime(seconds);
    speedValueDisplay.textContent = "---";

    isRunning = true;
    startBtn.disabled = true;
    stopBtn.disabled = false;
    charCountInput.disabled = true;

    timerInterval = setInterval(updateTimer, 1000);
}

function stopTimer() {
    if (!isRunning) return;

    clearInterval(timerInterval);
    isRunning = false;
    startBtn.disabled = false;
    stopBtn.disabled = true;
    charCountInput.disabled = false;

    calculateSpeed();
}

function calculateSpeed() {
    const charCount = parseInt(charCountInput.value, 10);

    if (isNaN(charCount) || charCount <= 0) {
        speedValueDisplay.textContent = "---";
        return;
    }

    if (seconds === 0) {
        speedValueDisplay.textContent = "---";
        return;
    }

    // Formula: (Chars / Seconds) * 60
    const speed = Math.round((charCount / seconds) * 60);
    speedValueDisplay.textContent = speed;
}

startBtn.addEventListener('click', startTimer);
stopBtn.addEventListener('click', stopTimer);
