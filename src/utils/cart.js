const KEY = "cart";

export function getCart() {
  return JSON.parse(localStorage.getItem(KEY)) || [];
}

export function addToCart(name, price) {
  const cart = getCart();

  cart.push({ name, price });

  localStorage.setItem(KEY, JSON.stringify(cart));

  window.dispatchEvent(new Event("storage")); // 🔥 IMPORTANT

  alert(name + " added to cart ✅");
}

export function removeItem(index) {
  const cart = getCart();
  cart.splice(index, 1);
  localStorage.setItem(KEY, JSON.stringify(cart));
}