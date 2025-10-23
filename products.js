// ===============================
// Import Data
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
// DOM Elements
// ===============================
const productGrid = document.getElementById("productGrid");
const categoryList = document.getElementById("categoryList");
const searchInput = document.getElementById("searchInput");
const sortSelect = document.getElementById("sortSelect");
const showCount = document.getElementById("showCount");
const prevPage = document.getElementById("prevPage");
const nextPage = document.getElementById("nextPage");
const pageInfo = document.getElementById("pageInfo");
const cartCount = document.getElementById("cartCount");
const wishCount = document.getElementById("wishCount");

let filteredData = [...data];
let currentPage = 1;

// ===============================
// Local Storage Helpers
// ===============================
const getLocal = (key) => JSON.parse(localStorage.getItem(key)) || [];
const setLocal = (key, value) =>
  localStorage.setItem(key, JSON.stringify(value));

let cart = getLocal("cart");
let wishlist = getLocal("wishlist");

// ===============================
// Update Navbar Counts
// ===============================
function updateCounts() {
  if (cartCount) cartCount.textContent = cart.length;
  if (wishCount) wishCount.textContent = wishlist.length;
}

// ===============================
// Render Products
// ===============================
function renderProducts(products) {
  productGrid.innerHTML = "";

  const limit = parseInt(showCount.value);
  const start = (currentPage - 1) * limit;
  const display = products.slice(start, start + limit);

  display.forEach((item) => {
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
        <p class="price">Rs ${item.price}</p>
      </div>

       <div class="hover-icons">
          <i class="ri-heart${inWish ? "-fill" : "-line"} wishlist-icon"
             data-id="${item.id}"
             title="Add to Wishlist"
             style="color:${inWish ? "#e74c3c" : ""}"></i>
          <i class="ri-shopping-cart${inCart ? "-fill" : "-line"} cart-icon"
             data-id="${item.id}"
             title="Add to Cart"
             style="color:${inCart ? "#e67e22" : ""}"></i>
        </div>
    `;
    productGrid.appendChild(card);
  });

  pageInfo.textContent = `Page ${currentPage} of ${Math.ceil(
    products.length / limit
  )}`;

  addActionHandlers();
  updateCounts();
}

// ===============================
// Render Category Tabs
// ===============================
function renderCategories() {
  const categories = ["All", ...new Set(data.map((p) => p.category))];
  categoryList.innerHTML = "";

  categories.forEach((cat) => {
    const li = document.createElement("li");
    li.textContent = cat;
    li.addEventListener("click", () => filterByCategory(cat));
    categoryList.appendChild(li);
  });

  categoryList.firstChild.classList.add("active");
}

// ===============================
// Category Filter
// ===============================
function filterByCategory(cat) {
  document.querySelectorAll("#categoryList li").forEach((li) => {
    li.classList.remove("active");
    if (li.textContent === cat) li.classList.add("active");
  });

  filteredData =
    cat === "All" ? [...data] : data.filter((p) => p.category === cat);
  currentPage = 1;
  renderProducts(filteredData);
}

// ===============================
// Search Filter
// ===============================
searchInput.addEventListener("input", () => {
  const value = searchInput.value.toLowerCase();
  filteredData = data.filter((p) => p.name.toLowerCase().includes(value));
  currentPage = 1;
  renderProducts(filteredData);
});

// ===============================
// Sorting
// ===============================
sortSelect.addEventListener("change", () => {
  if (sortSelect.value === "az")
    filteredData.sort((a, b) => a.name.localeCompare(b.name));
  if (sortSelect.value === "za")
    filteredData.sort((a, b) => b.name.localeCompare(a.name));
  if (sortSelect.value === "low")
    filteredData.sort((a, b) => a.price - b.price);
  if (sortSelect.value === "high")
    filteredData.sort((a, b) => b.price - a.price);

  renderProducts(filteredData);
});

// ===============================
// Show Count
// ===============================
showCount.addEventListener("change", () => {
  currentPage = 1;
  renderProducts(filteredData);
});

// ===============================
// Pagination
// ===============================
prevPage.onclick = () => {
  if (currentPage > 1) {
    currentPage--;
    renderProducts(filteredData);
  }
};

nextPage.onclick = () => {
  if (currentPage * parseInt(showCount.value) < filteredData.length) {
    currentPage++;
    renderProducts(filteredData);
  }
};

// ===============================
// Add to Cart / Wishlist
// ===============================
function addActionHandlers() {
  document.querySelectorAll(".cart-icon").forEach((icon) => {
    icon.onclick = (e) => {
      const id = Number(e.target.dataset.id);
      const product = data.find((p) => p.id === id);

      if (!cart.some((p) => p.id === id)) {
        cart.push(product);
      } else {
        cart = cart.filter((p) => p.id !== id);
      }

      setLocal("cart", cart);
      renderProducts(filteredData);
    };
  });

  document.querySelectorAll(".wishlist-icon").forEach((icon) => {
    icon.onclick = (e) => {
      const id = Number(e.target.dataset.id);
      const product = data.find((p) => p.id === id);

      if (!wishlist.some((p) => p.id === id)) {
        wishlist.push(product);
      } else {
        wishlist = wishlist.filter((p) => p.id !== id);
      }

      setLocal("wishlist", wishlist);
      renderProducts(filteredData);
    };
  });
}

// ===============================
// Initial Load
// ===============================
renderCategories();
renderProducts(filteredData);
updateCounts();
