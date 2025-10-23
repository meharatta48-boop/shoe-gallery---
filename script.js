// ===============================
// Import Product Data
// ===============================
import data from "./data.js";

// ===============================
// Navbar Toggle
// ===============================
const menuToggle = document.querySelector("#menu-toggle");
const navLinks = document.querySelector("#nav-links");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("show");
  menuToggle.classList.toggle("ri-close-line");
});

// ===============================
// Image Slider Section
// ===============================
const slides = document.querySelectorAll(".slide");
const nextBtn = document.getElementById("next");
const prevBtn = document.getElementById("prev");
const dotsContainer = document.getElementById("dots");

let currentSlide = 0;

// Create dots dynamically
slides.forEach((_, i) => {
  const dot = document.createElement("button");
  if (i === 0) dot.classList.add("active");
  dotsContainer.appendChild(dot);
});

const dots = dotsContainer.querySelectorAll("button");

function showSlide(index) {
  slides.forEach((slide, i) => {
    slide.classList.toggle("active", i === index);
    dots[i].classList.toggle("active", i === index);
  });
}

function nextSlide() {
  currentSlide = (currentSlide + 1) % slides.length;
  showSlide(currentSlide);
}

function prevSlideFn() {
  currentSlide = (currentSlide - 1 + slides.length) % slides.length;
  showSlide(currentSlide);
}

nextBtn.addEventListener("click", nextSlide);
prevBtn.addEventListener("click", prevSlideFn);

dots.forEach((dot, i) => {
  dot.addEventListener("click", () => {
    currentSlide = i;
    showSlide(currentSlide);
  });
});

setInterval(nextSlide, 4000); // auto slide every 4s

// ===============================
// Product Rendering Section
// ===============================
const featuredContainer = document.querySelector("#featured");
const newArrivalContainer = document.querySelector("#newArrival");

// Filter data
const featuredProducts = data.filter((item) => item.category === "Khussa");
const newArrivalProducts = data.filter((item) => item.newArrival === true);

// ===============================
// Local Storage Helpers
// ===============================
const getLocalData = (key) => JSON.parse(localStorage.getItem(key)) || [];
const setLocalData = (key, value) =>
  localStorage.setItem(key, JSON.stringify(value));

let cart = getLocalData("cart");
let wishlist = getLocalData("wishlist");

// ===============================
// Update Navbar Counts
// ===============================
function updateCounts() {
  document.getElementById("cartCount").textContent = cart.length;
  document.getElementById("wishCount").textContent = wishlist.length;
}

// ===============================
// Render Products (Fixed)
// ===============================
function renderProducts(products, container) {
  container.innerHTML = "";

  products.forEach((item) => {
    const inCart = cart.some((p) => p.id === item.id);
    const inWish = wishlist.some((p) => p.id === item.id);

    const card = document.createElement("div");
    card.classList.add("product-card");

    card.innerHTML = `
      <div class="product-img">
        <img src="${item.image}" alt="${item.name}">
      </div>
      <div class="product-info">
        <h3>${item.name}</h3>
        <p class="price">Rs. ${item.price}</p>
      </div>
      <div class="product-actions">
        <i class="ri-heart${inWish ? "-fill" : "-line"} wishlist-icon"
           data-id="${item.id}"
           title="Add to Wishlist"
           style="color:${inWish ? "#e74c3c" : ""}"></i>

        <i class="ri-shopping-cart${inCart ? "-fill" : "-line"} cart-icon"
           data-id="${item.id}"
           title="Add to Cart"
           style="color:${inCart ? "#e74c3c" : ""}"></i>
      </div>
    `;

    container.appendChild(card);
  });

  // bind actions only for this container
  addProductActions(container);
}

// ===============================
// Product Action Handlers (Fixed)
// ===============================
function addProductActions(container) {
  // Cart toggle
  container.querySelectorAll(".cart-icon").forEach((icon) => {
    icon.addEventListener("click", (e) => {
      const id = Number(e.target.dataset.id);
      const product = data.find((p) => p.id === id);

      if (!cart.some((p) => p.id === id)) {
        cart.push(product);
      } else {
        cart = cart.filter((p) => p.id !== id);
      }

      setLocalData("cart", cart);
      updateCounts();

      e.target.className = cart.some((p) => p.id === id)
        ? "ri-shopping-cart-fill cart-icon"
        : "ri-shopping-cart-line cart-icon";

      e.target.style.color = cart.some((p) => p.id === id)
        ? "#e74c3c"
        : "#333";
    });
  });

  // Wishlist toggle
  container.querySelectorAll(".wishlist-icon").forEach((icon) => {
    icon.addEventListener("click", (e) => {
      const id = Number(e.target.dataset.id);
      const product = data.find((p) => p.id === id);

      if (!wishlist.some((p) => p.id === id)) {
        wishlist.push(product);
      } else {
        wishlist = wishlist.filter((p) => p.id !== id);
      }

      setLocalData("wishlist", wishlist);
      updateCounts();

      e.target.className = wishlist.some((p) => p.id === id)
        ? "ri-heart-fill wishlist-icon"
        : "ri-heart-line wishlist-icon";

      e.target.style.color = wishlist.some((p) => p.id === id)
        ? "#e74c3c"
        : "#333";
    });
  });
}

// ===============================
// Initial Render
// ===============================
renderProducts(featuredProducts, featuredContainer);
renderProducts(newArrivalProducts, newArrivalContainer);
updateCounts();
