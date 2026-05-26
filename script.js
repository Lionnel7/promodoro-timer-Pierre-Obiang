const statusDisplay = document.getElementById('status');
const timerDisplay = document.getElementById('timer');

const startBtn = document.getElementById('start');
const pauseBtn = document.getElementById('pause');
const resetBtn = document.getElementById('reset');

let minutes = 25;        
let secondes = 0;       
let isWorkingMode = true; 
let timerId = null;       

function updateDisplay() {
    let minStr = String(minutes).padStart(2, '0');
    let secStr = String(secondes).padStart(2, '0');
    
    timerDisplay.textContent = `${minStr}:${secStr}`;
}

updateDisplay();



function countdown() {
    if (minutes === 0 && secondes === 0) {
        switchMode();
        return;
    }
    if (secondes === 0) {
        minutes--;      
        secondes = 59; 
    } 
    else {
        secondes--;
    }

    updateDisplay();
}

function startTimer() {
    if (timerId === null) {
        timerId = setInterval(countdown, 1000);
    }
}



startBtn.addEventListener('click', startTimer);



pauseBtn.addEventListener('click', () => {
    clearInterval(timerId);
    timerId = null;
});

resetBtn.addEventListener('click', () => {
    
    clearInterval(timerId);
    timerId = null;
    
    minutes = 25;
    secondes = 0;
    
    updateDisplay();
});


function switchMode() {
    isWorkingMode = !isWorkingMode;

    document.body.classList.toggle('pause-theme', !isWorkingMode);

    if (isWorkingMode) {
        minutes = 25;
        statusDisplay.textContent = "Travail";
    } else {
        minutes = 5;
        statusDisplay.textContent = "Pause";
    }

    secondes = 0;
    updateDisplay();
}


resetBtn.addEventListener('click', () => {
    clearInterval(timerId);
    timerId = null;
    
    minutes = isWorkingMode ? 25 : 5;
    secondes = 0;
    
    updateDisplay();
});
