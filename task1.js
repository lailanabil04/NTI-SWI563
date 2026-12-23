// ===== DATA =====
const images = [
  "https://images.unsplash.com/photo-1505740420928-5e560c06d30e",
  "https://images.unsplash.com/photo-1506157786151-b8491531f063",
  "https://images.unsplash.com/photo-1523275335684-37898b6baf30",
];
const products = [
  "Wireless Headphones",
  "Bluetooth Speaker",
  "Smart Watch",
  "Wireless Mouse",
  "Mechanical Keyboard",
  "USB-C Charger",
];

const state = {
  likes: 0,
  favorite: false,
  imageIndex: 0,
  query: "",
  searchFocused: false,
  searchChanged: false,
  cart: 0,
  viewport: "",
  confirmation: "",
};

// ===== ELEMENTS =====
const mainImage = document.getElementById("main-image");
const gallery = document.getElementById("gallery");
const likesCount = document.getElementById("likes-count");
const likeBtn = document.getElementById("like-btn");
const resetBtn = document.getElementById("reset-btn");
const favoriteBtn = document.getElementById("favorite-btn");
const cartCount = document.getElementById("cart-count");
const searchInput = document.getElementById("search-input");
const searchPreview = document.getElementById("search-preview");
const searchStatus = document.getElementById("search-status");
const productList = document.getElementById("product-list");
const inquiryForm = document.getElementById("inquiry-form");
const confirmation = document.getElementById("confirmation");
const viewportSize = document.getElementById("viewport-size");

// ===== RENDER =====
function getResults() {
  const q = state.query.trim().toLowerCase();
  return products.filter(function (p) {
    return p.toLowerCase().includes(q);
  });
}

function render() {
  // likes
  likesCount.textContent = state.likes;
  resetBtn.disabled = state.likes === 0;

  // favorite
  favoriteBtn.textContent = state.favorite
    ? "Remove from Favorites"
    : "Add to Favorites";

  // gallery
  mainImage.src = images[state.imageIndex];

  // search
  const results = getResults();
  searchPreview.textContent = state.query
    ? "Preview: " + state.query
    : state.searchFocused
      ? "Start typing to search..."
      : "";
  searchStatus.textContent =
    results.length + " result" + (results.length === 1 ? "" : "s") + " found" +
    (state.searchChanged ? " (search updated)" : "");

  productList.innerHTML = "";
  results.forEach(function (name) {
    const li = document.createElement("li");
    li.textContent = name + " ";
    const btn = document.createElement("button");
    btn.textContent = "Add";
    btn.dataset.product = name;
    li.appendChild(btn);
    productList.appendChild(li);
  });

  // cart, viewport, confirmation
  cartCount.textContent = state.cart;
  viewportSize.textContent = state.viewport;
  confirmation.textContent = state.confirmation;
}

// ===== EVENTS =====
likeBtn.addEventListener("click", function () {
  state.likes++;
  render();
});

resetBtn.addEventListener("click", function () {
  state.likes = 0;
  render();
});

favoriteBtn.addEventListener("click", function () {
  state.favorite = !state.favorite;
  render();
});

gallery.addEventListener("click", function (e) {
  const btn = e.target.closest("button[data-image-index]");
  if (!btn) return;
  state.imageIndex = Number(btn.dataset.imageIndex);
  render();
});

document.addEventListener("keydown", function (e) {
  const tag = e.target.tagName;
  if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
  if (e.key === "ArrowRight") {
    state.imageIndex = (state.imageIndex + 1) % images.length;
    render();
  } else if (e.key === "ArrowLeft") {
    state.imageIndex = (state.imageIndex - 1 + images.length) % images.length;
    render();
  }
});

function updateViewport() {
  state.viewport = "Viewport: " + window.innerWidth + " x " + window.innerHeight;
  render();
}
window.addEventListener("resize", updateViewport);

searchInput.addEventListener("input", function () {
  state.query = searchInput.value;
  state.searchChanged = false;
  render();
});

searchInput.addEventListener("change", function () {
  state.searchChanged = true;
  render();
});

searchInput.addEventListener("focus", function () {
  state.searchFocused = true;
  render();
});

searchInput.addEventListener("blur", function () {
  state.searchFocused = false;
  render();
});

// one listener on the fixed container (Event Delegation)
productList.addEventListener("click", function (e) {
  if (e.target.dataset.product === undefined) return;
  state.cart++;
  render();
});

inquiryForm.addEventListener("submit", function (e) {
  e.preventDefault();
  const name = inquiryForm.elements["name"].value.trim();
  state.confirmation = "Thank you, " + (name || "customer") + "! Your inquiry was sent.";
  inquiryForm.reset();
  render();
});

// ===== FIRST RENDER =====
updateViewport();
