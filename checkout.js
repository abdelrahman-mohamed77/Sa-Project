let discount = 0;
const shippingCost = 5;

const cartBox = document.getElementById("cartitem");
const paymentBox = document.querySelector(".payment-box");


const visaBox = document.createElement("div");
visaBox.style.display = "none";
visaBox.innerHTML = `
  <input type="text" id="cardnum" placeholder="Card Number">
  <input type="text" id="cardexp" placeholder="Expiry Date (MM/YY)">
`;
if (paymentBox) paymentBox.appendChild(visaBox);

document.querySelectorAll('input[name="payment"]').forEach((r) => {
  r.onchange = () => {
    visaBox.style.display = r.value === "Visa" ? "block" : "none";
  };
});


const getCart = () => JSON.parse(localStorage.getItem("cart")) || [];
const saveCart = (cart) => localStorage.setItem("cart", JSON.stringify(cart));


const validateVoucher = (code) => code === "BOOK10";
const calculateDiscount = (subtotal, percent) => (subtotal * percent) / 100;
const getOrderStatus = () => "Confirmed";

// 
function renderCheckout() {
  const cart = getCart();
  cartBox.innerHTML = "<h2>Order Items</h2>" + (cart.length ? "" : "<p>No items in cart.</p>");

  let subtotal = 0;

  cart.forEach((item, i) => {
    const qty = Number(item.qty) || 1;
    const price = Number(item.price) || 0;
    subtotal += qty * price;

    const row = document.createElement("div");
    row.className = "item-row";
    row.innerHTML = `
      <span>${item.title}</span>
      <span>Qty: ${qty}</span>
      <span>$${(qty * price).toFixed(2)}</span>
      <button type="button" class="minus">-</button>
      <button type="button" class="plus">+</button>
    `;

    row.querySelector(".plus").onclick = () => {
      const c = getCart();
      c[i].qty = (Number(c[i].qty) || 1) + 1;
      saveCart(c);
      renderCheckout();
    };

    row.querySelector(".minus").onclick = () => {
      const c = getCart();
      if ((Number(c[i].qty) || 1) > 1) c[i].qty -= 1;
      else c.splice(i, 1);
      saveCart(c);
      renderCheckout();
    };

    cartBox.appendChild(row);
  });

  const shipping = cart.length ? shippingCost : 0;
  const discAmount = calculateDiscount(subtotal, discount);
  const finalTotal = Math.max(0, subtotal - discAmount + shipping);

  document.getElementById("subtotal-val").textContent = "$" + subtotal.toFixed(2);
  document.getElementById("shipping-val").textContent = "$" + shipping.toFixed(2);
  document.getElementById("discount-val").textContent = "$" + discAmount.toFixed(2);
  document.getElementById("final-total-val").textContent = "$" + finalTotal.toFixed(2);

  const voucherSpan = document.querySelector("#voucherbox .total span");
  if (voucherSpan) voucherSpan.textContent = finalTotal.toFixed(2) + "$";
}

document.getElementById("applyvoucher").onclick = () => {
  const code = document.getElementById("voucher").value.trim().toUpperCase();
  discount = validateVoucher(code) ? 10 : 0;
  alert(discount ? "Voucher applied: 10% discount" : "Incorrect voucher");
  renderCheckout();
};

//place el order
function placeorder() {
  const cart = getCart();
  if (!cart.length) return alert("Your cart is empty");

  const name = document.getElementById("custname").value.trim();
  const phone = document.getElementById("custphone").value.trim();
  const address = document.getElementById("custaddress").value.trim();
  if (!name || !phone || !address) return alert("Enter your name, phone and address");

  const checkedPayment = document.querySelector('input[name="payment"]:checked');
  if (!checkedPayment) return alert("Choose a payment method");
  const payment = checkedPayment.value;

  if (payment === "Visa") {
    const cardnum = document.getElementById("cardnum").value.trim();
    const cardexp = document.getElementById("cardexp").value.trim();
    if (!cardnum || !cardexp) return alert("Enter the card number and expiry date");
  }

  const orderId = Math.floor(1000 + Math.random() * 9000);
  alert(
    `Order #${orderId} ${getOrderStatus()}!\nDate: ${new Date().toLocaleDateString()}\nTotal: ${document.getElementById("final-total-val").textContent}\nPayment: ${payment}`
  );

  localStorage.removeItem("cart");
  discount = 0;
  document.getElementById("voucher").value = "";
  renderCheckout();
}

renderCheckout();