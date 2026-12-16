// ДЗ1 (Lec4): вивід картини із зірочок за допомогою циклу
let stars = "";
for (let i = 0; i < 100; i++) {
  stars += "*";
}
console.log(stars);

// ДЗ2 (Lec4): таймер на 10 секунд через цикл while та Date (без setTimeout / setInterval)
function runCountdownTimer(seconds = 10) {
  const startMs = Date.now();
  const endMs = startMs + seconds * 1000;
  let nextSecondToLog = seconds;

  console.log(`Timer started: ${seconds}s`);

  while (Date.now() < endMs) {
    const remainingSec = Math.ceil((endMs - Date.now()) / 1000);
    if (remainingSec < nextSecondToLog && remainingSec > 0) {
      console.log(`Remaining: ${remainingSec}s`);
      nextSecondToLog = remainingSec;
    }
  }

  console.log("Remaining: 0s — Time is up!");
}

runCountdownTimer(10);