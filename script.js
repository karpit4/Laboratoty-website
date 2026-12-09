// Укажите здесь публичную ссылку на Airtable Form перед публикацией.
const AIRTABLE_FORM_URL = "https://airtable.com/appBOL1mUoSc9zHMp/shrphqFx2B5NBKrYK";

document.querySelectorAll(".apply-link").forEach((link) => {
  link.href = AIRTABLE_FORM_URL;
  if (AIRTABLE_FORM_URL.includes("REPLACE_WITH_YOUR_FORM")) {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      alert("Перед публикацией добавьте ссылку на Airtable Form в файле script.js.");
    });
  }
});

const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

menuButton.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("is-open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Закрыть меню" : "Открыть меню");
});

nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("is-open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Открыть меню");
  });
});

document.getElementById("year").textContent = new Date().getFullYear();
