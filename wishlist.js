document.addEventListener("DOMContentLoaded", () => {
  const wishlistContainer = document.getElementById("wishlistItems");
  const wishlistCount = document.getElementById("wishlistCount");
  const clearBtn = document.getElementById("clearWishlistBtn");

  let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  function saveData(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  }

  // Render Wishlist Items
  function renderWishlist() {
    wishlistContainer.innerHTML = "";

    if (wishlist.length === 0) {
      wishlistContainer.innerHTML = `<p class="empty">Your wishlist is empty</p>`;
      wishlistCount.textContent = 0;
      return;
    }

    wishlist.forEach((item) => {
      const inCart = cart.some((p) => p.id === item.id);

      const div = document.createElement("div");
      div.classList.add("wish-item");
      div.innerHTML = `
        <img src="${item.image}" alt="${item.name}">
        <div class="item-info">
          <h3>${item.name}</h3>
          <p>Rs. ${item.price}</p>
        </div>
        <div class="actions">
          <i class="ri-shopping-cart${inCart ? "-fill" : "-line"} add-cart" 
            data-id="${item.id}" 
            title="${inCart ? "Added to cart" : "Add to cart"}"
            style="color:${inCart ? "red" : "#333"}"></i>
          <i class="ri-delete-bin-line remove-wish" 
            data-id="${item.id}" 
            title="Remove from wishlist"></i>
        </div>
      `;
      wishlistContainer.appendChild(div);
    });

    wishlistCount.textContent = wishlist.length;
    attachEventListeners();
  }

  // Attach Action Buttons
  function attachEventListeners() {
    // Add/Remove from Cart
    document.querySelectorAll(".add-cart").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const id = Number(e.target.dataset.id);
        const product = wishlist.find((p) => p.id === id);

        if (!cart.some((p) => p.id === id)) {
          cart.push(product);
          saveData("cart", cart);
          e.target.className = "ri-shopping-cart-fill add-cart";
        
        } else {
          cart = cart.filter((p) => p.id !== id);
          saveData("cart", cart);
          e.target.className = "ri-shopping-cart-line add-cart";
          e.target.style.color = "#333";
          e.target.title = "Add to cart";
        }
      });
    });

    // Remove from Wishlist
    document.querySelectorAll(".remove-wish").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const id = Number(e.target.dataset.id);
        wishlist = wishlist.filter((item) => item.id !== id);
        saveData("wishlist", wishlist);
        renderWishlist();
      });
    });
  }

  // Clear Wishlist
  clearBtn.addEventListener("click", () => {
    if (confirm("Are you sure you want to clear your wishlist?")) {
      wishlist = [];
      saveData("wishlist", wishlist);
      renderWishlist();
    }
  });

  renderWishlist();
});
