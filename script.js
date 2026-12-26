const products = [
  { id: 1, name: "Wireless Headphones", description: "Clear sound for music and calls.", price: 1499, emoji: "🎧" },
  { id: 2, name: "Smart Watch", description: "A simple companion for your day.", price: 2299, emoji: "⌚" },
  { id: 3, name: "Backpack", description: "Room for your everyday essentials.", price: 999, emoji: "🎒" },
  { id: 4, name: "Coffee Mug", description: "Your favourite drink, your way.", price: 299, emoji: "☕" },
  { id: 5, name: "Desk Lamp", description: "A little extra light for your desk.", price: 799, emoji: "💡" },
  { id: 6, name: "Camera", description: "Capture moments worth remembering.", price: 4999, emoji: "📷" },
  { id: 7, name: "Sneakers", description: "Comfort for everyday adventures.", price: 1899, emoji: "👟" },
  { id: 8, name: "Plant Pot", description: "Add a touch of green to your space.", price: 399, emoji: "🪴" }
];

const grid = document.querySelector("#product-grid");
const cartPanel = document.querySelector("#cart-panel");
const overlay = document.querySelector("#overlay");
const cartItems = document.querySelector("#cart-items");
const cartCount = document.querySelector("#cart-count");
const cartTotal = document.querySelector("#cart-total");

let cart = loadCart();

function loadCart() {
  try {
    return JSON.parse(localStorage.getItem("shopeasy-cart")) || [];
  } catch {
    return [];
  }
}

function saveCart() {
  localStorage.setItem("shopeasy-cart", JSON.stringify(cart));
}

function formatPrice(amount) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency", currency: "INR", maximumFractionDigits: 0
  }).format(amount);
}

function renderProducts() {
  grid.innerHTML = products.map(product => `
    <article class="product-card">
      <div class="product-image" aria-hidden="true">${product.emoji}</div>
      <div class="product-info">
        <h3>${product.name}</h3>
        <p class="product-description">${product.description}</p>
        <div class="product-bottom">
          <span class="price">${formatPrice(product.price)}</span>
          <button class="add-button" data-add="${product.id}">Add to cart</button>
        </div>
      </div>
    </article>
  `).join("");
}

function addToCart(id) {
  const existing = cart.find(item => item.id === id);
  if (existing) existing.quantity += 1;
  else cart.push({ id, quantity: 1 });
  updateCart();
}

function changeQuantity(id, change) {
  const item = cart.find(entry => entry.id === id);
  if (!item) return;
  item.quantity += change;
  if (item.quantity <= 0) cart = cart.filter(entry => entry.id !== id);
  updateCart();
}

function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);
  updateCart();
}

function updateCart() {
  saveCart();
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  const total = cart.reduce((sum, item) => {
    const product = products.find(product => product.id === item.id);
    return sum + (product ? product.price * item.quantity : 0);
  }, 0);

  cartCount.textContent = count;
  cartTotal.textContent = formatPrice(total);

  if (cart.length === 0) {
    cartItems.innerHTML = '<p class="empty-cart">Your cart is empty. Add a product to get started!</p>';
    return;
  }

  cartItems.innerHTML = cart.map(item => {
    const product = products.find(entry => entry.id === item.id);
    if (!product) return "";
    return `
      <div class="cart-item">
        <div class="cart-item-emoji">${product.emoji}</div>
        <div>
          <h3>${product.name}</h3>
          <p>${formatPrice(product.price)} each</p>
          <div class="quantity-controls">
            <button data-change="-1" data-id="${item.id}" aria-label="Decrease ${product.name} quantity">−</button>
            <span>${item.quantity}</span>
            <button data-change="1" data-id="${item.id}" aria-label="Increase ${product.name} quantity">+</button>
          </div>
        </div>
        <button class="remove-button" data-remove="${item.id}">Remove</button>
      </div>
    `;
  }).join("");
}

function openCart() {
  cartPanel.classList.add("open");
  overlay.classList.add("open");
  cartPanel.setAttribute("aria-hidden", "false");
}

function closeCart() {
  cartPanel.classList.remove("open");
  overlay.classList.remove("open");
  cartPanel.setAttribute("aria-hidden", "true");
}

grid.addEventListener("click", event => {
  const button = event.target.closest("[data-add]");
  if (button) addToCart(Number(button.dataset.add));
});

cartItems.addEventListener("click", event => {
  const quantityButton = event.target.closest("[data-change]");
  const removeButton = event.target.closest("[data-remove]");
  if (quantityButton) changeQuantity(Number(quantityButton.dataset.id), Number(quantityButton.dataset.change));
  if (removeButton) removeFromCart(Number(removeButton.dataset.remove));
});

document.querySelector("#cart-toggle").addEventListener("click", openCart);
document.querySelector("#cart-close").addEventListener("click", closeCart);
overlay.addEventListener("click", closeCart);
document.querySelector("#checkout-button").addEventListener("click", () => {
  alert("This is a learning demo. No real order or payment has been placed.");
});

document.querySelector("#year").textContent = new Date().getFullYear();
renderProducts();
updateCart();

```javascript
// ===== LOGIN FEATURE =====

const loginToggle = document.querySelector("#login-toggle");
const loginOverlay = document.querySelector("#login-overlay");
const loginClose = document.querySelector("#login-close");
const loginForm = document.querySelector("#login-form");
const loginMessage = document.querySelector("#login-message");

let loggedInEmail = localStorage.getItem("shopeasy-user");

function updateLoginButton() {
  loginToggle.textContent = loggedInEmail ? "Logout" : "Login";
}

function openLogin() {
  loginOverlay.classList.add("open");
}

function closeLogin() {
  loginOverlay.classList.remove("open");
}

loginToggle.addEventListener("click", () => {
  if (loggedInEmail) {
    localStorage.removeItem("shopeasy-user");
    loggedInEmail = null;
    updateLoginButton();
    alert("You have logged out successfully!");
  } else {
    loginMessage.textContent = "";
    openLogin();
  }
});

loginClose.addEventListener("click", closeLogin);

loginOverlay.addEventListener("click", (event) => {
  if (event.target === loginOverlay) {
    closeLogin();
  }
});

loginForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const email = document.querySelector("#login-email").value.trim();
  const password = document.querySelector("#login-password").value;

  if (!email || password.length < 6) {
    loginMessage.textContent = "Please enter valid details.";
    return;
  }

  // Frontend demonstration only.
  loggedInEmail = email;
  localStorage.setItem("shopeasy-user", email);

  updateLoginButton();

  loginMessage.textContent =
    "Login successful! Welcome to ShopEasy.";

  loginForm.reset();

  setTimeout(() => {
    closeLogin();
    loginMessage.textContent = "";
  }, 1500);
});

updateLoginButton();
```
