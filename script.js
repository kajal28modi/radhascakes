const BUSINESS_PHONE = "(734) 555-0148";

const layers = Array.from(document.querySelectorAll(".cake-layer"));
const stage = document.querySelector(".cake-stage");
const form = document.querySelector("#order-form");
const panel = document.querySelector("#order-response");
const businessNumber = document.querySelector("#business-number");
const themeButtons = Array.from(document.querySelectorAll(".theme-pill"));
const themeTitle = document.querySelector("[data-theme-title]");
const themeText = document.querySelector("[data-theme-text]");
const themeArt = document.querySelector(".theme-preview-art");

const themeContent = {
  floral: {
    title: "Floral Garden",
    text: "Romantic pastel layers, piped florals, pearl details, and soft color blends for elegant celebrations.",
    className: "floral",
  },
  birthday: {
    title: "Bright Birthday",
    text: "Bold confetti colors, playful piping, fun toppers, and cheerful designs made for birthdays that feel extra festive.",
    className: "birthday",
  },
  minimal: {
    title: "Soft Minimal",
    text: "Smooth finishes, modern text styling, clean palettes, and luxe details that keep the design simple but beautiful.",
    className: "minimal",
  },
  kids: {
    title: "Kids Party",
    text: "Character-inspired palettes, sprinkles, pops of color, and dessert tables built to delight younger guests.",
    className: "kids",
  },
};

function updateCakeLayers() {
  if (!stage || layers.length === 0) return;

  const rect = stage.getBoundingClientRect();
  const viewportHeight = window.innerHeight;
  const progress = Math.min(Math.max((viewportHeight - rect.top) / (viewportHeight * 0.9), 0), 1);
  const visibleCount = Math.max(1, Math.ceil(progress * layers.length));

  layers.forEach((layer, index) => {
    layer.classList.toggle("is-visible", index < visibleCount);
  });
}

function updateTheme(themeKey) {
  if (!themeContent[themeKey] || !themeTitle || !themeText || !themeArt) return;

  const selected = themeContent[themeKey];
  themeTitle.textContent = selected.title;
  themeText.textContent = selected.text;
  themeArt.className = `theme-preview-art ${selected.className}`;

  themeButtons.forEach((button) => {
    button.classList.toggle("active", button.dataset.theme === themeKey);
  });
}

themeButtons.forEach((button) => {
  button.addEventListener("click", () => updateTheme(button.dataset.theme));
});

document.querySelectorAll(".tilt-card").forEach((card) => {
  card.addEventListener("pointermove", (event) => {
    const bounds = card.getBoundingClientRect();
    const rotateY = ((event.clientX - bounds.left) / bounds.width - 0.5) * 8;
    const rotateX = ((event.clientY - bounds.top) / bounds.height - 0.5) * -8;
    card.style.transform = `perspective(700px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
  });

  card.addEventListener("pointerleave", () => {
    card.style.transform = "";
  });
});

if (form && panel && businessNumber) {
  businessNumber.textContent = BUSINESS_PHONE;

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(form);
    const name = formData.get("name");
    const interest = formData.get("interest");
    const date = formData.get("date");

    panel.classList.add("is-complete");
    panel.innerHTML = `
      <p class="panel-tag">Inquiry Received</p>
      <h3>Thanks${name ? `, ${name}` : ""}! Your ${interest || "dessert"} request is started.</h3>
      <p>
        We saved your event date as <strong>${date || "your selected date"}</strong>.
        Text or call the number below to finalize details, pricing, and pickup timing.
      </p>
      <a class="contact-chip" href="tel:${BUSINESS_PHONE.replace(/[^0-9+]/g, "")}">
        Text or call: <span>${BUSINESS_PHONE}</span>
      </a>
      <p class="small-note">Swap this sample number with your real business phone number before launch.</p>
    `;

    form.reset();
  });
}

window.addEventListener("scroll", updateCakeLayers, { passive: true });
window.addEventListener("resize", updateCakeLayers);
updateCakeLayers();