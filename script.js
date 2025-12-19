// PRODUCT DATA (JSON)
const products = [
  { id: 1, name: "Apple", price: 50 },
  { id: 2, name: "Orange", price: 40 },
  { id: 3, name: "Banana", price: 20 }
];

// LOAD PRODUCTS
const productList = document.getElementById("productList");


  products.forEach(p => {
    productList.innerHTML += `
      <div class="product">
        <h4>${p.name}</h4>
        <p>₹${p.price}</p>
        <button onclick="addToCart(${p.id})">Add to Cart</button>
      </div>
    `;
  });


// GET CART FROM localStorage
function getCart() {
  return JSON.parse(localStorage.getItem("cart")) || [];
}

// ADD TO CART
function addToCart(id) {
  let cart = getCart();
  const product = products.find(p => p.id === id);
  const existing = cart.find(item => item.id === id);

  if (existing) {
    existing.qty++;
  } else {
    cart.push({ ...product, qty: 1 });
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
}

// UPDATE CART COUNT (TOTAL QTY)
function updateCartCount() {
  const cart = getCart();
  const count = cart.reduce((sum, item) => sum + item.qty, 0);
  const el = document.getElementById("cartCount");
  if (el) el.innerText = count;
}

// GO TO CART PAGE
function goToCart() {
  window.location.href = "cart.html";
}

// INIT
updateCartCount();
