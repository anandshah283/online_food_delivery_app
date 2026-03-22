const foodItems = [
  {
    id: 1,
    name: "Chicken Biryani",
    price: 180,
    image: "images/chicken-biryani.jpg",
    description: "Delicious chicken biryani with aromatic spices."
  },
  {
    id: 2,
    name: "Paneer Biryani",
    price: 160,
    image: "images/paneer-biryani.jpg",
    description: "Soft paneer cubes cooked with basmati rice."
  },
  {
    id: 3,
    name: "Veg Biryani",
    price: 140,
    image: "images/veg-biryani.jpg",
    description: "Fresh vegetables and long grain rice."
  },
  {
    id: 4,
    name: "Hyderabadi Biryani",
    price: 220,
    image: "images/hyderabadi-biryani.jpg",
    description: "Traditional Hyderabadi spicy dum biryani."
  },
  {
    id: 5,
    name: "Egg Biryani",
    price: 150,
    image: "images/egg-biryani.jpg",
    description: "Boiled eggs blended with flavorful rice."
  },
  {
    id: 6,
    name: "Mutton Biryani",
    price: 260,
    image: "images/mutton-biryani.jpg",
    description: "Tender mutton cooked with premium basmati rice."
  }
];

const foodContainer = document.getElementById("foodContainer");
const cartItemsEl = document.getElementById("cartItems");
const cartTotalEl = document.getElementById("cartTotal");
const clearCartBtn = document.getElementById("clearCartBtn");
const checkoutBtn = document.getElementById("checkoutBtn");
const searchInput = document.getElementById("searchInput");
const logoutBtn = document.getElementById("logoutBtn");

if (localStorage.getItem("login") !== "true") {
  window.location.replace("login.html");
}

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}

function renderFoods(items = foodItems) {
  foodContainer.innerHTML = "";

  if (items.length === 0) {
    foodContainer.innerHTML = `
      <div class="col-span-full bg-white p-4 rounded shadow text-center text-gray-500">
        No food items found.
      </div>
    `;
    return;
  }

  items.forEach((item) => {
    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
      <img src="${item.image}" onerror="this.src='images/default-food.jpg'" alt="${item.name}">
      <div class="card-body">
        <h3 class="card-title">${item.name}</h3>
        <p class="card-text">${item.description}</p>
        <div class="flex items-center justify-between">
          <span class="price">₹${item.price}</span>
          <button class="bg-red-500 hover:bg-red-600 text-white px-3 py-2 rounded add-to-cart-btn" data-id="${item.id}">
            Add to Cart
          </button>
        </div>
      </div>
    `;

    foodContainer.appendChild(card);
  });

  document.querySelectorAll(".add-to-cart-btn").forEach((button) => {
    button.addEventListener("click", function () {
      const id = Number(this.getAttribute("data-id"));
      addToCart(id);
    });
  });
}

function addToCart(id) {
  const selectedItem = foodItems.find((item) => item.id === id);
  const existingItem = cart.find((item) => item.id === id);

  if (!selectedItem) return;

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({ ...selectedItem, quantity: 1 });
  }

  saveCart();
  renderCart();
}

function renderCart() {
  if (cart.length === 0) {
    cartItemsEl.innerHTML = `<p class="text-sm text-gray-500">Your cart is empty.</p>`;
    cartTotalEl.textContent = "0";
    return;
  }

  cartItemsEl.innerHTML = "";
  let total = 0;

  cart.forEach((item) => {
    total += item.price * item.quantity;

    const cartItem = document.createElement("div");
    cartItem.className = "border rounded p-3";

    cartItem.innerHTML = `
      <h4 class="font-semibold">${item.name}</h4>
      <p class="text-sm text-gray-600">₹${item.price} × ${item.quantity}</p>
      <div class="mt-2 flex gap-2 flex-wrap">
        <button class="bg-green-500 hover:bg-green-600 text-white px-2 py-1 rounded text-sm" onclick="changeQty(${item.id}, 1)">+</button>
        <button class="bg-yellow-500 hover:bg-yellow-600 text-white px-2 py-1 rounded text-sm" onclick="changeQty(${item.id}, -1)">-</button>
        <button class="bg-gray-700 hover:bg-gray-800 text-white px-2 py-1 rounded text-sm" onclick="removeItem(${item.id})">Remove</button>
      </div>
    `;

    cartItemsEl.appendChild(cartItem);
  });

  cartTotalEl.textContent = total;
}

function changeQty(id, change) {
  const item = cart.find((product) => product.id === id);
  if (!item) return;

  item.quantity += change;

  if (item.quantity <= 0) {
    cart = cart.filter((product) => product.id !== id);
  }

  saveCart();
  renderCart();
}

function removeItem(id) {
  cart = cart.filter((item) => item.id !== id);
  saveCart();
  renderCart();
}

if (clearCartBtn) {
  clearCartBtn.addEventListener("click", function () {
    cart = [];
    saveCart();
    renderCart();
  });
}

if (checkoutBtn) {
  checkoutBtn.addEventListener("click", function () {
    if (cart.length === 0) {
      alert("Your cart is empty.");
      return;
    }

    alert("Order placed successfully!");
    cart = [];
    saveCart();
    renderCart();
  });
}

if (logoutBtn) {
  logoutBtn.addEventListener("click", function () {
    localStorage.removeItem("login");
    localStorage.removeItem("cart");
    window.location.replace("login.html");
  });
}

if (searchInput) {
  searchInput.addEventListener("input", function () {
    const value = this.value.trim().toLowerCase();
    const filteredFoods = foodItems.filter((item) =>
      item.name.toLowerCase().includes(value) ||
      item.description.toLowerCase().includes(value)
    );
    renderFoods(filteredFoods);
  });
}

renderFoods();
renderCart();