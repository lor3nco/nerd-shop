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
  price: 3,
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
}
];

// ==========================================
// КОРЗИНА
// ==========================================
let cart = [];
let curCat = "all";

// ==========================================
// ОТОБРАЖЕНИЕ ТОВАРОВ
// ==========================================
function render() {
  const grid = document.getElementById("grid");
  grid.innerHTML = "";

  const filtered = curCat === "all"
    ? products
    : products.filter(p => p.cat === curCat);

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div style="grid-column: 1 / -1; text-align: center; color: #9ea6b2; padding: 60px 0; font-size: 18px;">
        В этой категории пока нет товаров
      </div>
    `;
    return;
  }

  filtered.forEach(p => {
    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
      <div class="slot">
        <img src="${p.img}" alt="${p.name}">
        ${p.count ? `<span class="count">${p.count}</span>` : ""}
      </div>

      <div class="title">${p.name}</div>

      ${curCat === "all" ? `<div class="sub">${p.sub}</div>` : ""}

      <div class="price">${p.price} АР</div>

      <div class="controls">
        <button class="btn-add" onclick="add(${p.id})">
          В корзину
        </button>

        <div class="qty-control">
          <input
            type="number"
            class="qty"
            id="q-${p.id}"
            value="1"
            min="1"
            max="64"
          >

          <div class="qty-arrows" aria-label="Изменить количество">
            <button
              type="button"
              class="qty-arrow qty-up"
              onclick="stepQty(${p.id}, 1)"
              aria-label="Увеличить количество">
            </button>

            <button
              type="button"
              class="qty-arrow qty-down"
              onclick="stepQty(${p.id}, -1)"
              aria-label="Уменьшить количество">
            </button>
          </div>
        </div>
      </div>
    `;

    grid.appendChild(card);
  });
}

// ==========================================
// ПЕРЕКЛЮЧЕНИЕ КАТЕГОРИЙ
// ==========================================
document.querySelectorAll(".tab").forEach((t, idx) => {
  t.onclick = () => {
    document.querySelectorAll(".tab").forEach(x => {
      x.classList.remove("active");
    });

    t.classList.add("active");

    const box = document.getElementById("shop-box");

    if (idx === 0) {
      box.classList.remove("rounded-tl");
    } else {
      box.classList.add("rounded-tl");
    }

    curCat = t.dataset.cat;
    render();
  };
});

// ==========================================
// ИЗМЕНЕНИЕ КОЛИЧЕСТВА
// ==========================================
function stepQty(id, delta) {
  const input = document.getElementById(`q-${id}`);

  if (!input) return;

  const current = parseInt(input.value, 10) || 1;
  const min = parseInt(input.min, 10) || 1;
  const max = parseInt(input.max, 10) || 64;

  input.value = Math.min(
    max,
    Math.max(min, current + delta)
  );
}

// ==========================================
// ДОБАВЛЕНИЕ В КОРЗИНУ
// ==========================================
function add(id) {
  const p = products.find(x => x.id === id);
  const inp = document.getElementById(`q-${id}`);

  const q = Math.max(1, parseInt(inp.value) || 1);
  const ex = cart.find(x => x.id === id);

  if (ex) {
    ex.q += q;
  } else {
    cart.push({ ...p, q });
  }

  inp.value = 1;
  renderCart();
}

// ==========================================
// УДАЛЕНИЕ ИЗ КОРЗИНЫ
// ==========================================
function del(id) {
  cart = cart.filter(x => x.id !== id);
  renderCart();
}

// ==========================================
// ОТОБРАЖЕНИЕ КОРЗИНЫ
// ==========================================
function renderCart() {
  const list = document.getElementById("cart-list");
  const tot = document.getElementById("total");

  if (!cart.length) {
    list.innerHTML = `
      <div style="color:#9ea6b2">
        Корзина пока пуста
      </div>
    `;

    tot.textContent = "Итого: 0 АР";
    return;
  }

  let sum = 0;

  list.innerHTML = cart.map(i => {
    const s = i.price * i.q;
    sum += s;

    return `
      <div class="cart-row">
        <span>${i.name} × ${i.q} шт.</span>

        <div>
          <span style="color:#36c968">${s} АР</span>
          <button class="btn-del" onclick="del(${i.id})">X</button>
        </div>
      </div>
    `;
  }).join("");

  tot.textContent = `Итого: ${sum} АР`;
}

// ==========================================
// ОТПРАВКА ЗАКАЗА В TELEGRAM
// ==========================================

async function sendOrder() {
  const nick = document.getElementById("nick").value.trim();
  const coordsInput = document.getElementById("coords");
  const coords = coordsInput ? coordsInput.value.trim() : "";

  const msg = document.getElementById("msg");
  const btn = document.getElementById("buy");

  if (!nick) {
    msg.style.color = "#ef5350";
    msg.textContent = "Введи свой игровой ник!";
    return;
  }

  if (!coords) {
    msg.style.color = "#ef5350";
    msg.textContent = "Укажи координаты сундука!";
    return;
  }

  const coordParts = coords.split(/[,\s]+/);

  if (
    coordParts.length !== 3 ||
    !coordParts.every(value => /^-?\d+$/.test(value))
  ) {
    msg.style.color = "#ef5350";
    msg.textContent = "Введи координаты в формате X Y Z!";
    return;
  }

  if (!cart.length) {
    msg.style.color = "#ef5350";
    msg.textContent = "Корзина пуста!";
    return;
  }

  btn.disabled = true;
  msg.style.color = "#9ea6b2";
  msg.textContent = "Отправка заказа...";

  try {
    const res = await fetch(
      "https://nerd-shop-orders.strejfm.workers.dev/",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          nick: nick,
          coords: coordParts.join(" "),
          items: cart.map(item => ({
            id: item.id,
            q: item.q
          }))
        })
      }
    );

    const result = await res.json();

    if (!res.ok || !result.success) {
      throw new Error(result.error || "Ошибка сервера");
    }

    msg.style.color = "#36c968";
    msg.textContent = "Заказ отправлен! Ожидай выдачи на сервере.";

    cart = [];
    renderCart();

  } catch (error) {
    console.error(error);
    msg.style.color = "#ef5350";
    msg.textContent = "Не удалось отправить заказ. Попробуй позже.";

  } finally {
    btn.disabled = false;
  }
}

// ==========================================
// АНИМАЦИЯ ДОЖДЯ НА ФОНЕ
// ==========================================
const canvas = document.getElementById("rain-canvas");
const ctx = canvas.getContext("2d");

let w, h, drops = [];

function initRain() {
  w = canvas.width = window.innerWidth;
  h = canvas.height = window.innerHeight;

  drops = Array.from({ length: 75 }, () => ({
    x: Math.random() * w,
    y: Math.random() * h,
    len: 14 + Math.random() * 16,
    speed: 5 + Math.random() * 6,
    alpha: 0.08 + Math.random() * 0.14
  }));
}

function drawRain() {
  ctx.clearRect(0, 0, w, h);
  ctx.lineWidth = 2;

  drops.forEach(d => {
    ctx.strokeStyle = `rgba(180, 195, 220, ${d.alpha})`;

    ctx.beginPath();
    ctx.moveTo(d.x, d.y);
    ctx.lineTo(
      d.x - d.len * 0.35,
      d.y + d.len
    );
    ctx.stroke();

    d.x -= d.speed * 0.35;
    d.y += d.speed;

    if (d.y > h) {
      d.y = -20;
      d.x = Math.random() * (w + 100);
    }
  });

  requestAnimationFrame(drawRain);
}

window.addEventListener("resize", initRain);

initRain();
drawRain();

// ==========================================
// ПЕРВОНАЧАЛЬНАЯ ЗАГРУЗКА
// ==========================================
render();
renderCart();