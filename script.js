const apps = [
  { id: 1, name: "Flow Workspace", category: "Quản lý dự án", platform: "desktop", price: 499000, cover: "#ebe8ff", icon: "#695cff", mark: "F" },
  { id: 2, name: "Pixel Studio", category: "Thiết kế đồ họa", platform: "desktop", price: 899000, cover: "#ffe9ec", icon: "#ef6c87", mark: "P" },
  { id: 3, name: "Focus Day", category: "Năng suất", platform: "mobile", price: 99000, cover: "#e5f7ed", icon: "#43b77d", mark: "F" },
  { id: 4, name: "Nova VPN", category: "Bảo mật", platform: "mobile", price: 149000, cover: "#e6efff", icon: "#3e95ff", mark: "N" },
  { id: 5, name: "CodePilot", category: "Lập trình", platform: "desktop", price: 1299000, cover: "#e9edf5", icon: "#27324c", mark: "</>" },
  { id: 6, name: "FitTrack", category: "Sức khỏe", platform: "mobile", price: 79000, cover: "#fff0dc", icon: "#ee9c45", mark: "♥" },
  { id: 7, name: "Cloud Vault", category: "Lưu trữ", platform: "desktop", price: 399000, cover: "#def5ff", icon: "#25a5d6", mark: "C" },
  { id: 8, name: "Note AI", category: "Trí tuệ nhân tạo", platform: "mobile", price: 199000, cover: "#eee7ff", icon: "#865fdb", mark: "AI" }
];

const cart = [];
const grid = document.querySelector("#appGrid");

function formatPrice(price) {
  return new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency: "VND",
    maximumFractionDigits: 0
  }).format(price);
}

function renderApps(platform = "all") {
  const visible = platform === "all" ? apps : apps.filter(app => app.platform === platform);
  grid.innerHTML = visible.map(app => `
    <article class="app-card">
      <div class="app-cover" style="--cover:${app.cover};--icon:${app.icon}">
        <span class="platform-badge">${app.platform === "desktop" ? "WINDOWS · MAC" : "ANDROID · IOS"}</span>
        <div class="app-icon">${app.mark}</div>
      </div>
      <div class="app-info">
        <span class="app-category">${app.category}</span>
        <h3 class="app-name">${app.name}</h3>
        <div class="app-bottom">
          <span class="price">${formatPrice(app.price)}</span>
          <button class="add-button" type="button" data-id="${app.id}" aria-label="Thêm ${app.name} vào giỏ">+</button>
        </div>
      </div>
    </article>
  `).join("");
}

function renderCart() {
  const items = document.querySelector("#cartItems");
  const count = document.querySelector("#cartCount");
  const total = document.querySelector("#cartTotal");
  count.textContent = cart.length;

  if (!cart.length) {
    items.innerHTML = `<p class="empty-cart">Giỏ hàng của bạn đang trống</p>`;
  } else {
    items.innerHTML = cart.map((app, index) => `
      <div class="cart-item">
        <div class="cart-thumb" style="background:${app.icon}">${app.mark}</div>
        <div>
          <div class="cart-name">${app.name}</div>
          <div class="cart-price">${formatPrice(app.price)}</div>
        </div>
        <button class="remove-item" type="button" data-index="${index}" aria-label="Xóa sản phẩm">×</button>
      </div>
    `).join("");
  }

  total.textContent = formatPrice(cart.reduce((sum, app) => sum + app.price, 0));
}

function openCart() {
  document.querySelector("#cartPanel").classList.add("open");
  document.querySelector("#overlay").classList.add("open");
  document.querySelector("#cartPanel").setAttribute("aria-hidden", "false");
}

function closeCart() {
  document.querySelector("#cartPanel").classList.remove("open");
  document.querySelector("#overlay").classList.remove("open");
  document.querySelector("#cartPanel").setAttribute("aria-hidden", "true");
}

document.querySelectorAll(".filter").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    renderApps(button.dataset.platform);
  });
});

grid.addEventListener("click", event => {
  const button = event.target.closest(".add-button");
  if (!button) return;
  cart.push(apps.find(app => app.id === Number(button.dataset.id)));
  renderCart();
  openCart();
});

document.querySelector("#cartItems").addEventListener("click", event => {
  const button = event.target.closest(".remove-item");
  if (!button) return;
  cart.splice(Number(button.dataset.index), 1);
  renderCart();
});

document.querySelector("#cartButton").addEventListener("click", openCart);
document.querySelector("#closeCart").addEventListener("click", closeCart);
document.querySelector("#overlay").addEventListener("click", closeCart);
document.querySelector("#checkoutButton").addEventListener("click", () => {
  if (!cart.length) {
    alert("Giỏ hàng đang trống.");
    return;
  }
  alert("Cảm ơn bạn đã đặt hàng! Đây là trang bán ứng dụng demo.");
  cart.length = 0;
  renderCart();
  closeCart();
});
document.querySelector("#planButton").addEventListener("click", () => {
  alert("Bạn đã chọn gói hội viên AppNova.");
});

renderApps();
renderCart();
