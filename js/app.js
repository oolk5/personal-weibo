"use strict";

const dishes = [
  {
    id: 1,
    name: "黑椒牛肉意面",
    category: "主食",
    price: 36,
    description: "黑椒牛肉粒搭配劲道意面，咸香微辣。",
    image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=900&q=82",
    fallback: "assets/images/pasta.svg"
  },
  {
    id: 2,
    name: "招牌芝士牛肉堡",
    category: "主食",
    price: 32,
    description: "手打牛肉饼、芝士、生菜与特制酱汁。",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=82",
    fallback: "assets/images/burger.svg"
  },
  {
    id: 3,
    name: "香煎牛排时蔬",
    category: "热菜",
    price: 68,
    description: "精选牛排配时令蔬菜，可选七分或全熟。",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=900&q=82",
    fallback: "assets/images/steak.svg"
  },
  {
    id: 4,
    name: "田园鸡胸沙拉",
    category: "热菜",
    price: 28,
    description: "低脂鸡胸、番茄、生菜和油醋汁。",
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=900&q=82",
    fallback: "assets/images/salad.svg"
  },
  {
    id: 5,
    name: "脆皮炸鸡块",
    category: "小吃",
    price: 22,
    description: "外酥里嫩，搭配番茄酱与椒盐。",
    image: "https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?auto=format&fit=crop&w=900&q=82",
    fallback: "assets/images/chicken.svg"
  },
  {
    id: 6,
    name: "鲜虾蒸饺",
    category: "小吃",
    price: 24,
    description: "薄皮大馅，鲜虾与蔬菜清甜多汁。",
    image: "https://images.unsplash.com/photo-1496116218417-1a781b1c416c?auto=format&fit=crop&w=900&q=82",
    fallback: "assets/images/dumpling.svg"
  },
  {
    id: 7,
    name: "冰萃柠檬茶",
    category: "饮品",
    price: 15,
    description: "清新柠檬与红茶冷萃，酸甜解腻。",
    image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=900&q=82",
    fallback: "assets/images/tea.svg"
  },
  {
    id: 8,
    name: "榛果拿铁",
    category: "饮品",
    price: 20,
    description: "浓缩咖啡、牛奶与淡淡榛果香。",
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=82",
    fallback: "assets/images/coffee.svg"
  },
  {
    id: 9,
    name: "草莓奶油蛋糕",
    category: "甜点",
    price: 26,
    description: "松软蛋糕胚配轻盈奶油与新鲜草莓。",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=82",
    fallback: "assets/images/cake.svg"
  },
  {
    id: 10,
    name: "焦糖布丁",
    category: "甜点",
    price: 18,
    description: "口感细腻顺滑，焦糖香气浓郁。",
    image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=900&q=82",
    fallback: "assets/images/pudding.svg"
  }
];

const CART_KEY = "interactiveRestaurantCart";
const categories = ["全部", ...new Set(dishes.map((dish) => dish.category))];

let activeCategory = "全部";
let cart = loadCart();
let toastTimer = null;

const categoryTabs = document.querySelector("#categoryTabs");
const menuGrid = document.querySelector("#menuGrid");
const emptyTip = document.querySelector("#emptyTip");
const cartList = document.querySelector("#cartList");
const cartEmpty = document.querySelector("#cartEmpty");
const cartCountBadge = document.querySelector("#cartCountBadge");
const headerCartCount = document.querySelector("#headerCartCount");
const totalQuantity = document.querySelector("#totalQuantity");
const totalPrice = document.querySelector("#totalPrice");
const checkoutBtn = document.querySelector("#checkoutBtn");
const cartJumpBtn = document.querySelector("#cartJumpBtn");
const cartPanel = document.querySelector("#cartPanel");
const orderModal = document.querySelector("#orderModal");
const orderPreview = document.querySelector("#orderPreview");
const orderForm = document.querySelector("#orderForm");
const toast = document.querySelector("#toast");

function loadCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(CART_KEY));
    if (!Array.isArray(saved)) return [];

    return saved.filter((item) => {
      return Number.isInteger(item.id) && Number.isInteger(item.quantity) && item.quantity > 0;
    });
  } catch (error) {
    console.warn("购物车数据读取失败，已使用空购物车。", error);
    return [];
  }
}

function saveCart() {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

function formatPrice(value) {
  return `¥${value.toFixed(2)}`;
}

function escapeHTML(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function renderCategories() {
  categoryTabs.innerHTML = categories
    .map((category) => {
      const isActive = category === activeCategory;
      return `
        <button
          class="category-tab ${isActive ? "active" : ""}"
          type="button"
          role="tab"
          aria-selected="${isActive}"
          data-category="${category}"
        >${category}</button>
      `;
    })
    .join("");
}

function renderMenu() {
  const visibleDishes = activeCategory === "全部"
    ? dishes
    : dishes.filter((dish) => dish.category === activeCategory);

  emptyTip.hidden = visibleDishes.length !== 0;

  menuGrid.innerHTML = visibleDishes
    .map((dish) => {
      return `
        <article class="dish-card">
          <div class="dish-image-wrap">
            <img
              class="dish-image"
              src="${dish.image}"
              alt="${escapeHTML(dish.name)}"
              loading="lazy"
              onerror="this.onerror=null;this.src='${dish.fallback}'"
            />
            <span class="dish-category">${dish.category}</span>
          </div>
          <div class="dish-body">
            <div class="dish-title-row">
              <h3>${escapeHTML(dish.name)}</h3>
              <span class="dish-price">¥${dish.price}</span>
            </div>
            <p class="dish-desc">${escapeHTML(dish.description)}</p>
            <button class="add-btn" type="button" data-add-id="${dish.id}">
              加入购物车
            </button>
          </div>
        </article>
      `;
    })
    .join("");
}

function getCartDetail() {
  return cart
    .map((item) => {
      const dish = dishes.find((dishItem) => dishItem.id === item.id);
      if (!dish) return null;
      return {
        ...dish,
        quantity: item.quantity,
        subtotal: dish.price * item.quantity
      };
    })
    .filter(Boolean);
}

function getCartTotals() {
  return getCartDetail().reduce(
    (result, item) => {
      result.quantity += item.quantity;
      result.price += item.subtotal;
      return result;
    },
    { quantity: 0, price: 0 }
  );
}

function renderCart() {
  const detail = getCartDetail();
  const totals = getCartTotals();
  const hasItems = detail.length > 0;

  cartEmpty.hidden = hasItems;
  cartList.hidden = !hasItems;
  checkoutBtn.disabled = !hasItems;

  cartCountBadge.textContent = `${totals.quantity} 件`;
  headerCartCount.textContent = totals.quantity;
  totalQuantity.textContent = totals.quantity;
  totalPrice.textContent = formatPrice(totals.price);

  cartList.innerHTML = detail
    .map((item) => {
      return `
        <article class="cart-item">
          <img
            src="${item.image}"
            alt="${escapeHTML(item.name)}"
            onerror="this.onerror=null;this.src='${item.fallback}'"
          />
          <div>
            <h3>${escapeHTML(item.name)}</h3>
            <span class="cart-item-price">${formatPrice(item.subtotal)}</span>
            <div class="quantity-control" aria-label="调整 ${escapeHTML(item.name)} 数量">
              <button type="button" data-change-id="${item.id}" data-change="-1" aria-label="减少数量">−</button>
              <span>${item.quantity}</span>
              <button type="button" data-change-id="${item.id}" data-change="1" aria-label="增加数量">＋</button>
            </div>
          </div>
          <button class="remove-item" type="button" data-remove-id="${item.id}" aria-label="删除 ${escapeHTML(item.name)}">×</button>
        </article>
      `;
    })
    .join("");
}

function addToCart(id) {
  const existing = cart.find((item) => item.id === id);
  const dish = dishes.find((item) => item.id === id);
  if (!dish) return;

  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ id, quantity: 1 });
  }

  saveCart();
  renderCart();
  showToast(`已加入：${dish.name}`);
}

function changeQuantity(id, delta) {
  const item = cart.find((cartItem) => cartItem.id === id);
  if (!item) return;

  item.quantity += delta;
  if (item.quantity <= 0) {
    cart = cart.filter((cartItem) => cartItem.id !== id);
  }

  saveCart();
  renderCart();
}

function removeFromCart(id) {
  const dish = dishes.find((item) => item.id === id);
  cart = cart.filter((item) => item.id !== id);
  saveCart();
  renderCart();
  showToast(dish ? `已删除：${dish.name}` : "已删除菜品");
}

function openModal() {
  const totals = getCartTotals();
  if (totals.quantity === 0) {
    showToast("请先添加菜品");
    return;
  }

  orderPreview.innerHTML = `
    <span>共 ${totals.quantity} 件菜品</span>
    <strong>应付 ${formatPrice(totals.price)}</strong>
  `;

  orderModal.hidden = false;
  document.body.style.overflow = "hidden";
  window.setTimeout(() => document.querySelector("#customerName").focus(), 80);
}

function closeModal() {
  orderModal.hidden = true;
  document.body.style.overflow = "";
  clearFormErrors();
}

function validateForm() {
  clearFormErrors();

  const nameInput = document.querySelector("#customerName");
  const phoneInput = document.querySelector("#customerPhone");
  const tableInput = document.querySelector("#tableNumber");
  let valid = true;

  if (nameInput.value.trim().length < 2) {
    setFieldError(nameInput, "联系人至少填写 2 个字符");
    valid = false;
  }

  if (!/^1\d{10}$/.test(phoneInput.value.trim())) {
    setFieldError(phoneInput, "请输入正确的 11 位手机号");
    valid = false;
  }

  if (!tableInput.value.trim()) {
    setFieldError(tableInput, "请输入桌号");
    valid = false;
  }

  return valid;
}

function setFieldError(input, message) {
  input.classList.add("field-invalid");
  const messageNode = input.parentElement.querySelector(".error-message");
  if (messageNode) messageNode.textContent = message;
}

function clearFormErrors() {
  orderForm.querySelectorAll(".field-invalid").forEach((field) => {
    field.classList.remove("field-invalid");
  });
  orderForm.querySelectorAll(".error-message").forEach((node) => {
    node.textContent = "";
  });
}

function createOrderNumber() {
  const now = new Date();
  const datePart = [
    now.getFullYear(),
    String(now.getMonth() + 1).padStart(2, "0"),
    String(now.getDate()).padStart(2, "0")
  ].join("");
  const randomPart = Math.floor(1000 + Math.random() * 9000);
  return `SG${datePart}${randomPart}`;
}

function submitOrder(event) {
  event.preventDefault();
  if (!validateForm()) return;

  const totals = getCartTotals();
  const orderNumber = createOrderNumber();
  const customerName = document.querySelector("#customerName").value.trim();
  const tableNumber = document.querySelector("#tableNumber").value.trim();
  const diningType = document.querySelector("#diningType").value;

  const confirmed = window.confirm(
    `请确认订单信息：\n` +
    `联系人：${customerName}\n` +
    `桌号：${tableNumber}\n` +
    `就餐方式：${diningType}\n` +
    `菜品数量：${totals.quantity}\n` +
    `订单金额：${formatPrice(totals.price)}`
  );

  if (!confirmed) return;

  cart = [];
  saveCart();
  renderCart();
  orderForm.reset();
  closeModal();
  window.alert(`订单提交成功！\n订单号：${orderNumber}\n本页面仅用于课程设计演示。`);
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("show"), 1800);
}

categoryTabs.addEventListener("click", (event) => {
  const button = event.target.closest("[data-category]");
  if (!button) return;

  activeCategory = button.dataset.category;
  renderCategories();
  renderMenu();
});

menuGrid.addEventListener("click", (event) => {
  const button = event.target.closest("[data-add-id]");
  if (!button) return;
  addToCart(Number(button.dataset.addId));
});

cartList.addEventListener("click", (event) => {
  const changeButton = event.target.closest("[data-change-id]");
  const removeButton = event.target.closest("[data-remove-id]");

  if (changeButton) {
    changeQuantity(
      Number(changeButton.dataset.changeId),
      Number(changeButton.dataset.change)
    );
  }

  if (removeButton) {
    removeFromCart(Number(removeButton.dataset.removeId));
  }
});

checkoutBtn.addEventListener("click", openModal);
cartJumpBtn.addEventListener("click", () => {
  cartPanel.scrollIntoView({ behavior: "smooth", block: "center" });
});

orderModal.addEventListener("click", (event) => {
  if (event.target.matches("[data-close-modal]")) closeModal();
});

orderForm.addEventListener("submit", submitOrder);

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !orderModal.hidden) closeModal();
});

renderCategories();
renderMenu();
renderCart();
