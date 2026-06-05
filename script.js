const productGrid = document.getElementById("productGrid");
const year = document.getElementById("year");
const navMenu = document.getElementById("navMenu");
const menuBtn = document.getElementById("menuBtn");
const customForm = document.getElementById("customForm");

year.textContent = new Date().getFullYear();

function whatsappUrl(message) {
  return `https://wa.me/${BUSINESS_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

function renderWhatsappLinks() {
  const defaultMessage = `Hi ${BUSINESS_NAME}, I need same-day gift delivery in Surat. Please suggest options.`;
  document.querySelectorAll(".whatsapp-link").forEach(link => {
    link.href = whatsappUrl(defaultMessage);
  });
}

function renderProducts() {
  productGrid.innerHTML = PRODUCTS.map(product => {
    const message = `Hi ${BUSINESS_NAME}, I want to order: ${product.name}. Price: ₹${product.price}. Delivery: ${product.delivery}. Please confirm availability in Surat.`;
    return `
      <article class="product-card">
        <div class="product-image">${product.emoji}</div>
        <div class="product-info">
          <span class="pill">${product.category}</span>
          <h3>${product.name}</h3>
          <p>${product.description}</p>
          <div class="product-meta">
            <strong>₹${product.price}</strong>
            <span>${product.delivery}</span>
          </div>
          <a class="btn small" target="_blank" href="${whatsappUrl(message)}">Order on WhatsApp</a>
        </div>
      </article>
    `;
  }).join("");
}

menuBtn.addEventListener("click", () => {
  navMenu.classList.toggle("open");
});

customForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(customForm);
  const message = `Hi ${BUSINESS_NAME}, I need a custom gift in Surat.\nOccasion: ${data.get("occasion")}\nBudget: ${data.get("budget")}\nArea: ${data.get("area")}\nDelivery Time: ${data.get("time")}\nCard Message: ${data.get("message")}`;
  window.open(whatsappUrl(message), "_blank");
});

renderWhatsappLinks();
renderProducts();
