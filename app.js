(() => {
  "use strict";
  const CART_KEY = "quickbite_cart_v1";
  const readCart = () => {
    try { const value = JSON.parse(localStorage.getItem(CART_KEY) || "[]"); return Array.isArray(value) ? value : []; }
    catch (_) { return []; }
  };
  let cart = readCart();
  const money = value => "Rs. " + Number(value).toLocaleString("en-PK");
  const saveCart = () => { try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch (_) {} };
  const toast = message => {
    const node = document.getElementById("toast");
    if (!node) return;
    node.textContent = message; node.classList.add("show");
    window.clearTimeout(toast.timer); toast.timer = window.setTimeout(() => node.classList.remove("show"), 2200);
  };
  const renderCart = () => {
    document.querySelectorAll(".cart-count").forEach(node => node.textContent = String(cart.reduce((sum, item) => sum + item.qty, 0)));
    const items = document.getElementById("cartItems");
    const total = document.getElementById("cartTotal");
    if (!items || !total) return;
    if (!cart.length) items.innerHTML = '<p class="empty-cart">Your basket is looking hungry. Add something delicious!</p>';
    else {
      items.innerHTML = cart.map((item, index) => `<div class="cart-line"><div><b>${escapeHtml(item.name)}</b><small>${item.qty} × ${money(item.price)}</small></div><div><b>${money(item.qty * item.price)}</b> <button class="remove-item" data-remove="${index}" aria-label="Remove ${escapeHtml(item.name)}">×</button></div></div>`).join("");
    }
    total.textContent = money(cart.reduce((sum, item) => sum + item.price * item.qty, 0));
  };
  const escapeHtml = value => String(value).replace(/[&<>"']/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
  const overlay = document.getElementById("cartOverlay");
  const openCart = () => { if (overlay) { overlay.classList.add("open"); overlay.setAttribute("aria-hidden", "false"); document.body.classList.add("no-scroll"); } };
  const closeCart = () => { if (overlay) { overlay.classList.remove("open"); overlay.setAttribute("aria-hidden", "true"); document.body.classList.remove("no-scroll"); } };
  document.querySelectorAll("[data-add]").forEach(button => button.addEventListener("click", () => {
    const name = button.dataset.add; const price = Number(button.dataset.price);
    if (!name || !Number.isFinite(price) || price <= 0) return;
    const existing = cart.find(item => item.name === name);
    if (existing) existing.qty += 1; else cart.push({name, price, qty: 1});
    saveCart(); renderCart(); toast(name + " added to your basket");
  }));
  document.querySelectorAll("[data-open-cart]").forEach(button => button.addEventListener("click", openCart));
  document.querySelectorAll(".close-cart").forEach(button => button.addEventListener("click", closeCart));
  if (overlay) overlay.addEventListener("click", event => { if (event.target === overlay) closeCart(); });
  document.addEventListener("keydown", event => { if (event.key === "Escape") closeCart(); });
  const cartItems = document.getElementById("cartItems");
  if (cartItems) cartItems.addEventListener("click", event => {
    const button = event.target.closest("[data-remove]");
    if (!button) return;
    const index = Number(button.dataset.remove);
    if (Number.isInteger(index) && index >= 0 && index < cart.length) cart.splice(index, 1);
    saveCart(); renderCart();
  });
  const checkout = document.getElementById("checkoutBtn");
  if (checkout) checkout.addEventListener("click", () => {
    if (!cart.length) { toast("Your basket is empty."); return; }
    toast("Demo only — checkout is not connected yet.");
  });
  document.querySelectorAll("[data-filter]").forEach(button => button.addEventListener("click", () => {
    document.querySelectorAll("[data-filter]").forEach(item => item.classList.toggle("active", item === button));
    const filter = button.dataset.filter;
    document.querySelectorAll(".menu-grid [data-category]").forEach(card => { card.hidden = filter !== "all" && card.dataset.category !== filter; });
  }));
  const menuToggle = document.querySelector(".menu-toggle");
  const nav = document.getElementById("mainNav");
  if (menuToggle && nav) menuToggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open"); menuToggle.setAttribute("aria-expanded", String(isOpen));
  });
  document.querySelectorAll("[data-copy]").forEach(button => button.addEventListener("click", async () => {
    const code = button.dataset.copy || "";
    try { await navigator.clipboard.writeText(code); toast("Code copied: " + code); }
    catch (_) { toast("Use this code: " + code); }
  }));
  const form = document.getElementById("contactForm");
  if (form) form.addEventListener("submit", event => {
    event.preventDefault();
    const status = document.getElementById("formStatus");
    if (!form.checkValidity()) { form.reportValidity(); if (status) status.textContent = "Please complete all fields with valid information."; return; }
    if (status) status.textContent = "Thanks! Your demo message has been received on this page.";
    form.reset();
  });
  renderCart();
})();