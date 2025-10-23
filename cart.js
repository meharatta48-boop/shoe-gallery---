// Get data from local storage
const cart = JSON.parse(localStorage.getItem("cart")) || [];
const cartContainer = document.getElementById("cartItems");
const totalPriceEl = document.getElementById("totalPrice");

function renderCart() {
  cartContainer.innerHTML = "";

  if (cart.length === 0) {
    cartContainer.innerHTML = `<p>Your cart is empty</p>`;
    totalPriceEl.textContent = 0;
    return;
  }

  let total = 0;

  cart.forEach((item) => {
    total += item.price;

    const div = document.createElement("div");
    div.classList.add("cart-item");
    div.innerHTML = `
      <img src="${item.image}" alt="${item.name}">
      <div class="item-info">
        <h3>${item.name}</h3>
        <p>Rs. ${item.price}</p>
      </div>
      <i class="ri-delete-bin-line remove-btn" data-id="${item.id}"></i>
    `;
    cartContainer.appendChild(div);
  });

  totalPriceEl.textContent = total;

  // remove item
  document.querySelectorAll(".remove-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const id = Number(e.target.dataset.id);
      const updatedCart = cart.filter((item) => item.id !== id);
      localStorage.setItem("cart", JSON.stringify(updatedCart));
      location.reload();
    });
  });
}

renderCart();

document.getElementById("checkoutBtn").addEventListener("click", () => {
  alert("Checkout Successful!");
  localStorage.removeItem("cart");
  location.reload();
});
