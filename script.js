/* AUTO LOGIN */
const savedUser = localStorage.getItem("user");
if (savedUser) showDashboard(savedUser);

/* LOGIN */
function login() {
    const name = document.getElementById("username").value;
    if (!name) return alert("Please enter your name");

    localStorage.setItem("user", name);
    showDashboard(name);
}

function showDashboard(name) {
    document.getElementById("loginPage").style.display = "none";
    document.getElementById("dashboardPage").style.display = "block";
    document.getElementById("welcomeText").innerText = `Welcome, ${name}`;
}

/* LOGOUT */
function logout() {
    localStorage.removeItem("user");
    location.reload();
}

/* BMI CALCULATION */
function calculateBMI() {
    const w = document.getElementById("weight").value;
    const h = document.getElementById("height").value / 100;

    if (!w || !h) return alert("Enter weight and height");

    const bmi = (w / (h * h)).toFixed(2);
    let status =
        bmi < 18.5 ? "Underweight" :
        bmi < 25 ? "Normal" :
        bmi < 30 ? "Overweight" :
        "Obese";

    document.getElementById("bmiResult").innerText =
        `BMI: ${bmi} (${status})`;
}

/* HEALTH ANALYSIS */
function analyzeHealth() {
    const steps = +get("steps");
    const water = +get("water");
    const sleep = +get("sleep");
    const stress = get("stress");

    let score = 0;

    score += steps >= 8000 ? 30 : steps >= 4000 ? 20 : 10;
    score += water >= 3 ? 25 : water >= 2 ? 15 : 5;
    score += sleep >= 7 ? 25 : sleep >= 5 ? 15 : 5;
    score += stress === "low" ? 20 : stress === "medium" ? 10 : 0;

    updateScore(score);
    generateSuggestions(steps, water, sleep, stress);
}

/* UPDATE SCORE */
function updateScore(score) {
    document.getElementById("scoreCircle").innerText = score;

    let status =
        score >= 80 ? "Excellent Lifestyle 🌟" :
        score >= 60 ? "Healthy 👍" :
        score >= 40 ? "Needs Improvement ⚠️" :
        "Unhealthy ❌";

    document.getElementById("healthStatus").innerText = status;
}

/* SUGGESTIONS */
function generateSuggestions(steps, water, sleep, stress) {
    const list = document.getElementById("suggestions");
    list.innerHTML = "";

    if (steps < 8000) add(list, "Increase daily walking");
    if (water < 3) add(list, "Drink more water");
    if (sleep < 7) add(list, "Improve sleep duration");
    if (stress === "high") add(list, "Practice stress management");

    if (!list.innerHTML)
        add(list, "Great job! Maintain your routine 💪");
}

/* REMINDERS */
function showWaterReminder() {
    alert("💧 Reminder: Drink a glass of water now!");
}

function showWalkReminder() {
    alert("🚶 Reminder: Take a short walk and stay active!");
}

function showSleepReminder() {
    alert("😴 Reminder: Sleep early for better health!");
}

/* THEME */
function toggleTheme() {
    document.body.classList.toggle("dark");
}

/* HELPERS */
function get(id) {
    return document.getElementById(id).value || 0;
}

function add(list, text) {
    const li = document.createElement("li");
    li.innerText = text;
    list.appendChild(li);
}
