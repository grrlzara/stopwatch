let hours = 0;
let minutes = 0;
let seconds = 0;
let timer = null;
let isRunning = false;

function showTime() {
  let h = hours;
  let m = minutes;
  let s = seconds;

  // Add leading zeros
  if (h < 10) h = "0" + h;
  if (m < 10) m = "0" + m;
  if (s < 10) s = "0" + s;

  document.getElementById("display").innerText = h + ":" + m + ":" + s;
}

function startStop() {
  if (!isRunning) {
    isRunning = true;
    timer = setInterval(function () {
      seconds++;

      if (seconds == 60) {
        seconds = 0;
        minutes++;
      }
      if (minutes == 60) {
        minutes = 0;
        hours++;
      }

      showTime();
    }, 1000);
  } else {
    clearInterval(timer);
    isRunning = false;
  }
}

function reset() {
  clearInterval(timer);
  isRunning = false;
  hours = 0;
  minutes = 0;
  seconds = 0;
  showTime();
}

document.getElementById("startStop").onclick = startStop;
document.getElementById("reset").onclick = reset;
