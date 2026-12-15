
const orderList = document.getElementById("order-list");

const order = localStorage.getItem("customer-order");

if (order) {
  const data = JSON.parse(order);

  orderList.innerHTML = `
    <div class="product-card">
      <h3>Order Details</h3>
      <p>Name: ${data.name}</p>
      <p>Phone: ${data.phone}</p>
      <p>Address: ${data.address}</p>
      <p>Date: ${data.date}</p>
      <p>Status: Processing</p>
    </div>
  `;
}
