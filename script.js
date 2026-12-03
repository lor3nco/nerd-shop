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
    img: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFQAAABUCAYAAAAcaxDBAAACF0lEQVR42u2bvUoDQRSFx7AErSQ/lYVNCkkrVqJWlhaCgi8g2JpOnyClltZ2glqIjWClfUgXAkljYRHygwhGgkQf4J6B0SjZdb9TXmazyZd7czizE+cQQgihmGgmjm+qsj37GbLuuTeW9YvH0dQ+V4aeAihAAYr+lykp7a1njVEtFHQ/PDWtWV01rFEp85vU6OhQRh6gAEUAjY2ipLj0X9xf6aNLhzLyAEUATWX09BmFMobFpUyweUVFW1MGqGLmpHupdCgjD1CAooSa0m5+TprS2d2aqQ0aNVM7qr6GR0JhVM3myNRKhay8Xu2n0qGMPEABCoKEmtLNfs4Y0OrBilw7LuWDXvPl9l7Wjw/fTK0VDYMMSJmXL70po6JDGXmAAhQBNDaKpnlzn5sXcyem1h1UTC1XXpbXV09rwvntulZPOL/T0bPdszF1p2z3c+lQRh6gAEUxMyUVM8sbmSDz8X7z7b6pqT1S55xrPISdPPHtfSrVOzam1zsjOpSRByhAURKT0vzWZlD6+a4BKZ1fv9tUJPZD6w1rNCr90KGMPEARQAGaTpcPjZmhbu5zdBUnlZs759xlf/jjp7mhR27oUEYeoAigCYme6uHZwHNsRkkdpflt86FDGXmAIoDGT8E/6ioROafPeE4z6dChjDwCKEBTnJSUASU56dChAAUoAihA0xc9ff9tT4t706EABSgCKEIIIZQifQFRxqHU6j+bLgAAAABJRU5ErkJggg=="
  },
  {
    id: 2,
    name: "1 тотем",
    sub: "Тотем бессмертия",
    cat: "artifacts",
    price: 2,
    count: "",
    img: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFQAAABUCAYAAAAcaxDBAAACIElEQVR42u2cMUuCQRjHz6itaMjNRYhoaesLSAhWRJND4FJDBC1OTS0StStN0qANQUNTSOVSQlCL0tQQUbmIQzVUbgX2Ae45O833fLPff3y4O70fz+Pf57xXpRBCCCGfKODqhfKJ8WYvN7p88OBkrwPkFEABClDUsQZdGdB8aqWnG82rXNOFUZGhAAUoQBFA+9vla7UXq3Fj4XXrNT8/Tq3Hvr8+dfyeyFBKHqAIoH1mSpLq5TshlhTHTsZmrYxGWpMMpeQRQAGKKf2oqXhGi0WfM+LYdPGs4zVN60azZCgljwAKUEyphVFc3F4bzOZQi0nHdyZTk9aNkqGUPAIoQAGKy3uk7f1LLTYcDoljJUeXzkPT5UdxfqP6pcVKZCgljwAKUN9LvB/pxQMG0s2NSGxaHDsRn7Fa8/7oXIyXihUtFgoFuw5Pul9KhlLyAAUoctApmR46kG5vFLLHWmx1b8Nqbiuzse20IjE7o5JM0bSmtCcylJIHKEBBANC/13pK2omMWrejUpu3tLulxYZG5sT5tuehJknfHm4KV1btsEmbpbcAGUrJAxQB1Cetp+2HslJK5RPBpo2p1ItJTzbVqNasDKidPZGhlDxAEUB9ZErtSDKAk1SODEUABShAUUs5+7tL6fhvYW3RutNpR9IPcl50RWQoQAEKUBAA9P+1nq5kujajVIUMpeQRQAFK6/n7drQbctVmkqEABShAQdBdfQPJopqno5CQ+wAAAABJRU5ErkJggg=="
  },
  {
    id: 3,
    name: "64 изумрудов",
    sub: "Ресурсы",
    cat: "resources",
    price: 5,
    count: 64,
    img: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFQAAABUCAYAAAAcaxDBAAABhklEQVR42u3cPUoDURSG4au4AUEZsHIBWgm6B6tACmtTiOAeLMTKXtAmtYWCO0gvWEiCgoIECyFGsLGxiLGWOcKE/Ewiz1ue3JkhL+fwcUnupAQAAAAA+M1cqU+vpv5Y7ntV3vea11OEEkooCJ0WFspM9KfLbrh07/O80C3v357DeifV+2Ulvw4llFBCMW2hVDCAWt8vQz2mc3sT1rOTWn7tYxBUzdEHlQ4llFBCUWYoTSiAhg2r7DoIqsrog0qHGnlCCcWU7ZSiANpvnxa+/mz1oNC6RrqIP+j2Cu+qdKiRJxSEEirly6b51S6++PUjX1te0qFGHoQSSiihIJRQQjHDO6WBdkUFyTY2c7VOaulQI08oCCVUypdOo/eQL969x4tXFnWokQehhM4g4zldFp2D31nLrwv+MpNSin9kGyB8jnaPc7XDrWqwx3VowcgTCkL/fygNE1R/hVUQVFltO7y8U6lPJIB0KKGEEkrBrIZSxPqY3izW9GYxIw9CCSUUAAAAAIAcPybWV59xIpkqAAAAAElFTkSuQmCC"
  },
  {
  id: 4,
  name: "64 золота",
  sub: "Ресурсы",
  cat: "resources",
  price: 3,
  count: 64,
  img: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAKAAAACgBAMAAAB54XoeAAAAG1BMVEUAAACyZBH61kr99V91KAL//eDclhPpsRX////Pn3eMAAAAAXRSTlMAQObYZgAAAKVJREFUeAHtzEENwzAQBdFQKIWlYAqhEAqhYAqFXf3Lt7RSrLqXSuuZ+7yDiIjof70cICBgFkbhrAICbgkmoU2zCghYHkxCqPZloU4FCFgUtHWpttzlmjoVIGBhMNRcHUJibhVqCxAQcCxzoavb7QgCAoZ6q2fBdRWuOggI2NUA1xh3qJIgIGBWH8HuDGSmLAgIOFHXhfogIKBV9ygAAgL+HBER0QeimEC/ag4PiAAAAABJRU5ErkJggg=="}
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