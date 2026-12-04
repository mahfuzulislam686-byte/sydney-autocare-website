/* Shared interactions and client-side booking form validation. */
(() => {
  "use strict";
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav-links");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const expanded = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!expanded));
      nav.classList.toggle("is-open", !expanded);
    });
    nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    }));
  }

  const form = document.querySelector("#booking-form");
  if (!form) return;
  const status = document.querySelector("#form-status");
  const fields = {
    name: document.querySelector("#full-name"),
    phone: document.querySelector("#phone"),
    email: document.querySelector("#email"),
    service: document.querySelector("#service"),
    details: document.querySelector("#details")
  };

  const showError = (key, message) => {
    const output = document.querySelector(`#${key}-error`);
    if (output) output.textContent = message;
    if (fields[key]) fields[key].setAttribute("aria-invalid", message ? "true" : "false");
  };
  const validate = () => {
    let valid = true;
    Object.keys(fields).forEach(key => showError(key, ""));
    const name = fields.name.value.trim();
    const phone = fields.phone.value.trim();
    const email = fields.email.value.trim();
    if (name.length < 2) { showError("name", "Please enter your full name (at least 2 characters)."); valid = false; }
    const digits = phone.replace(/\D/g, "");
    if (digits.length < 8 || digits.length > 15) { showError("phone", "Enter a valid phone number (8–15 digits)."); valid = false; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) { showError("email", "Enter a valid email address."); valid = false; }
    if (!fields.service.value) { showError("service", "Please choose the service you need."); valid = false; }
    if (fields.details.value.trim().length < 10) { showError("details", "Please add at least 10 characters of vehicle or booking details."); valid = false; }
    return valid;
  };

  form.addEventListener("submit", event => {
    event.preventDefault();
    status.className = "form-status";
    status.textContent = "";
    if (!validate()) {
      status.className = "form-status failure";
      status.textContent = "Please review the highlighted fields and try again.";
      const firstInvalid = form.querySelector('[aria-invalid="true"]');
      if (firstInvalid) firstInvalid.focus();
      return;
    }
    const booking = {
      name: fields.name.value.trim(),
      phone: fields.phone.value.trim(),
      email: fields.email.value.trim(),
      service: fields.service.value,
      details: fields.details.value.trim(),
      submittedAt: new Date().toISOString()
    };
    // Demonstration only: retain the request in this browser; no server/email is connected.
    try {
      const requests = JSON.parse(localStorage.getItem("sydneyAutoCareRequests") || "[]");
      requests.push(booking);
      localStorage.setItem("sydneyAutoCareRequests", JSON.stringify(requests));
    } catch (error) {
      console.warn("Local storage is unavailable in this browser.", error);
    }
    status.className = "form-status success";
    status.textContent = "Thank you, " + booking.name + ". Your booking details have passed validation successfully.";
    form.reset();
    Object.keys(fields).forEach(key => showError(key, ""));
  });
})();
