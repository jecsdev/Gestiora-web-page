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

  const contacts = [...document.querySelectorAll("[data-contact-email]")];
  if (contacts.length && location.protocol !== "file:") {
    fetch(contacts[0].href)
      .then((response) => response.ok ? response.text() : "")
      .then((text) => {
        const email = text.trim();
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return;
        for (const link of contacts) {
          link.href = "mailto:" + email;
          link.textContent = email;
        }
      })
      .catch(() => { /* The link to the contact file remains available. */ });
  }

  const form = document.getElementById("contact-form");
  if (!form) return;

  const status = document.getElementById("form-status");
  const availability = document.getElementById("form-availability");
  const submit = form.querySelector("button[type=submit]");
  const fields = [...form.querySelectorAll("[required]")];
  let endpoint = null;
  let submitting = false;
  if (config.contactEndpoint) {
    try {
      const url = new URL(config.contactEndpoint, location.origin);
      if (url.origin === location.origin && ["https:", "http:"].includes(url.protocol)) {
        endpoint = url.href;
      }
    } catch { /* Keep the form unavailable if the endpoint is invalid. */ }
  }
  submit.disabled = !endpoint;
  availability.hidden = Boolean(endpoint);

  function validate(field) {
    const empty = field.type === "checkbox" ? !field.checked : !field.value.trim();
    const error = document.getElementById(field.id + "-error");
    const message = empty ? form.dataset.required :
      field.validity.typeMismatch ? form.dataset.email :
      !field.validity.valid ? form.dataset.invalid : "";
    error.textContent = message;
    error.hidden = !message;
    if (message) field.setAttribute("aria-invalid", "true");
    else field.removeAttribute("aria-invalid");
    return !message;
  }

  // While contact is unavailable the form is a preview and should not accept personal details.
  for (const field of fields) {
    field.disabled = !endpoint;
    field.addEventListener("blur", () => {
      if (field.value || field.hasAttribute("aria-invalid")) validate(field);
    });
    field.addEventListener(field.type === "checkbox" || field.tagName === "SELECT" ? "change" : "input", () => {
      if (field.hasAttribute("aria-invalid")) validate(field);
    });
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!endpoint || submitting) return;

    status.textContent = "";
    const invalid = fields.filter((field) => !validate(field));
    if (invalid.length) {
      invalid[0].focus();
      return;
    }

    // No native POST or browser storage. Send only to the configured same-origin endpoint.
    submitting = true;
    submit.disabled = true;
    status.textContent = form.dataset.sending;
    try {
      const data = new FormData(form);
      const payload = Object.fromEntries(data);
      payload.consent = data.has("consent");
      payload.language = document.documentElement.lang;
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        redirect: "error"
      });
      if (!response.ok) throw new Error("Contact request failed");
      form.reset();
      status.textContent = form.dataset.success;
    } catch {
      status.textContent = form.dataset.failure;
    } finally {
      submitting = false;
      submit.disabled = false;
    }
  });
})();
