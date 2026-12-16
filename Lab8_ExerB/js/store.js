// Shopping cart state array
let cart = [];

// DOM element references
const cartBadge = document.getElementById("cart-badge");
const cartItemsList = document.getElementById("cart-items-list");
const cartTotal = document.getElementById("cart-total");
const toastMessage = document.getElementById("toast-message");
const cartToastEl = document.getElementById("cartToast");
const clearCartBtn = document.getElementById("clear-cart-btn");
const contactForm = document.getElementById("contact-form");

// Initialize Bootstrap Toast instance
const cartToast = new bootstrap.Toast(cartToastEl);

// Update Cart Modal list, total price, and navbar counter badge
function renderCart() {
  cartBadge.textContent = cart.length;
  cartItemsList.innerHTML = "";

  if (cart.length === 0) {
    cartItemsList.innerHTML = '<li class="list-group-item text-muted">Your cart is currently empty.</li>';
    cartTotal.textContent = "RM 0.00";
    return;
  }

  let total = 0;

  cart.forEach(function (item, index) {
    total += item.price;
    const li = document.createElement("li");
    li.className = "list-group-item d-flex justify-content-between align-items-center";
    li.innerHTML = `
      <span>${index + 1}. ${item.name}</span>
      <span class="fw-semibold">RM ${item.price.toFixed(2)}</span>
    `;
    cartItemsList.appendChild(li);
  });

  cartTotal.textContent = "RM " + total.toFixed(2);
}

// Attach click listeners to all "Add to Cart" buttons
document.querySelectorAll(".add-to-cart-btn").forEach(function (button) {
  button.addEventListener("click", function () {
    const productName = this.getAttribute("data-name");
    const productPrice = parseFloat(this.getAttribute("data-price"));

    cart.push({ name: productName, price: productPrice });
    renderCart();

    // Show toast confirmation
    toastMessage.textContent = productName + " added to your cart!";
    cartToast.show();
  });
});

// Clear Cart button inside Modal
clearCartBtn.addEventListener("click", function () {
  cart = [];
  renderCart();
});

// Highlight active nav link on click
document.querySelectorAll(".navbar-nav .nav-link").forEach(function (link) {
  link.addEventListener("click", function () {
    document.querySelectorAll(".navbar-nav .nav-link").forEach(function (nav) {
      nav.classList.remove("active");
    });
    this.classList.add("active");
  });
});

// Contact form submission feedback
contactForm.addEventListener("submit", function (event) {
  event.preventDefault();
  alert("Thank you for contacting TechZone Gadget Store!");
  contactForm.reset();
});