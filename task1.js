const navbar = document.getElementById("navbar");
const hamburger = document.getElementById("hamburger");
const menuDrawer = document.getElementById("menuDrawer");
const closeMenu = document.getElementById("closeMenu");

const cartDrawer = document.getElementById("cartDrawer");
const closeCart = document.getElementById("closeCart");
const cartBtn = document.getElementById("cartBtn");
const cartBtnMobile = document.getElementById("cartBtnMobile");
const cartItemsList = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartCountMobile = document.getElementById("cartCountMobile");
const cartTotal = document.getElementById("cartTotal");

let cart = [];

// Navbar scroll effect
window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 50);
});

// Open menu
hamburger.addEventListener("click", () => {
  menuDrawer.classList.add("active");
  hamburger.setAttribute("aria-expanded", "true");
});
// Close menu
closeMenu.addEventListener("click", () => {
  menuDrawer.classList.remove("active");
  hamburger.setAttribute("aria-expanded", "false");
});

// Cart drawer open/close
cartBtn.addEventListener("click", (e) => {
  e.preventDefault();
  cartDrawer.classList.add("active");
});
cartBtnMobile.addEventListener("click", (e) => {
  e.preventDefault();
  menuDrawer.classList.remove("active");
  cartDrawer.classList.add("active");
});
closeCart.addEventListener("click", () => {
  cartDrawer.classList.remove("active");
});

// Add to cart
document.querySelectorAll(".add-to-cart").forEach(btn => {
  btn.addEventListener("click", (e) => {
    const card = e.target.closest(".product-card");
    const name = card.querySelector("h3").textContent;
    const price = parseFloat(card.querySelector(".price").textContent.replace("$",""));
    
    cart.push({ name, price });
    updateCart();
  });
});

function updateCart() {
  cartItemsList.innerHTML = "";
  let total = 0;
  
  cart.forEach(item => {
    const li = document.createElement("li");
    li.textContent = `${item.name} - $${item.price.toFixed(2)}`;
    cartItemsList.appendChild(li);
    total += item.price;
  });

  cartTotal.textContent = total.toFixed(2);
  cartCount.textContent = cart.length;
  cartCountMobile.textContent = cart.length;
}
