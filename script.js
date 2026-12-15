
const products = [
  {id:1, name:"School Bag", price:1200, old:1500, category:"Bags", image:"https://placehold.co/300x220?text=School+Bag"},
  {id:2, name:"Water Bottle", price:650, old:800, category:"Bottles", image:"https://placehold.co/300x220?text=Water+Bottle"},
  {id:3, name:"Sports Shoes", price:2500, old:3000, category:"Shoes", image:"https://placehold.co/300x220?text=Shoes"},
  {id:4, name:"Laptop", price:85000, old:95000, category:"Electronics", image:"https://placehold.co/300x220?text=Laptop"},
  {id:5, name:"Notebook Set", price:450, old:550, category:"Stationery", image:"https://placehold.co/300x220?text=Notebooks"},
  {id:6, name:"Lunch Box", price:700, old:900, category:"Kitchen", image:"https://placehold.co/300x220?text=Lunch+Box"},
  {id:7, name:"T-Shirt", price:900, old:1200, category:"Clothes", image:"https://placehold.co/300x220?text=T-Shirt"},
  {id:8, name:"Refrigerator", price:65000, old:72000, category:"Appliances", image:"https://placehold.co/300x220?text=Refrigerator"},
  {id:9, name:"School Pen Set", price:250, old:300, category:"Stationery", image:"https://placehold.co/300x220?text=Pen+Set"},
  {id:10, name:"Handbag", price:1800, old:2200, category:"Bags", image:"https://placehold.co/300x220?text=Handbag"},
  {id:11, name:"Wrist Watch", price:1500, old:2000, category:"Accessories", image:"https://placehold.co/300x220?text=Watch"},
  {id:12, name:"Electric Machine", price:3500, old:4000, category:"Appliances", image:"https://placehold.co/300x220?text=Machine"}
];

let cart = [];

function displayProducts(list = products) {
  const container = document.getElementById("product-list");

  container.innerHTML = list.map(p => `
    <div class="product-card">
      <img src="${p.image}" alt="${p.name}">
      <h3>${p.name}</h3>
      <p>Rs. ${p.price.toLocaleString()}</p>
      <del>Rs. ${p.old.toLocaleString()}</del>
      <p>${p.category}</p>
      <button onclick="addToCart(${p.id})">Add to Cart</button>
      <button onclick="details(${p.id})">Details</button>
    </div>
  `).join("");
}

function addToCart(id) {
  const product = products.find(p => p.id === id);
  const existing = cart.find(p => p.id === id);

  if (existing) {
    existing.quantity++;
  } else {
    cart.push({...product, quantity:1});
  }

  updateCart();
  alert("Product added to cart!");
}

function updateCart() {
  document.getElementById("cart-count").textContent =
    cart.reduce((sum,p) => sum + p.quantity, 0);
}

function showCart() {
  const modal = document.getElementById("cart-modal");
  modal.style.display = "flex";

  document.getElementById("cart-items").innerHTML =
    cart.length ? cart.map(p => `
      <p>${p.name} × ${p.quantity} — Rs. ${(p.price*p.quantity).toLocaleString()}
      <button onclick="removeItem(${p.id})">Remove</button></p>
    `).join("") : "<p>Your cart is empty.</p>";

  const total = cart.reduce((sum,p) => sum + p.price*p.quantity, 0);
  document.getElementById("total").textContent =
    "Total: Rs. " + total.toLocaleString();
}

function closeCart() {
  document.getElementById("cart-modal").style.display = "none";
}

function removeItem(id) {
  cart = cart.filter(p => p.id !== id);
  updateCart();
  showCart();
}

function details(id) {
  const p = products.find(item => item.id === id);
  alert(p.name + "\nPrice: Rs. " + p.price.toLocaleString() +
    "\nCategory: " + p.category);
}

function checkout() {
  if (cart.length === 0) {
    alert("Your cart is empty!");
    return;
  }

  const order = cart.map(p =>
    `${p.name} x ${p.quantity}`
  ).join("\n");

  alert("Your order:\n" + order +
    "\n\nTotal: Rs. " +
    cart.reduce((sum,p) => sum+p.price*p.quantity,0).toLocaleString());

  cart = [];
  updateCart();
  closeCart();
}

document.getElementById("search").addEventListener("input", function() {
  const query = this.value.toLowerCase();
  displayProducts(products.filter(p =>
    p.name.toLowerCase().includes(query) ||
    p.category.toLowerCase().includes(query)
  ));
});

function register() {
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;

  if (!email || !password) {
    alert("Please enter email and password.");
    return;
  }

  if (localStorage.getItem("user_" + email)) {
    alert("Account already exists. Please login.");
    return;
  }

  localStorage.setItem("user_" + email, password);
  document.getElementById("account-message").textContent =
    "Registration successful!";
}

function login() {
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;

  if (localStorage.getItem("user_" + email) === password && email) {
    document.getElementById("account-message").textContent =
      "Welcome! You are logged in.";
  } else {
    document.getElementById("account-message").textContent =
      "Invalid email or password.";
  }
}

displayProducts();
