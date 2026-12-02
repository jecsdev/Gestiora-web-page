(() => {
  "use strict";

  const config = window.GestioraConfig;
  document.documentElement.classList.add("js");

  const menu = document.querySelector(".menu-toggle");
  const nav = document.getElementById("site-nav");

  function setMenu(open) {
    nav.classList.toggle("is-open", open);
    menu.setAttribute("aria-expanded", String(open));
  }

  menu.addEventListener("click", () => {
    const open = menu.getAttribute("aria-expanded") !== "true";
    setMenu(open);
    if (open) nav.querySelector("a").focus();
  });
  nav.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      if (getComputedStyle(menu).display !== "none") menu.focus();
      setMenu(false);
    }
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menu.getAttribute("aria-expanded") === "true" &&
        getComputedStyle(menu).display !== "none") {
      setMenu(false);
      menu.focus();
    }
  });

  const languages = document.querySelector(".languages");
  document.addEventListener("click", (event) => {
    if (!languages.contains(event.target)) languages.open = false;
  });
  languages.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && languages.open) {
      event.stopPropagation();
      languages.open = false;
      languages.querySelector("summary").focus();
    }
  });

  document.querySelectorAll("[data-year]").forEach((year) => {
    year.textContent = String(new Date().getFullYear());
  });

  for (const placeholder of document.querySelectorAll("[data-store]")) {
    const listing = config.stores[placeholder.dataset.store];
    if (!listing) continue;

    let url;
    try {
      url = new URL(listing);
    } catch {
      continue;
    }
    if (url.protocol !== "https:" || url.username || url.password) continue;

    const link = document.createElement("a");
    link.className = placeholder.className;
    link.href = url.href;
    if (placeholder.hasAttribute("data-footer-store")) {
      link.textContent = placeholder.dataset.storeName;
    } else {
      link.append(...placeholder.childNodes);
      link.querySelector("small").textContent = placeholder.dataset.storeAvailable;
    }
    placeholder.replaceWith(link);
  }
})();
