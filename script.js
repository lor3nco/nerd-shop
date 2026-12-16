// ==========================================
// ТОВАРЫ
// ==========================================
const products = [
  {
    id: 1,
    name: "32 золотые морковки",
    sub: "Еда",
    cat: "food",
    price: 2,
    count: 32,
    img: "assets/golden-carrot.png"
  },
  {
    id: 2,
    name: "1 тотем",
    sub: "Артефакты",
    cat: "artifacts",
    price: 2,
    count: "",
    img: "assets/totem.png"
  },
  {
    id: 3,
    name: "64 изумруда",
    sub: "Ресурсы",
    cat: "resources",
    price: 5,
    count: 64,
    img: "assets/emerald.png"
  },
  {
    id: 4,
    name: "64 золота",
    sub: "Ресурсы",
    cat: "resources",
    price: 5,
    count: 64,
    img: "assets/gold-ingot.png"
  },
  {
    id: 5,
    name: "64 бревна",
    sub: "Блоки",
    cat: "blocks",
    price: 5,
    count: 64,
    img: "assets/oak-log.png"
  },
  {
    id: 6,
    name: "Починка",
    sub: "Артефакты",
    cat: "artifacts",
    price: 5,
    count: "",
    img: "assets/enchanted-book.gif"
  },
  {
    id: 7,
    name: "64 железа",
    sub: "Ресурсы",
    cat: "resources",
    price: 3,
    count: 64,
    img: "assets/iron-ingot.png"
  },
  {
    id: 8,
    name: "Шёлковое касание",
    sub: "Артефакты",
    cat: "artifacts",
    price: 3,
    count: "",
    img: "assets/enchanted-book.gif"
  },
  {
    id: 9,
    name: "Удача 3",
    sub: "Артефакты",
    cat: "artifacts",
    price: 5,
    count: "",
    img: "assets/enchanted-book.gif"
  },
  {
    id: 10,
    name: "Защита 4",
    sub: "Артефакты",
    cat: "artifacts",
    price: 5,
    count: "",
    img: "assets/enchanted-book.gif"
  },
  {
    id: 11,
    name: "Шипы 3",
    sub: "Артефакты",
    cat: "artifacts",
    price: 5,
    count: "",
    img: "assets/enchanted-book.gif"
  },
  {
    id: 12,
    name: "Кузнечный шаблон",
    sub: "Артефакты",
    cat: "artifacts",
    price: 5,
    count: "",
    img: "assets/netherite-upgrade.png"
  },
  {
    id: 13,
    name: "64 жаренной свинины",
    sub: "Еда",
    cat: "food",
    price: 1,
    count: "64",
    img: "assets/fried-pork.png"
  },
  {
    id: 14,
    name: "64 кожи",
    sub: "Ресурсы",
    cat: "resources",
    price: 5,
    count: "64",
    img: "assets/leather.png"
  },
  {
    id: 15,
    name: "64 пузырька опыта",
    sub: "Артефакты",
    cat: "artifacts",
    price: 10,
    count: "64",
    img: "assets/bottle-enchanting.png"
  },
  {
    id: 16,
    name: "Элитры",
    sub: "Артефакты",
    cat: "artifacts",
    price: 100,
    count: "",
    img: "assets/elytra.png"
  },
  {
    id: 17,
    name: "64 фейерверка",
    sub: "Артефакты",
    cat: "artifacts",
    price: 5,
    count: "64",
    img: "assets/feerverk.png"
  }
];

// ==========================================
// СОСТОЯНИЕ
// ==========================================
const MAX_QTY = 64;
const CART_STORAGE_KEY = "nerd-shop-cart";
const COMMENT_MAX = 240;

let cart = [];
let curCat = "all";

// ==========================================
// СОХРАНЕНИЕ КОРЗИНЫ
// ==========================================
function saveCart() {
  try {
    localStorage.setItem(
      CART_STORAGE_KEY,
      JSON.stringify(cart.map(item => ({ id: item.id, q: item.q })))
    );
  } catch (e) {
    // localStorage может быть недоступен — просто пропускаем
  }
}

function loadCart() {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return;

    const data = JSON.parse(raw);
    if (!Array.isArray(data)) return;

    cart = data
      .map(entry => {
        const product = products.find(p => p.id === entry.id);
        const qty = Math.min(MAX_QTY, Math.max(1, parseInt(entry.q, 10) || 0));
        return product && qty ? { ...product, q: qty } : null;
      })
      .filter(Boolean);
  } catch (e) {
    cart = [];
  }
}

function clampQty(value) {
  const n = parseInt(value, 10);
  if (!Number.isFinite(n)) return 1;
  return Math.min(MAX_QTY, Math.max(1, n));
}

// ==========================================
// ОТОБРАЖЕНИЕ ТОВАРОВ
// ==========================================
function render() {
  const grid = document.getElementById("grid");
  if (!grid) return;

  grid.innerHTML = "";

  const filtered = curCat === "all"
    ? products
    : products.filter(p => p.cat === curCat);

  if (filtered.length === 0) {
    grid.innerHTML = `<div class="empty-cat">В этой категории пока нет товаров</div>`;
    return;
  }

  filtered.forEach((p, index) => {
    const card = document.createElement("article");
    card.className = "card";
    card.style.setProperty("--i", index);

    card.innerHTML = `
      <div class="slot">
        <img src="${p.img}" alt="${p.name}" loading="lazy" decoding="async">
        ${p.count ? `<span class="count">${p.count}</span>` : ""}
      </div>

      <div class="card-body">
        <span class="chip">${p.sub}</span>
        <h3 class="title">${p.name}</h3>
      </div>

      <div class="price">${p.price} <span>АР</span></div>

      <div class="controls">
        <div class="qty-control">
          <button
            type="button"
            class="qty-arrow qty-down"
            onclick="stepQty(${p.id}, -1)"
            aria-label="Уменьшить количество: ${p.name}">
          </button>

          <input
            type="number"
            class="qty"
            id="q-${p.id}"
            value="1"
            min="1"
            max="${MAX_QTY}"
            inputmode="numeric"
            aria-label="Количество: ${p.name}"
          >

          <button
            type="button"
            class="qty-arrow qty-up"
            onclick="stepQty(${p.id}, 1)"
            aria-label="Увеличить количество: ${p.name}">
          </button>
        </div>

        <button type="button" class="btn-add" data-id="${p.id}" onclick="add(${p.id})">
          В корзину
        </button>
      </div>
    `;

    grid.appendChild(card);
  });

  updateAddButtons();
}

// ==========================================
// ПЕРЕКЛЮЧЕНИЕ КАТЕГОРИЙ
// ==========================================
document.querySelectorAll(".tab").forEach(tab => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".tab").forEach(t => {
      t.classList.remove("active");
      t.setAttribute("aria-selected", "false");
    });

    tab.classList.add("active");
    tab.setAttribute("aria-selected", "true");

    curCat = tab.dataset.cat;
    render();
  });
});

// Ручной ввод количества: не даём уйти за пределы 1–64
const gridEl = document.getElementById("grid");
if (gridEl) {
  gridEl.addEventListener("change", event => {
    const input = event.target;
    if (input && input.classList.contains("qty")) {
      input.value = clampQty(input.value);
    }
  });
}

// ==========================================
// ИЗМЕНЕНИЕ КОЛИЧЕСТВА
// ==========================================
function stepQty(id, delta) {
  const input = document.getElementById(`q-${id}`);
  if (!input) return;

  input.value = clampQty((parseInt(input.value, 10) || 1) + delta);
}

// ==========================================
// ДОБАВЛЕНИЕ В КОРЗИНУ
// ==========================================
function add(id) {
  const p = products.find(x => x.id === id);
  if (!p) return;

  const inp = document.getElementById(`q-${id}`);
  const q = clampQty(inp ? inp.value : 1);
  const existing = cart.find(x => x.id === id);

  if (existing) {
    existing.q = Math.min(MAX_QTY * 99, existing.q + q);
  } else {
    cart.push({ ...p, q });
  }

  if (inp) inp.value = 1;

  renderCart();
}

// Кнопка «В корзину» отражает реальное состояние корзины
function updateAddButtons() {
  document.querySelectorAll(".btn-add").forEach(btn => {
    const id = Number(btn.dataset.id);
    const inCart = cart.some(item => item.id === id);

    btn.classList.toggle("added", inCart);
    btn.textContent = inCart ? "В корзине ✓" : "В корзину";
  });
}

// ==========================================
// УДАЛЕНИЕ И ОЧИСТКА КОРЗИНЫ
// ==========================================
function del(id) {
  cart = cart.filter(x => x.id !== id);
  renderCart();
}

function clearCart() {
  if (!cart.length) return;
  cart = [];
  renderCart();
}

// ==========================================
// ОТОБРАЖЕНИЕ КОРЗИНЫ
// ==========================================
function renderCart() {
  const list = document.getElementById("cart-list");
  const tot = document.getElementById("total");
  const countEl = document.getElementById("cart-count");
  const clearBtn = document.getElementById("cart-clear");
  if (!list || !tot) return;

  saveCart();
  updateAddButtons();

  const totalQty = cart.reduce((acc, item) => acc + item.q, 0);

  if (countEl) countEl.textContent = totalQty;
  if (clearBtn) clearBtn.hidden = cart.length === 0;

  if (!cart.length) {

    list.innerHTML = `
      <div class="cart-empty">
        <div class="cart-empty-icon">❄</div>
        <div class="cart-empty-title">Корзина пока пуста</div>
        <div class="cart-empty-sub">Добавь товары из каталога — они появятся здесь</div>
      </div>
    `;

    tot.textContent = "0 АР";
    return;
  }

  let sum = 0;

  list.innerHTML = cart.map(item => {
    const subtotal = item.price * item.q;
    sum += subtotal;

    return `
      <div class="cart-row">
        <div class="cart-thumb">
          <img src="${item.img}" alt="" loading="lazy" decoding="async">
        </div>

        <div class="cart-info">
          <div class="cart-name">${item.name}</div>
          <div class="cart-meta">${item.q} шт. × ${item.price} АР</div>
        </div>

        <div class="cart-side">
          <span class="cart-sum">${subtotal} АР</span>
          <button
            type="button"
            class="btn-del"
            onclick="del(${item.id})"
            aria-label="Удалить из корзины: ${item.name}">×</button>
        </div>
      </div>
    `;
  }).join("");

  list.classList.toggle("has-scroll", cart.length > 4);



  tot.textContent = `${sum} АР`;
}

// ==========================================
// СООБЩЕНИЕ ПОД ФОРМОЙ
// ==========================================
function setMsg(text, type = "info") {
  const msg = document.getElementById("msg");
  if (!msg) return;

  msg.className = `msg ${type}`;
  msg.textContent = text;
}

// ==========================================
// ОТПРАВКА ЗАКАЗА В TELEGRAM
// ==========================================
async function sendOrder() {
  const nickEl = document.getElementById("nick");
  const coordsEl = document.getElementById("coords");
  const commentEl = document.getElementById("comment");
  const btn = document.getElementById("buy");

  const nick = nickEl ? nickEl.value.trim() : "";
  const coords = coordsEl ? coordsEl.value.trim() : "";
  const comment = commentEl ? commentEl.value.trim().slice(0, COMMENT_MAX) : "";

  if (!nick) {
    setMsg("Введи свой игровой ник!", "error");
    if (nickEl) nickEl.focus();
    return;
  }

  if (!coords) {
    setMsg("Укажи координаты сундука!", "error");
    if (coordsEl) coordsEl.focus();
    return;
  }

  const coordParts = coords.split(/[,\s]+/).filter(Boolean);

  const coordsValid =
    coordParts.length === 3 &&
    coordParts.every(value => /^-?\d+$/.test(value) && Math.abs(Number(value)) <= 30000000);

  if (!coordsValid) {
    setMsg("Введи координаты в формате X Y Z, например: 120 -60 340", "error");
    if (coordsEl) coordsEl.focus();
    return;
  }

  if (!cart.length) {
    setMsg("Корзина пуста!", "error");
    return;
  }

  if (btn) btn.disabled = true;
  setMsg("Отправка заказа...", "info");

  try {
    let res;

    try {
      res = await fetch(
        "https://nerd-shop-orders.strejfm.workers.dev/",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            nick: nick,
            coords: coordParts.join(" "),
            comment: comment,
            items: cart.map(item => ({
              id: item.id,
              q: item.q
            }))
          })
        }
      );
    } catch (networkError) {
      throw new Error("NETWORK");
    }

    let result = {};
    try {
      result = await res.json();
    } catch (e) {
      result = {};
    }

    if (!res.ok || !result.success) {
      throw new Error(result.error || "Не удалось оформить заказ. Попробуй позже.");
    }

    setMsg("Заказ отправлен! Ожидай выдачи на сервере.", "success");

    cart = [];
    renderCart();

    if (commentEl) commentEl.value = "";
    updateCommentCount();

  } catch (error) {
    console.error(error);

    const text = error && error.message === "NETWORK"
      ? "Не удалось отправить заказ. Проверь соединение и попробуй позже."
      : (error && error.message) || "Не удалось отправить заказ. Попробуй позже.";

    setMsg(text, "error");
  } finally {
    if (btn) btn.disabled = false;
  }
}

// Счётчик символов комментария
function updateCommentCount() {
  const commentEl = document.getElementById("comment");
  const countEl = document.getElementById("comment-count");
  if (!commentEl || !countEl) return;
  countEl.textContent = commentEl.value.length;
}

// Отправка формы (кнопка и Enter в полях)
const orderForm = document.getElementById("order-form");
if (orderForm) {
  orderForm.addEventListener("submit", event => {
    event.preventDefault();
    sendOrder();
  });
}

const commentInput = document.getElementById("comment");
if (commentInput) {
  commentInput.addEventListener("input", updateCommentCount);
}

// ==========================================
// НОВОГОДНИЙ СНЕГ НА ФОНЕ (Оптимизированный)
// ==========================================

const canvas = document.getElementById("snow-canvas");
const ctx = canvas ? canvas.getContext("2d", { alpha: true }) : null;

let w = 0;
let h = 0;
let snowflakes = [];
let resizeTimer = null;
let lastTime = 0;
let animationFrameId = null;

function initSnow() {
  if (!canvas || !ctx) return;

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  w = window.innerWidth;
  h = window.innerHeight;

  canvas.width = w * dpr;
  canvas.height = h * dpr;
  canvas.style.width = `${w}px`;
  canvas.style.height = `${h}px`;

  ctx.scale(dpr, dpr);

  const count = w < 640 ? 45 : 85;

  snowflakes = Array.from({ length: count }, () => {
    const depth = Math.random();
    return {
      x: Math.random() * w,
      y: Math.random() * h,
      radius: 1 + depth * 2.5,
      speed: 0.4 + depth * 1.2,
      opacity: 0.3 + depth * 0.6,
      drift: Math.random() * Math.PI * 2,
      driftSpeed: 0.005 + Math.random() * 0.01,
      sway: 0.3 + depth * 0.8
    };
  });
}

function drawSnowFrame(timestamp) {
  if (!ctx) return;

  if (!lastTime) lastTime = timestamp;
  const deltaTime = timestamp - lastTime;
  
  if (deltaTime < 16) {
    animationFrameId = requestAnimationFrame(drawSnowFrame);
    return;
  }
  lastTime = timestamp;

  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = "#ffffff";

  snowflakes.forEach(s => {
    s.drift += s.driftSpeed;
    s.x += Math.sin(s.drift) * s.sway;
    s.y += s.speed;

    if (s.y > h + 10) {
      s.y = -10;
      s.x = Math.random() * w;
    }
    if (s.x > w + 10) s.x = -10;
    if (s.x < -10) s.x = w + 10;

    ctx.globalAlpha = s.opacity;
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
    ctx.fill();
  });

  ctx.globalAlpha = 1;
  animationFrameId = requestAnimationFrame(drawSnowFrame);
}

if (canvas && ctx) {
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      initSnow();
    }, 200);
  });

  initSnow();
  animationFrameId = requestAnimationFrame(drawSnowFrame);
}

// ==========================================
// ПЕРВОНАЧАЛЬНАЯ ЗАГРУЗКА
// ==========================================
loadCart();
render();
renderCart();
updateCommentCount();
