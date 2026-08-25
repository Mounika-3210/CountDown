let totalSeconds = 300; 
let timerInterval = null;

function updateDisplay() {
    
    let minutes = Math.floor(totalSeconds / 60);
    let seconds = totalSeconds % 60;

    let formattedMinutes = minutes;
    let formattedSeconds = seconds;

    if (minutes < 10) {
        formattedMinutes = "0" + minutes;
    }
    
    if (seconds < 10) {
        formattedSeconds = "0" + seconds;
    }
    document.getElementById("display").innerText = formattedMinutes + ":" + formattedSeconds;
    if (totalSeconds <= 0) {
        stopTimer(); 
        alert("Time is up!");
    } else {
        totalSeconds = totalSeconds - 1; 
    }
}

function startTimer() {
    if (timerInterval === null) {
        timerInterval = setInterval(updateDisplay, 1000);
    }
}

function stopTimer() {
    clearInterval(timerInterval);
    timerInterval = null;
}