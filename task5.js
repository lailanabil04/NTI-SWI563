const profile = {
  name: "Laila Nabil",
  goal: "Become a front-end developer",
};

const courses = [
  { title: "HTML and CSS", hours: 12 },
  { title: "JavaScript Basics", hours: 20 },
  { title: "Git and GitHub", hours: 6 },
  { title: "TypeScript", hours: 15 },
  { title: "React", hours: 25 },
];

const FOCUS_KEY = "focusMode";

const titleEl = document.getElementById("title");
const goalEl = document.getElementById("goal");
const counterEl = document.getElementById("counter");
const listEl = document.getElementById("course-list");
const focusBtn = document.getElementById("focus-btn");

document.title = profile.name;
titleEl.textContent = profile.name;
goalEl.textContent = "Goal: " + profile.goal;

function updateCounter() {
  const done = listEl.querySelectorAll("li.done").length;
  counterEl.textContent = done + " of " + courses.length + " completed";
}

courses.forEach(function (course) {
  const li = document.createElement("li");
  li.textContent = course.title + " - " + course.hours + " hours";
  li.addEventListener("click", function () {
    li.classList.toggle("done");
    updateCounter();
  });
  listEl.appendChild(li);
});
updateCounter();

function applyFocus(on) {
  document.body.classList.toggle("focus", on);
  focusBtn.textContent = on ? "Exit focus mode" : "Focus mode";
}

applyFocus(localStorage.getItem(FOCUS_KEY) === "true");

focusBtn.addEventListener("click", function () {
  const on = !document.body.classList.contains("focus");
  applyFocus(on);
  localStorage.setItem(FOCUS_KEY, String(on));
});
