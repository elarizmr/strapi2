let cart = [];
let total = 0;

function toggleCart() {
  document.getElementById('cartDrawer').classList.toggle('translate-x-full');
  document.getElementById('overlay').classList.toggle('hidden');
}

function addToCart(name, price, image) {
  
  const existing = cart.find(item => item.name === name && item.price === price && item.image === image);
  if (existing) {
    existing.quantity = (existing.quantity || 1) + 1;
  } else {
    cart.push({ name, price, image, quantity: 1 });
  }
  
  total = cart.reduce((sum, item) => sum + item.price * (item.quantity || 1), 0);
  document.getElementById('cart-count').innerText = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);
  renderCart();
  document.getElementById('cartDrawer').classList.remove('translate-x-full');
  document.getElementById('overlay').classList.remove('hidden');
}

function renderCart() {
  const cartItems = document.getElementById('cart-items');
  cartItems.innerHTML = "";
  cart.forEach((item, index) => {
    cartItems.innerHTML += `
      <div class="flex gap-3 items-center">
        <img src="${item.image}" class="w-16 h-16 object-cover border" alt="">
        <div class="flex-1">
          <h4 class="font-medium text-sm">${item.name}</h4>
          <div class="flex items-center gap-2 mt-1">
            <button onclick="decreaseQuantity(${index})" class="px-2 py-1 bg-gray-200 rounded">-</button>
            <span class="text-sm">${item.quantity || 1}</span>
            <button onclick="increaseQuantity(${index})" class="px-2 py-1 bg-gray-200 rounded">+</button>
            <span class="ml-2 text-gray-500 text-sm">x $${item.price}</span>
          </div>
        </div>
        <button onclick="removeFromCart(${index})" class="text-red-500 ml-2">
          <i class="ri-delete-bin-line"></i>
        </button>
      </div>
    `;
  });

function increaseQuantity(index) {
  cart[index].quantity += 1;
  total = cart.reduce((sum, item) => sum + item.price * (item.quantity || 1), 0);
  document.getElementById('cart-count').innerText = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);
  renderCart();
}
window.increaseQuantity = increaseQuantity;


function decreaseQuantity(index) {
  if (cart[index].quantity > 1) {
    cart[index].quantity -= 1;
  } else {
    cart.splice(index, 1);
  }
  total = cart.reduce((sum, item) => sum + item.price * (item.quantity || 1), 0);
  document.getElementById('cart-count').innerText = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);
  renderCart();
}
window.decreaseQuantity = decreaseQuantity;
  document.getElementById('cart-total').innerText = "$" + total.toFixed(2);
}

function removeFromCart(index) {
  
  cart.splice(index, 1);
  total = cart.reduce((sum, item) => sum + item.price * (item.quantity || 1), 0);
  document.getElementById('cart-count').innerText = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);
  renderCart();
}


const minPrice = document.getElementById('minPrice');
const maxPrice = document.getElementById('maxPrice');
const priceMinText = document.getElementById('price-min');
const priceMaxText = document.getElementById('price-max');

if (minPrice && maxPrice) {
  minPrice.addEventListener('input', () => {
    priceMinText.textContent = `$${parseInt(minPrice.value)}.00`;
  });

  maxPrice.addEventListener('input', () => {
    priceMaxText.textContent = `$${parseInt(maxPrice.value)}.00`;
  });
}


async function fetchProducts() {
  try {
    const res = await fetch("http://localhost:1337/api/product1s?populate=images");
    const data = await res.json();
    renderProducts(data.data);
  } catch (err) {
    console.error("Products fetch error:", err);
  }
}

function renderProducts(products) {
  const grid = document.querySelector("#product-grid");
  grid.innerHTML = "";

  products.forEach(product => {
    const p = product; 

  
    const img = p.images?.[0]?.url
      ? `http://localhost:1337${p.images[0].url}`
      : "https://via.placeholder.com/300";

    const hoverImg = p.images?.[1]?.url
      ? `http://localhost:1337${p.images[1].url}`
      : img;

    grid.innerHTML += `
      <div class="bg-white p-4 shadow-sm relative group overflow-hidden">
        <span class="absolute top-2 left-2 bg-red-500 text-white text-xs px-2 py-1 z-20">
          -${p.discount}%
        </span>
        <div class="relative">
          <img src="${img}" 
               class="w-full mb-4 transition-opacity duration-500 group-hover:opacity-0">
          <img src="${hoverImg}" 
               class="w-full mb-4 absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
        </div>
      
       <div class="absolute inset-0 flex items-center justify-center gap-3 
            opacity-0 group-hover:opacity-100 transition duration-500">

          <button onclick="addToCart('${p.title}', ${p.price}, '${img}')"
                  class="w-10 h-10 flex items-center justify-center rounded-full bg-white shadow 
                         hover:bg-black hover:text-white transition">
            <i class="ri-shopping-bag-line text-lg"></i>
          </button>
          <button class="w-10 h-10 flex items-center justify-center rounded-full bg-white shadow 
                         hover:bg-black hover:text-white transition">
            <i class="ri-heart-line text-lg"></i>
          </button>
          <button class="w-10 h-10 flex items-center justify-center rounded-full bg-white shadow 
                         hover:bg-black hover:text-white transition">
            <i class="ri-shuffle-line text-lg"></i>
          </button>
          <button class="w-10 h-10 flex items-center justify-center rounded-full bg-white shadow 
                         hover:bg-black hover:text-white transition">
            <i class="ri-eye-line text-lg"></i>
          </button>
        </div>
        <div class="relative z-20">
          <h4 class="font-semibold text-sm">${p.title}</h4>
          <p class="text-gray-400 line-through text-sm">$${p.oldprice || ""}</p>
          <p class="text-black font-bold">$${p.price}</p>
        </div>
      </div>
    `;
  });
}

fetchProducts();
