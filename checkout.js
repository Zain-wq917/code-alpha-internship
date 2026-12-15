
document.getElementById("checkout-form").addEventListener("submit", function(e) {
  e.preventDefault();

  const name = document.getElementById("customer-name").value;
  const phone = document.getElementById("customer-phone").value;
  const address = document.getElementById("customer-address").value;

  const order = {
    name: name,
    phone: phone,
    address: address,
    date: new Date().toLocaleString()
  };

  localStorage.setItem("customer-order", JSON.stringify(order));

  document.getElementById("order-message").textContent =
    "Thank you " + name + "! Your order has been submitted.";

  this.reset();
});
