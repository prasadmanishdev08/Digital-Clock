// ===== THEME TOGGLE =====
const themeToggle = document.getElementById("theme-toggle");
const savedTheme = localStorage.getItem("theme");
if (savedTheme === "dark") document.body.classList.add("dark");

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  localStorage.setItem("theme", document.body.classList.contains("dark") ? "dark" : "light");
});

// ===== TAB SWITCHING =====
const tabButtons = document.querySelectorAll(".tabs button");
const tabContents = document.querySelectorAll(".tab-content");
tabButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    tabButtons.forEach(b => b.classList.remove("active"));
    tabContents.forEach(c => c.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById(btn.dataset.tab).classList.add("active");
  });
});

// ===== CLOCK =====
const timeEl = document.getElementById("time");
const dateEl = document.getElementById("date");
const greetingEl = document.getElementById("greeting");
const formatToggle = document.getElementById("format-toggle");

function updateClock() {
  const now = new Date();
  const options = { weekday: "long", year: "numeric", month: "long", day: "numeric" };
  dateEl.textContent = now.toLocaleDateString(undefined, options);

  let hours = now.getHours();
  const minutes = String(now.getMinutes()).padStart(2, "0");
  const seconds = String(now.getSeconds()).padStart(2, "0");

  if (!formatToggle.checked) {
    // 12h format
    const ampm = hours >= 12 ? "PM" : "AM";
    hours = hours % 12 || 12;
    timeEl.textContent = `${hours}:${minutes}:${seconds} ${ampm}`;
  } else {
    // 24h format
    timeEl.textContent = `${String(hours).padStart(2, "0")}:${minutes}:${seconds}`;
  }

  if (hours < 12) greetingEl.textContent = "🌅 Good Morning!";
  else if (hours < 18) greetingEl.textContent = "🌞 Good Afternoon!";
  else greetingEl.textContent = "🌙 Good Evening!";
}
setInterval(updateClock, 1000);
updateClock();

// ===== ALARM =====
let alarmTime = null;
let alarmTimeout = null;

document.getElementById("set-alarm").addEventListener("click", () => {
  const input = document.getElementById("alarm-time").value;
  if (!input) return alert("Please set a valid time!");
  alarmTime = input;
  alert(`Alarm set for ${alarmTime}`);
});

document.getElementById("clear-alarm").addEventListener("click", () => {
  alarmTime = null;
  if (alarmTimeout) clearTimeout(alarmTimeout);
  alert("Alarm cleared");
});

setInterval(() => {
  if (alarmTime) {
    const now = new Date();
    const current = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
    if (current === alarmTime) {
      alert("⏰ Alarm ringing!");
      const sound = new Audio("https://www.soundjay.com/button/beep-07.wav");
      sound.play();
      alarmTime = null;
    }
  }
}, 1000);

// ===== STOPWATCH =====
let stopwatchInterval, stopwatchSeconds = 0;
const stopwatchDisplay = document.getElementById("stopwatch-display");

function updateStopwatch() {
  const hrs = String(Math.floor(stopwatchSeconds / 3600)).padStart(2, "0");
  const mins = String(Math.floor((stopwatchSeconds % 3600) / 60)).padStart(2, "0");
  const secs = String(stopwatchSeconds % 60).padStart(2, "0");
  stopwatchDisplay.textContent = `${hrs}:${mins}:${secs}`;
}

document.getElementById("start-stopwatch").addEventListener("click", () => {
  if (stopwatchInterval) return;
  stopwatchInterval = setInterval(() => {
    stopwatchSeconds++;
    updateStopwatch();
  }, 1000);
});

document.getElementById("pause-stopwatch").addEventListener("click", () => {
  clearInterval(stopwatchInterval);
  stopwatchInterval = null;
});

document.getElementById("reset-stopwatch").addEventListener("click", () => {
  stopwatchSeconds = 0;
  updateStopwatch();
  clearInterval(stopwatchInterval);
  stopwatchInterval = null;
});

// ===== TIMER =====
let timerInterval, timerRemaining = 0;
const timerDisplay = document.getElementById("timer-display");

function updateTimerDisplay() {
  const mins = String(Math.floor(timerRemaining / 60)).padStart(2, "0");
  const secs = String(timerRemaining % 60).padStart(2, "0");
  timerDisplay.textContent = `${mins}:${secs}`;
}

document.getElementById("start-timer").addEventListener("click", () => {
  const minutes = parseInt(document.getElementById("timer-minutes").value);
  if (!minutes && timerRemaining === 0) return alert("Enter minutes first!");
  if (timerRemaining === 0) timerRemaining = minutes * 60;

  if (timerInterval) return;
  timerInterval = setInterval(() => {
    timerRemaining--;
    updateTimerDisplay();
    if (timerRemaining <= 0) {
      clearInterval(timerInterval);
      timerInterval = null;
      alert("⏳ Timer finished!");
      const sound = new Audio("https://www.soundjay.com/button/beep-09.wav");
      sound.play();
    }
  }, 1000);
});

document.getElementById("pause-timer").addEventListener("click", () => {
  clearInterval(timerInterval);
  timerInterval = null;
});

document.getElementById("reset-timer").addEventListener("click", () => {
  clearInterval(timerInterval);
  timerInterval = null;
  timerRemaining = 0;
  updateTimerDisplay();
});

// ===== WORLD CLOCK =====
const citySelect = document.getElementById("city-select");
const addCityBtn = document.getElementById("add-city");
const worldClocksDiv = document.getElementById("world-clocks");
let worldCities = [];

function updateWorldClocks() {
  worldClocksDiv.innerHTML = "";
  worldCities.forEach(city => {
    const now = new Date().toLocaleTimeString("en-US", { timeZone: city });
    const div = document.createElement("div");
    div.className = "city-clock";
    div.innerHTML = `<span>${city}</span><span>${now}</span>`;
    worldClocksDiv.appendChild(div);
  });
}

addCityBtn.addEventListener("click", () => {
  const city = citySelect.value;
  if (!worldCities.includes(city)) {
    worldCities.push(city);
  }
  updateWorldClocks();
});

setInterval(updateWorldClocks, 1000);
