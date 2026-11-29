import { APP_CONFIG } from "./config/app.js";
import { showToast } from "./components/toast.js";

document.addEventListener("DOMContentLoaded", () => {
  console.log(`${APP_CONFIG.name} iniciado.`);

  // Navegação entre páginas
  document.querySelectorAll("[data-page-target]").forEach((button) => {
    button.addEventListener("click", () => {
      const target = button.dataset.pageTarget;

      document.querySelectorAll("[data-page]").forEach((page) => {
        page.hidden = page.dataset.page !== target;
      });

      document.querySelectorAll("[data-page-target]").forEach((item) => {
        item.classList.toggle("active", item === button);
      });
    });
  });

  // Ano atual no rodapé
  const year = document.querySelector("[data-current-year]");
  if (year) {
    year.textContent = new Date().getFullYear();
  }

  // Verificação básica da configuração
  if (!APP_CONFIG.apiBaseUrl) {
    console.warn("Endereço da API ainda não configurado.");
  }

  console.log("MZ AI PRO pronto.");
});
