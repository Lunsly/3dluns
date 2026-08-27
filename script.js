const models = [
  {title:"Модульный органайзер", cat:"organizer", icon:"🗃️", author:"Добавить автора", license:"Проверить лицензию", link:"https://makerworld.com/"},
  {title:"Подставка для телефона", cat:"phone", icon:"📱", author:"Добавить автора", license:"Проверить лицензию", link:"https://makerworld.com/"},
  {title:"Декоративная фигурка", cat:"decor", icon:"🗿", author:"Добавить автора", license:"Проверить лицензию", link:"https://makerworld.com/"},
  {title:"Органайзер для стола", cat:"desk", icon:"✏️", author:"Добавить автора", license:"Проверить лицензию", link:"https://makerworld.com/"},
  {title:"Кабельный держатель", cat:"desk", icon:"🔌", author:"Добавить автора", license:"Проверить лицензию", link:"https://makerworld.com/"},
  {title:"Настольный декор", cat:"decor", icon:"✨", author:"Добавить автора", license:"Проверить лицензию", link:"https://makerworld.com/"}
];

let currentFilter = "all";
const grid = document.querySelector("#catalog-grid");
const search = document.querySelector("#search");

function render(){
  const q = search.value.toLowerCase().trim();
  grid.innerHTML = "";
  models.filter(m => (currentFilter==="all" || m.cat===currentFilter) &&
    (m.title.toLowerCase().includes(q) || m.author.toLowerCase().includes(q)))
  .forEach(m => {
    grid.insertAdjacentHTML("beforeend", `
      <article class="model">
        <div class="model-img">${m.icon}</div>
        <div class="model-body">
          <h3>${m.title}</h3>
          <p>Модель из MakerWorld. Перед заказом проверьте условия лицензии автора.</p>
          <div class="model-meta"><span>${m.author}</span><span class="license">${m.license}</span></div>
          <a class="model-link" href="${m.link}" target="_blank" rel="noopener">Открыть MakerWorld →</a>
        </div>
      </article>`);
  });
}
document.querySelectorAll(".filter").forEach(btn => btn.addEventListener("click", () => {
  document.querySelectorAll(".filter").forEach(b=>b.classList.remove("active"));
  btn.classList.add("active");
  currentFilter = btn.dataset.filter;
  render();
}));
search.addEventListener("input", render);
render();

// Вставь сюда свою ссылку Telegram, например:
// const telegramUrl = "https://t.me/username";
const telegramUrl = "";
const telegram = document.querySelector("#telegram");
if (telegramUrl) {
  telegram.href = telegramUrl;
  telegram.onclick = null;
} else {
  telegram.title = "Добавь Telegram-ссылку в script.js";
}
