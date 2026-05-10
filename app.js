const store = {
  profile: "bulkBuilderProfile",
  foods: "bulkBuilderFoods",
  weights: "bulkBuilderWeights",
};

const quickFoods = [
  { name: "Peanut butter sandwich", calories: 420, protein: 16, carbs: 44, fat: 22, note: "Easy calories, protein, carbs, fats" },
  { name: "Greek yogurt + granola", calories: 360, protein: 25, carbs: 48, fat: 8, note: "Protein plus calcium" },
  { name: "Rice bowl with chicken", calories: 620, protein: 42, carbs: 78, fat: 14, note: "Strong post-workout meal" },
  { name: "Oatmeal with banana", calories: 410, protein: 14, carbs: 72, fat: 9, note: "Good school morning fuel" },
  { name: "Eggs and toast", calories: 390, protein: 22, carbs: 32, fat: 19, note: "Simple breakfast protein" },
  { name: "Milk smoothie", calories: 520, protein: 24, carbs: 70, fat: 16, note: "Drinkable calories" },
  { name: "Turkey avocado wrap", calories: 540, protein: 31, carbs: 48, fat: 26, note: "Balanced lunch" },
  { name: "Trail mix handful", calories: 300, protein: 8, carbs: 24, fat: 20, note: "Small volume, dense energy" },
];

const guideFoods = [
  { name: "Whole milk or fortified soy milk", why: "Calories, protein, calcium, vitamin D", use: "Add with meals or smoothies" },
  { name: "Rice, pasta, oats, potatoes", why: "Carbs help training energy and refill muscle fuel", use: "Build meals around one" },
  { name: "Eggs, chicken, turkey, fish", why: "Complete protein for muscle repair", use: "Aim for a palm-size serving" },
  { name: "Beans, lentils, hummus", why: "Protein, carbs, fiber, minerals", use: "Add to bowls, wraps, rice" },
  { name: "Peanut butter, nuts, olive oil", why: "Dense calories from mostly unsaturated fats", use: "Add small portions to meals" },
  { name: "Greek yogurt and cheese", why: "Protein plus bone-supporting nutrients", use: "Snack or meal add-on" },
  { name: "Fruit", why: "Carbs, potassium, fiber, vitamins", use: "Bananas, berries, oranges, apples" },
  { name: "Vegetables", why: "Micronutrients that help growth and recovery", use: "Do not skip them while bulking" },
];

const photoFoods = [
  { name: "Chicken rice bowl", calories: 620, protein: 42, carbs: 78, fat: 14 },
  { name: "Pasta with meat sauce", calories: 690, protein: 34, carbs: 86, fat: 22 },
  { name: "Burger and fries", calories: 920, protein: 35, carbs: 92, fat: 45 },
  { name: "Pizza slices, 2 pieces", calories: 620, protein: 28, carbs: 72, fat: 24 },
  { name: "Eggs, toast, potatoes", calories: 560, protein: 26, carbs: 55, fat: 26 },
  { name: "Greek yogurt bowl", calories: 430, protein: 30, carbs: 58, fat: 10 },
  { name: "Peanut butter banana smoothie", calories: 650, protein: 28, carbs: 82, fat: 24 },
  { name: "Turkey or chicken wrap", calories: 540, protein: 31, carbs: 48, fat: 26 },
  { name: "Steak, potatoes, vegetables", calories: 760, protein: 48, carbs: 58, fat: 36 },
  { name: "Bean and rice burrito", calories: 680, protein: 24, carbs: 104, fat: 20 },
  { name: "Oatmeal with fruit and nuts", calories: 520, protein: 17, carbs: 76, fat: 18 },
  { name: "Salmon, rice, vegetables", calories: 720, protein: 42, carbs: 62, fat: 32 },
];

const elements = {
  age: document.querySelector("#ageInput"),
  weight: document.querySelector("#weightInput"),
  unit: document.querySelector("#unitInput"),
  activity: document.querySelector("#activityInput"),
  pace: document.querySelector("#paceInput"),
  calorieGoal: document.querySelector("#calorieGoal"),
  proteinGoal: document.querySelector("#proteinGoal"),
  todayCalories: document.querySelector("#todayCalories"),
  calorieLeft: document.querySelector("#calorieLeft"),
  macroSummary: document.querySelector("#macroSummary"),
  progressStatus: document.querySelector("#progressStatus"),
  macroChart: document.querySelector("#macroChart"),
  barChart: document.querySelector("#barChart"),
  weightChart: document.querySelector("#weightChart"),
  foodForm: document.querySelector("#foodForm"),
  foodName: document.querySelector("#foodName"),
  foodCalories: document.querySelector("#foodCalories"),
  foodProtein: document.querySelector("#foodProtein"),
  foodCarbs: document.querySelector("#foodCarbs"),
  foodFat: document.querySelector("#foodFat"),
  quickFoods: document.querySelector("#quickFoods"),
  foodLog: document.querySelector("#foodLog"),
  resetDayButton: document.querySelector("#resetDayButton"),
  weightForm: document.querySelector("#weightForm"),
  weightDate: document.querySelector("#weightDate"),
  weightEntry: document.querySelector("#weightEntry"),
  foodGuide: document.querySelector("#foodGuide"),
  mealPhoto: document.querySelector("#mealPhoto"),
  mealPreview: document.querySelector("#mealPreview"),
  photoPrompt: document.querySelector("#photoPrompt"),
  photoFoodSelect: document.querySelector("#photoFoodSelect"),
  portionSelect: document.querySelector("#portionSelect"),
  photoCalories: document.querySelector("#photoCalories"),
  photoProtein: document.querySelector("#photoProtein"),
  photoCarbs: document.querySelector("#photoCarbs"),
  photoFat: document.querySelector("#photoFat"),
  addPhotoMealButton: document.querySelector("#addPhotoMealButton"),
};

let state = {
  profile: { age: 14, weight: 115, unit: "lb", activity: "moderate", pace: 250 },
  foods: [],
  weights: [],
};

function start() {
  loadState();
  fillInputs();
  setToday();
  renderQuickFoods();
  renderFoodGuide();
  renderPhotoFoodOptions();
  bindEvents();
  updatePhotoEstimate();
  render();
}

function loadState() {
  state.profile = readJson(store.profile, state.profile);
  state.foods = readJson(store.foods, []);
  state.weights = readJson(store.weights, []);
}

function readJson(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) || fallback;
  } catch (error) {
    return fallback;
  }
}

function saveState() {
  localStorage.setItem(store.profile, JSON.stringify(state.profile));
  localStorage.setItem(store.foods, JSON.stringify(state.foods));
  localStorage.setItem(store.weights, JSON.stringify(state.weights));
}

function fillInputs() {
  elements.age.value = state.profile.age;
  elements.weight.value = state.profile.weight;
  elements.unit.value = state.profile.unit;
  elements.activity.value = state.profile.activity;
  elements.pace.value = state.profile.pace;
}

function setToday() {
  elements.weightDate.value = new Date().toISOString().slice(0, 10);
}

function bindEvents() {
  [elements.age, elements.weight, elements.unit, elements.activity, elements.pace].forEach((input) => {
    input.addEventListener("change", updateProfile);
    input.addEventListener("input", updateProfile);
  });

  elements.foodForm.addEventListener("submit", addCustomFood);
  elements.weightForm.addEventListener("submit", addWeight);
  elements.resetDayButton.addEventListener("click", resetDay);
  elements.mealPhoto.addEventListener("change", previewMealPhoto);
  elements.photoFoodSelect.addEventListener("change", updatePhotoEstimate);
  elements.portionSelect.addEventListener("change", updatePhotoEstimate);
  elements.addPhotoMealButton.addEventListener("click", addPhotoMeal);
}

function updateProfile() {
  state.profile = {
    age: Number(elements.age.value) || 14,
    weight: Number(elements.weight.value) || 115,
    unit: elements.unit.value,
    activity: elements.activity.value,
    pace: Number(elements.pace.value) || 250,
  };
  saveState();
  render();
}

function getGoals() {
  const maintenanceRanges = {
    sedentary: [2000, 2400],
    moderate: [2400, 2800],
    active: [2800, 3200],
  };
  const range = maintenanceRanges[state.profile.activity] || maintenanceRanges.moderate;
  const maintenance = Math.round((range[0] + range[1]) / 2);
  const calorieGoal = maintenance + state.profile.pace;
  const pounds = state.profile.unit === "kg" ? state.profile.weight * 2.20462 : state.profile.weight;
  const proteinGoal = Math.max(52, Math.round(pounds * 0.65));

  return {
    calorieGoal,
    proteinGoal,
    carbGoal: Math.round((calorieGoal * 0.5) / 4),
    fatGoal: Math.round((calorieGoal * 0.28) / 9),
  };
}

function getTotals() {
  return state.foods.reduce(
    (totals, food) => ({
      calories: totals.calories + food.calories,
      protein: totals.protein + food.protein,
      carbs: totals.carbs + food.carbs,
      fat: totals.fat + food.fat,
    }),
    { calories: 0, protein: 0, carbs: 0, fat: 0 }
  );
}

function addCustomFood(event) {
  event.preventDefault();
  addFood({
    name: elements.foodName.value.trim(),
    calories: Number(elements.foodCalories.value),
    protein: Number(elements.foodProtein.value),
    carbs: Number(elements.foodCarbs.value),
    fat: Number(elements.foodFat.value),
  });
  elements.foodForm.reset();
}

function addFood(food) {
  if (!food.name || food.calories < 0) {
    return;
  }
  state.foods.push({ ...food, id: crypto.randomUUID() });
  saveState();
  render();
}

function removeFood(id) {
  state.foods = state.foods.filter((food) => food.id !== id);
  saveState();
  render();
}

function resetDay() {
  state.foods = [];
  saveState();
  render();
}

function addWeight(event) {
  event.preventDefault();
  const value = Number(elements.weightEntry.value);
  if (!value) {
    return;
  }
  state.weights.push({ date: elements.weightDate.value, value });
  state.weights.sort((a, b) => a.date.localeCompare(b.date));
  saveState();
  elements.weightEntry.value = "";
  render();
}

function renderQuickFoods() {
  elements.quickFoods.innerHTML = quickFoods
    .map(
      (food, index) => `
      <button class="quick-food" data-index="${index}">
        <strong>${food.name}</strong>
        <span>${food.calories} cal | ${food.protein}g protein<br>${food.note}</span>
      </button>
    `
    )
    .join("");

  elements.quickFoods.querySelectorAll("button").forEach((button) => {
    button.addEventListener("click", () => addFood(quickFoods[Number(button.dataset.index)]));
  });
}

function renderFoodGuide() {
  elements.foodGuide.innerHTML = guideFoods
    .map(
      (food) => `
      <div class="guide-item">
        <strong>${food.name}</strong>
        <span>${food.why}</span>
        <em>${food.use}</em>
      </div>
    `
    )
    .join("");
}

function renderPhotoFoodOptions() {
  elements.photoFoodSelect.innerHTML = photoFoods
    .map((food, index) => `<option value="${index}">${food.name}</option>`)
    .join("");
}

function previewMealPhoto() {
  const file = elements.mealPhoto.files[0];
  if (!file) {
    return;
  }

  const reader = new FileReader();
  reader.addEventListener("load", () => {
    elements.mealPreview.src = reader.result;
    elements.mealPreview.parentElement.classList.add("has-image");
    elements.photoPrompt.textContent = "Tap to change picture";
  });
  reader.readAsDataURL(file);
}

function getPhotoEstimate() {
  const food = photoFoods[Number(elements.photoFoodSelect.value)] || photoFoods[0];
  const portion = Number(elements.portionSelect.value) || 1;

  return {
    name: `${food.name} photo estimate`,
    calories: Math.round(food.calories * portion),
    protein: Math.round(food.protein * portion),
    carbs: Math.round(food.carbs * portion),
    fat: Math.round(food.fat * portion),
  };
}

function updatePhotoEstimate() {
  const estimate = getPhotoEstimate();
  elements.photoCalories.textContent = estimate.calories.toLocaleString();
  elements.photoProtein.textContent = `${estimate.protein}g`;
  elements.photoCarbs.textContent = `${estimate.carbs}g`;
  elements.photoFat.textContent = `${estimate.fat}g`;
}

function addPhotoMeal() {
  addFood(getPhotoEstimate());
}

function render() {
  const goals = getGoals();
  const totals = getTotals();
  const percent = Math.min(999, Math.round((totals.calories / goals.calorieGoal) * 100));
  const caloriesLeft = goals.calorieGoal - totals.calories;

  elements.calorieGoal.textContent = goals.calorieGoal.toLocaleString();
  elements.proteinGoal.textContent = goals.proteinGoal;
  elements.todayCalories.textContent = totals.calories.toLocaleString();
  elements.calorieLeft.textContent = caloriesLeft >= 0 ? `${caloriesLeft.toLocaleString()} left` : `${Math.abs(caloriesLeft).toLocaleString()} over`;
  elements.macroSummary.textContent = `${percent}% of calorie target`;
  elements.progressStatus.textContent = statusText(percent);

  renderFoodLog();
  drawMacroChart(totals);
  drawBarChart(totals, goals);
  drawWeightChart();
}

function statusText(percent) {
  if (percent === 0) return "Start logging";
  if (percent < 70) return "Keep building";
  if (percent <= 105) return "On track";
  return "Over target";
}

function renderFoodLog() {
  if (!state.foods.length) {
    elements.foodLog.innerHTML = `<div class="empty">No food logged yet. Add a food above or tap a quick food.</div>`;
    return;
  }

  elements.foodLog.innerHTML = state.foods
    .map(
      (food) => `
      <div class="log-item">
        <div>
          <strong>${escapeHtml(food.name)}</strong>
          <span>${food.calories} cal | ${food.protein}g protein | ${food.carbs}g carbs | ${food.fat}g fat</span>
        </div>
        <button data-id="${food.id}" title="Remove food">X</button>
      </div>
    `
    )
    .join("");

  elements.foodLog.querySelectorAll("button").forEach((button) => {
    button.addEventListener("click", () => removeFood(button.dataset.id));
  });
}

function drawMacroChart(totals) {
  const ctx = elements.macroChart.getContext("2d");
  const width = elements.macroChart.width;
  const height = elements.macroChart.height;
  ctx.clearRect(0, 0, width, height);

  const values = [
    { label: "Protein", value: totals.protein * 4, color: "#49d17d" },
    { label: "Carbs", value: totals.carbs * 4, color: "#5c93ff" },
    { label: "Fat", value: totals.fat * 9, color: "#f5bd4f" },
  ];
  const realTotal = values.reduce((sum, item) => sum + item.value, 0);
  const total = realTotal || 1;
  let start = -Math.PI / 2;

  values.forEach((item) => {
    const slice = (item.value / total) * Math.PI * 2;
    ctx.beginPath();
    ctx.arc(width / 2, height / 2, 100, start, start + slice);
    ctx.lineWidth = 34;
    ctx.strokeStyle = item.color;
    ctx.stroke();
    start += slice;
  });

  ctx.fillStyle = "#f6f7fb";
  ctx.font = "800 30px Segoe UI";
  ctx.textAlign = "center";
  ctx.fillText(`${Math.round(realTotal)} cal`, width / 2, height / 2 + 4);
  ctx.fillStyle = "#9aa6b6";
  ctx.font = "14px Segoe UI";
  ctx.fillText("from macros", width / 2, height / 2 + 28);
}

function drawBarChart(totals, goals) {
  const ctx = elements.barChart.getContext("2d");
  const width = elements.barChart.width;
  const height = elements.barChart.height;
  ctx.clearRect(0, 0, width, height);

  const rows = [
    ["Calories", totals.calories, goals.calorieGoal, "#49d17d"],
    ["Protein", totals.protein, goals.proteinGoal, "#5c93ff"],
    ["Carbs", totals.carbs, goals.carbGoal, "#f5bd4f"],
    ["Fat", totals.fat, goals.fatGoal, "#ff8d6b"],
  ];

  rows.forEach((row, index) => {
    const [label, value, goal, color] = row;
    const y = 36 + index * 54;
    const percent = Math.min(value / goal, 1);

    ctx.fillStyle = "#9aa6b6";
    ctx.font = "700 16px Segoe UI";
    ctx.fillText(label, 18, y);
    ctx.fillStyle = "#222b38";
    ctx.fillRect(120, y - 16, width - 160, 22);
    ctx.fillStyle = color;
    ctx.fillRect(120, y - 16, (width - 160) * percent, 22);
    ctx.fillStyle = "#f6f7fb";
    ctx.textAlign = "right";
    ctx.fillText(`${Math.round(value)} / ${goal}`, width - 18, y);
    ctx.textAlign = "left";
  });
}

function drawWeightChart() {
  const ctx = elements.weightChart.getContext("2d");
  const width = elements.weightChart.width;
  const height = elements.weightChart.height;
  ctx.clearRect(0, 0, width, height);

  ctx.fillStyle = "#9aa6b6";
  ctx.font = "16px Segoe UI";

  if (state.weights.length < 2) {
    ctx.fillText("Add at least two weigh-ins to see your trend.", 20, 48);
    return;
  }

  const values = state.weights.map((item) => item.value);
  const min = Math.min(...values) - 1;
  const max = Math.max(...values) + 1;
  const left = 48;
  const right = width - 24;
  const top = 28;
  const bottom = height - 42;

  ctx.strokeStyle = "#2a3241";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(left, top);
  ctx.lineTo(left, bottom);
  ctx.lineTo(right, bottom);
  ctx.stroke();

  ctx.strokeStyle = "#49d17d";
  ctx.lineWidth = 4;
  ctx.beginPath();

  state.weights.forEach((item, index) => {
    const x = left + ((right - left) * index) / (state.weights.length - 1);
    const y = bottom - ((item.value - min) / (max - min)) * (bottom - top);
    if (index === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  });

  ctx.stroke();

  state.weights.forEach((item, index) => {
    const x = left + ((right - left) * index) / (state.weights.length - 1);
    const y = bottom - ((item.value - min) / (max - min)) * (bottom - top);
    ctx.fillStyle = "#f6f7fb";
    ctx.beginPath();
    ctx.arc(x, y, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#9aa6b6";
    ctx.font = "13px Segoe UI";
    ctx.fillText(`${item.value}`, x - 12, y - 12);
  });
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

start();

if ("serviceWorker" in navigator && location.protocol !== "file:") {
  navigator.serviceWorker.register("service-worker.js");
}
