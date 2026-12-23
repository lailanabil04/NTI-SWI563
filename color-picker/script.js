const colors = ["red", "blue", "green", "dark"];

const palette = document.getElementById("palette");
const current = document.getElementById("current");

function applyColor(color) {
  document.body.className = color;
  current.textContent = "Current color: " + color;
}

for (let i = 0; i < colors.length; i++) {
  const color = colors[i];
  const button = document.createElement("button");
  button.textContent = color;
  button.className = color;
  button.addEventListener("click", function () {
    applyColor(color);
    localStorage.setItem("color", color);
  });
  palette.appendChild(button);
}

const saved = localStorage.getItem("color");
if (saved) {
  applyColor(saved);
}
