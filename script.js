const salePercent = 10;
const regularMarkupPercent = 10;
const lightWidthCm = 68;
const lightHeightCm = 20;
const lightWallCm = 4;
const formatNumber = new Intl.NumberFormat("ru-RU");

const products = [
  { title: "ЛАЙТ 180", lengthCm: 180, sections: 8, weightKg: 24.8, basePrice: 5699, saleLabel: "Распродажа", photo: "light-front.png", alt: "Прямая грядка ЛАЙТ, вид с торца" },
  { title: "ЛАЙТ 240", lengthCm: 240, sections: 10, weightKg: 31, basePrice: 6290, photo: "light-angle.png", alt: "Пример прямой грядки ЛАЙТ сбоку" },
  { title: "ЛАЙТ 300", lengthCm: 300, sections: 12, weightKg: 37.2, basePrice: 7290, photo: "light-front.png", alt: "Пример прямой грядки ЛАЙТ с торца" },
  { title: "ЛАЙТ 360", lengthCm: 360, sections: 14, weightKg: 43.4, basePrice: 8490, photo: "light-angle.png", alt: "Пример прямой грядки ЛАЙТ на участке" },
  { title: "ЛАЙТ индивидуальный", size: "Размеры по согласованию", price: "Цена по запросу", photo: "config-u.png", alt: "Пример П-образной конфигурации грядки ЛАЙТ" }
];

const configurations = [
  { title: "Прямая грядка", description: "Для посадки вдоль дорожки.", photo: "light-angle.png", alt: "Прямая графитовая грядка на садовой дорожке" },
  { title: "Грядка для теплицы", description: "С проходом для ухода за растениями.", photo: "config-u.png", alt: "П-образная грядка с проходом между бортами", caption: "П-образная грядка" },
  { title: "Угловая конфигурация", description: "Для угла участка или теплицы.", photo: "light-hero.png", alt: "Г-образная грядка на гравии" },
  { title: "Несколько грядок в ряд", description: "Для параллельных посадок.", photo: "config-row.png", alt: "Три параллельных посадочных ряда из секций ЛАЙТ", caption: "Посадочные ряды" },
  { title: "Индивидуальная конфигурация", description: "По вашим размерам и планировке.", photo: "config-cross.png", alt: "Грядка в форме креста из графитовых секций", caption: "Крестообразная грядка" }
];

const form = document.querySelector(".consent-form");
const selection = form.elements.namedItem("selection");
const selectionLabel = selection.closest("label");
const formHeading = document.querySelector("#form h2");

function formatPrice(kopecks) {
  return new Intl.NumberFormat("ru-RU", {
    style: "currency",
    currency: "RUB",
    minimumFractionDigits: kopecks % 100 ? 2 : 0
  }).format(kopecks / 100);
}

function getSalePrices(basePrice) {
  const regularKopecks = Math.round(basePrice * (100 + regularMarkupPercent));
  const saleKopecks = Math.round(regularKopecks * (100 - salePercent) / 100);
  return { regular: formatPrice(regularKopecks), discounted: formatPrice(saleKopecks) };
}

function setRegularPrice(element, price) {
  element.textContent = price;
  element.setAttribute("aria-label", "Цена без скидки " + price);
}

const heroProduct = products[0];
const heroPrices = getSalePrices(heroProduct.basePrice);
setRegularPrice(document.querySelector("#hero-regular-price"), heroPrices.regular);
document.querySelector("#hero-sale-price").textContent = "от " + heroPrices.discounted;
document.querySelector("#hero-sale-label").textContent = heroProduct.saleLabel;
document.querySelector("#hero-discount").textContent = "−" + salePercent + "%";

function buildProductSpecs(item) {
  const specs = document.createElement("dl");
  specs.className = "product-specs";
  const soilLitres = item.lengthCm
    ? Math.round((item.lengthCm - 2 * lightWallCm) * (lightWidthCm - 2 * lightWallCm) * lightHeightCm / 1000)
    : null;
  const custom = "По проекту";
  const rows = [
    ["Вес секций", item.weightKg ? formatNumber.format(item.weightKg) + " кг" : custom],
    ["Секции", item.sections ? item.sections + " шт." : custom],
    ["Объём грунта", soilLitres ? "≈ " + soilLitres + " л" : custom],
    ["Цвет", "Антрацит"]
  ];

  for (const [label, value] of rows) {
    const entry = document.createElement("div");
    const term = document.createElement("dt");
    const data = document.createElement("dd");
    term.textContent = label;
    data.textContent = value;
    if (label === "Цвет") data.className = "anthracite-swatch";
    entry.append(term, data);
    specs.append(entry);
  }
  return specs;
}

function buildCards(container, items, buttonLabel) {
  items.forEach((item) => {
    const productSize = item.lengthCm ? `${item.lengthCm} × ${lightWidthCm} × ${lightHeightCm} см` : item.size;
    const article = document.createElement("article");
    article.className = productSize ? "card product-card" : "card configuration-card";

    const copy = document.createElement("div");
    copy.className = "card-copy";
    const titleRow = document.createElement("div");
    titleRow.className = "card-heading";
    const title = document.createElement("h3");
    title.textContent = item.title;
    titleRow.append(title);
    copy.append(titleRow);

    const details = document.createElement("div");
    details.className = "card-details";
    copy.append(details);
    if (item.photo) {
      const photo = document.createElement("img");
      photo.className = "card-photo";
      photo.src = "images/" + item.photo;
      photo.alt = item.alt;
      photo.loading = "lazy";
      photo.decoding = "async";
      photo.width = 1448;
      photo.height = 1086;
      article.append(photo);
    }

    if (productSize) {
      const badge = document.createElement("div");
      badge.className = "sale-badge";
      const label = document.createElement("span");
      label.textContent = item.saleLabel || "Скидка";
      const amount = document.createElement("strong");
      amount.textContent = "−" + salePercent + "%";
      badge.append(label, amount);
      article.append(badge);
    }

    const description = document.createElement("p");
    description.textContent = productSize || item.description;
    details.append(description);

    if (productSize) {
      const prices = document.createElement("p");
      prices.className = "card-price";
      const currentPrice = document.createElement("strong");
      if (item.basePrice) {
        const sale = getSalePrices(item.basePrice);
        currentPrice.textContent = sale.discounted;
        const regularPrice = document.createElement("s");
        setRegularPrice(regularPrice, sale.regular);
        prices.append(regularPrice);
      } else {
        currentPrice.textContent = item.price;
      }
      prices.append(currentPrice);
      details.append(prices);
      copy.append(buildProductSpecs(item));
    }

    const link = document.createElement("a");
    link.className = "button button-outline";
    link.href = "#form";
    link.textContent = buttonLabel;
    link.setAttribute("aria-label", buttonLabel + " — " + item.title);
    link.addEventListener("click", () => {
      selection.value = item.title;
      selectionLabel.hidden = false;
      formHeading.focus({ preventScroll: true });
    });
    copy.append(link);
    article.append(copy);
    container.append(article);
  });
}

buildCards(document.querySelector("#products"), products, "Заказать");
buildCards(document.querySelector("#configurations"), configurations, "Рассчитать конфигурацию");

const galleryPhotos = [
  ...configurations,
  { title: "Вид с торца", photo: "light-front.png", alt: "Прямая грядка ЛАЙТ, вид с торца" }
];
const photoGrid = document.querySelector("#gallery-grid");
const photoDialog = document.querySelector("#photo-dialog");
const fullPhoto = document.querySelector("#photo-full");
const photoCaption = document.querySelector("#photo-caption");
const photoCount = document.querySelector("#photo-count");
let selectedPhoto = 0;

function showGalleryPhoto(index) {
  selectedPhoto = (index + galleryPhotos.length) % galleryPhotos.length;
  const item = galleryPhotos[selectedPhoto];
  fullPhoto.src = "images/" + item.photo;
  fullPhoto.alt = item.alt;
  photoCaption.textContent = item.caption || item.title;
  photoCount.textContent = (selectedPhoto + 1) + " / " + galleryPhotos.length;
}

galleryPhotos.forEach((item, index) => {
  const thumbnail = document.createElement("button");
  thumbnail.type = "button";
  thumbnail.className = "photo-thumb";
  thumbnail.setAttribute("aria-haspopup", "dialog");

  const image = document.createElement("img");
  image.src = "images/" + item.photo;
  image.alt = "";
  image.width = 1448;
  image.height = 1086;
  image.loading = "lazy";
  image.decoding = "async";

  const label = document.createElement("span");
  label.textContent = item.caption || item.title;
  const plus = document.createElement("b");
  plus.textContent = "+";
  plus.setAttribute("aria-hidden", "true");
  label.append(plus);
  thumbnail.append(image, label);
  thumbnail.addEventListener("click", () => {
    showGalleryPhoto(index);
    photoDialog.showModal();
  });
  photoGrid.append(thumbnail);
});

document.querySelector("#photo-close").addEventListener("click", () => photoDialog.close());
document.querySelector("#photo-prev").addEventListener("click", () => showGalleryPhoto(selectedPhoto - 1));
document.querySelector("#photo-next").addEventListener("click", () => showGalleryPhoto(selectedPhoto + 1));
photoDialog.addEventListener("keydown", (event) => {
  if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
  event.preventDefault();
  showGalleryPhoto(selectedPhoto + (event.key === "ArrowRight" ? 1 : -1));
});

const gallery = document.querySelector(".hero-gallery");
const imageFrame = gallery.querySelector(".gallery-image");
const photo = document.querySelector("#gallery-photo");
const caption = document.querySelector("#gallery-caption");
const count = document.querySelector("#gallery-count");
let activePhoto = 0;

function showPhoto(index) {
  activePhoto = (index + configurations.length) % configurations.length;
  const item = configurations[activePhoto];
  photo.src = "images/" + item.photo;
  photo.alt = item.alt;
  caption.textContent = item.caption || item.title;
  count.textContent = (activePhoto + 1) + " / " + configurations.length;

  photo.classList.remove("is-changing");
  requestAnimationFrame(() => photo.classList.add("is-changing"));
}

document.querySelector("#gallery-prev").addEventListener("click", () => showPhoto(activePhoto - 1));
document.querySelector("#gallery-next").addEventListener("click", () => showPhoto(activePhoto + 1));

gallery.addEventListener("keydown", (event) => {
  if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
  event.preventDefault();
  showPhoto(activePhoto + (event.key === "ArrowRight" ? 1 : -1));
});

let swipeStart;
imageFrame.addEventListener("pointerdown", (event) => {
  if (!event.isPrimary || event.pointerType !== "touch") return;
  swipeStart = { x: event.clientX, y: event.clientY };
});

imageFrame.addEventListener("pointercancel", () => { swipeStart = undefined; });
imageFrame.addEventListener("pointerup", (event) => {
  if (!event.isPrimary || !swipeStart) return;
  const horizontal = event.clientX - swipeStart.x;
  const vertical = event.clientY - swipeStart.y;
  swipeStart = undefined;

  if (Math.abs(horizontal) >= 45 && Math.abs(horizontal) > Math.abs(vertical) * 1.4) {
    showPhoto(activePhoto + (horizontal < 0 ? 1 : -1));
  }
});

count.textContent = "1 / " + configurations.length;
count.hidden = false;
document.querySelector(".gallery-controls").hidden = false;

const hero = document.querySelector(".hero");
const mobileCta = document.querySelector(".mobile-cta");
if ("IntersectionObserver" in window) {
  const visibleSections = new Set();
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) visibleSections.add(entry.target);
      else visibleSections.delete(entry.target);
    }
    mobileCta.classList.toggle("section-visible", visibleSections.size > 0);
  });
  observer.observe(hero);
  observer.observe(form);

  const benefitCards = document.querySelectorAll("#benefits .benefit-grid > article");
  let nextBenefitStart = 0;
  const benefitsObserver = new IntersectionObserver((entries, currentObserver) => {
    const visibleCards = new Set(entries.filter((entry) => entry.isIntersecting).map((entry) => entry.target));
    const now = performance.now();

    for (const card of benefitCards) {
      if (!visibleCards.has(card)) continue;
      const start = Math.max(now, nextBenefitStart);
      card.style.setProperty("--benefit-delay", (start - now) + "ms");
      card.classList.add("benefit-entering");
      card.classList.remove("benefit-awaiting");
      nextBenefitStart = start + 125;
      currentObserver.unobserve(card);
    }
  }, { rootMargin: "0px 0px -24px" });

  for (const card of benefitCards) {
    card.classList.add("benefit-awaiting");
    benefitsObserver.observe(card);
  }
}

const phone = form.elements.namedItem("phone");
const consents = Array.from(form.querySelectorAll('input[type="checkbox"][required]'));
const status = form.querySelector(".form-status");
const consentMessage = "Для отправки заявки необходимо подтвердить согласие на обработку персональных данных и обратный звонок";

function formatPhone(digits) {
  if (!digits) return "";
  let formatted = "+7";
  if (digits.length > 1) formatted += " (" + digits.slice(1, 4);
  if (digits.length > 4) formatted += ") " + digits.slice(4, 7);
  if (digits.length > 7) formatted += "-" + digits.slice(7, 9);
  if (digits.length > 9) formatted += "-" + digits.slice(9, 11);
  return formatted;
}

phone.addEventListener("input", () => {
  let digits = phone.value.replace(/\D/g, "");
  if (digits.startsWith("8") && (digits.length === 1 || digits.length === 11)) {
    digits = "7" + digits.slice(1);
  } else if (digits && !digits.startsWith("7")) {
    digits = "7" + digits;
  }
  phone.value = formatPhone(digits.slice(0, 11));
  phone.setCustomValidity("");
  status.textContent = "";
});

consents.forEach((checkbox) => {
  checkbox.addEventListener("change", () => {
    if (consents.every((item) => item.checked) && status.textContent === consentMessage) {
      status.textContent = "";
    }
  });
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const missingConsent = consents.find((checkbox) => !checkbox.checked);
  if (missingConsent) {
    status.textContent = consentMessage;
    missingConsent.focus();
    return;
  }

  const validPhone = /^7\d{10}$/.test(phone.value.replace(/\D/g, ""));
  phone.setCustomValidity(validPhone ? "" : "Введите номер в формате +7 (___) ___-__-__.");
  if (!phone.reportValidity()) return;

  // Здесь подключить отправку формы на сервер, Telegram, почту или CRM
  status.textContent = "Отправка заявок пока не подключена.";
});

// При выключенном JavaScript кнопка остаётся заблокированной.
form.noValidate = true;
form.querySelector('button[type="submit"]').disabled = false;
