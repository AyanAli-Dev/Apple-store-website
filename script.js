// -----------------------------
// Navbar Scroll Effect
// -----------------------------
window.addEventListener('scroll', () => {
  const nav = document.querySelector('.navbar');
  if (window.scrollY > 60) {
    nav.classList.add('shadow-sm', 'bg-light');
  } else {
    nav.classList.remove('shadow-sm', 'bg-light');
  }
});

// -----------------------------
// Smooth Scroll for internal links
// -----------------------------
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    document.querySelector(this.getAttribute('href')).scrollIntoView({
      behavior: 'smooth'
    });
  });
});

// -----------------------------
// Cart System (demo version)
// -----------------------------
let cart = [];

function addToCart(name, price, img) {
  const item = { name, price, img, quantity: 1 };
  const found = cart.find(i => i.name === name);
  if (found) {
    found.quantity++;
  } else {
    cart.push(item);
  }
  updateCartUI();
  alert(`${name} added to cart!`);
}

function removeFromCart(name) {
  cart = cart.filter(item => item.name !== name);
  updateCartUI();
}

function updateCartUI() {
  const cartContainer = document.getElementById('cart-items');
  if (!cartContainer) return;

  cartContainer.innerHTML = '';
  let subtotal = 0;

  cart.forEach(item => {
    const total = item.price * item.quantity;
    subtotal += total;

    const row = document.createElement('tr');
    row.innerHTML = `
      <td>
        <div class="d-flex align-items-center">
          <img src="${item.img}" width="80" class="me-3 rounded">
          <div>
            <h6 class="fw-bold mb-0">${item.name}</h6>
            <small class="text-muted">Premium Product</small>
          </div>
        </div>
      </td>
      <td>$${item.price}</td>
      <td><input type="number" min="1" value="${item.quantity}" class="form-control w-50" onchange="changeQuantity('${item.name}', this.value)"></td>
      <td>$${total}</td>
      <td><button class="btn btn-outline-danger btn-sm" onclick="removeFromCart('${item.name}')">Remove</button></td>
    `;
    cartContainer.appendChild(row);
  });

  const totalEl = document.querySelector('.summary-box strong.fs-5');
  if (totalEl) totalEl.textContent = `$${subtotal.toFixed(2)}`;
}

function changeQuantity(name, newQty) {
  const item = cart.find(i => i.name === name);
  if (item) {
    item.quantity = parseInt(newQty);
    updateCartUI();
  }
}

// -----------------------------
// Product Buttons
// -----------------------------
document.addEventListener('DOMContentLoaded', () => {
  const buttons = document.querySelectorAll('.add-to-cart');
  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      const name = btn.getAttribute('data-name');
      const price = parseFloat(btn.getAttribute('data-price'));
      const img = btn.getAttribute('data-img');
      addToCart(name, price, img);
    });
  });
});

// -----------------------------
// Simple Fade Animations
// -----------------------------
const faders = document.querySelectorAll('.fade-in');
const appearOptions = { threshold: 0.2, rootMargin: "0px 0px -50px 0px" };

const appearOnScroll = new IntersectionObserver((entries, appearOnScroll) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('appear');
    appearOnScroll.unobserve(entry.target);
  });
}, appearOptions);

faders.forEach(fader => {
  appearOnScroll.observe(fader);
});
