(function () {
  "use strict";

  // PENDIENTE: confirmar número de WhatsApp (se usa provisoriamente el mismo teléfono)
  const WHATSAPP_NUMBER = "5492215250538";
  const TIMEZONE = "America/Argentina/Buenos_Aires";
  const OPEN_HOUR = 9;
  const CLOSE_HOUR = 16;

  const TRAMITE_LABELS = {
    "Jubilaciones": "jubilaciones y pensiones",
    "Reajustes": "un reajuste de haberes",
    "Amparos de Salud": "un amparo de salud",
    "Sucesiones": "una sucesión",
    "Inmobiliario": "un tema inmobiliario (compra, venta o alquiler)",
    "Otro": "una consulta"
  };

  // ===== WHATSAPP =====
  function whatsappUrl(text) {
    return "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(text);
  }

  function whatsappText(tramite, situacion) {
    if (situacion) return "Hola, les escribo al estudio porque " + situacion + ".";
    if (tramite && TRAMITE_LABELS[tramite]) {
      return "Hola, quería hacer una consulta al estudio sobre " + TRAMITE_LABELS[tramite] + ".";
    }
    return "Hola, quería hacer una consulta al estudio.";
  }

  function updateWhatsappLinks(tramite, situacion) {
    const url = whatsappUrl(whatsappText(tramite, situacion));
    document.querySelectorAll(".js-whatsapp").forEach(function (link) {
      link.setAttribute("href", url);
    });
  }

  // ===== ESTADO "ATENDIENDO AHORA" =====
  function nowInArgentina() {
    const parts = new Intl.DateTimeFormat("en-US", {
      timeZone: TIMEZONE,
      weekday: "short",
      hour: "numeric",
      hourCycle: "h23"
    }).formatToParts(new Date());
    const get = function (type) {
      const part = parts.find(function (p) { return p.type === type; });
      return part ? part.value : "";
    };
    return { weekday: get("weekday"), hour: parseInt(get("hour"), 10) };
  }

  function updateStatus() {
    const text = document.getElementById("status-text");
    const dot = document.getElementById("status-dot");
    if (!text || !dot) return;

    const now = nowInArgentina();
    const isWeekday = ["Mon", "Tue", "Wed", "Thu", "Fri"].indexOf(now.weekday) !== -1;
    const isOpen = isWeekday && now.hour >= OPEN_HOUR && now.hour < CLOSE_HOUR;

    let message;
    if (isOpen) {
      message = "Atendiendo ahora";
    } else if (isWeekday && now.hour < OPEN_HOUR) {
      message = "Le respondemos hoy desde las 9 hs";
    } else if (now.weekday === "Fri" || now.weekday === "Sat" || now.weekday === "Sun") {
      message = "Le respondemos el lunes desde las 9 hs";
    } else {
      message = "Le respondemos mañana desde las 9 hs";
    }

    text.textContent = message;
    dot.classList.toggle("bg-[#5BD38D]", isOpen);
    dot.classList.toggle("bg-accent-soft", !isOpen);
  }

  updateStatus();
  setInterval(updateStatus, 60 * 1000);

  // ===== TAMAÑO DE LETRA =====
  const TEXT_SIZES = ["normal", "grande", "muy-grande"];
  const sizeButtons = document.querySelectorAll(".text-size-btn");

  function applyTextSize(size) {
    if (TEXT_SIZES.indexOf(size) === -1) size = "normal";
    if (size === "normal") {
      document.documentElement.removeAttribute("data-text-size");
    } else {
      document.documentElement.setAttribute("data-text-size", size);
    }
    sizeButtons.forEach(function (btn) {
      btn.setAttribute("aria-pressed", btn.getAttribute("data-size") === size ? "true" : "false");
    });
    try { localStorage.setItem("textSize", size); } catch (e) { /* sin almacenamiento */ }
  }

  applyTextSize(document.documentElement.getAttribute("data-text-size") || "normal");
  sizeButtons.forEach(function (btn) {
    btn.addEventListener("click", function () { applyTextSize(btn.getAttribute("data-size")); });
  });

  // ===== FORM ELEMENTS =====
  const form = document.getElementById("contact-form");
  const nombre = document.getElementById("nombre");
  const email = document.getElementById("email");
  const telefono = document.getElementById("telefono");
  const tramite = document.getElementById("tramite");
  const mensaje = document.getElementById("mensaje");
  const submitBtn = document.getElementById("submit-btn");
  const formMessage = document.getElementById("form-message");

  const nombreError = document.getElementById("nombre-error");
  const emailError = document.getElementById("email-error");
  const telefonoError = document.getElementById("telefono-error");
  const tramiteError = document.getElementById("tramite-error");
  const mensajeError = document.getElementById("mensaje-error");

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const phoneRegex = /^[\d\s()+-]{6,20}$/;

  // ===== PRESELECCIÓN DE TRÁMITE (tarjetas y links del hero) =====
  let currentSituacion = "";

  document.querySelectorAll("[data-tramite]").forEach(function (link) {
    link.addEventListener("click", function (e) {
      const value = link.getAttribute("data-tramite");
      if (!tramite || !value) return;
      const option = Array.prototype.find.call(tramite.options, function (o) { return o.value === value; });
      if (!option) return;

      e.preventDefault();
      tramite.value = value;
      clearError(tramite, tramiteError);
      currentSituacion = link.getAttribute("data-situacion") || "";
      updateWhatsappLinks(value, currentSituacion);

      const target = document.getElementById("consulta");
      if (target) {
        const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
        history.replaceState(null, "", "#consulta");
      }
      // Foco en el primer campo sin volver a desplazar la página
      setTimeout(function () { nombre && nombre.focus({ preventScroll: true }); }, 400);
    });
  });

  if (tramite) {
    tramite.addEventListener("change", function () {
      currentSituacion = "";
      updateWhatsappLinks(tramite.value, "");
    });
  }

  // ===== HELPERS =====
  function showError(input, errorElement, message) {
    errorElement.textContent = message;
    errorElement.classList.remove("hidden");
    input.classList.add("border-error");
    input.setAttribute("aria-invalid", "true");
  }

  function clearError(input, errorElement) {
    errorElement.textContent = "";
    errorElement.classList.add("hidden");
    input.classList.remove("border-error");
    input.removeAttribute("aria-invalid");
  }

  function showFormMessage(message, isError) {
    formMessage.textContent = message;
    formMessage.classList.remove("hidden", "text-error", "text-navy");
    formMessage.classList.add(isError ? "text-error" : "text-navy");
  }

  // ===== FORM SUBMIT =====
  if (form) {
    form.addEventListener("submit", async function (e) {
      e.preventDefault();

      let isValid = true;
      let firstInvalid = null;

      const nombreValue = nombre.value.trim();
      const emailValue = email.value.trim();
      const telefonoValue = telefono.value.trim();
      const tramiteValue = tramite.value.trim();
      const mensajeValue = mensaje.value.trim();

      clearError(nombre, nombreError);
      clearError(email, emailError);
      clearError(telefono, telefonoError);
      clearError(tramite, tramiteError);
      clearError(mensaje, mensajeError);
      formMessage.classList.add("hidden");

      function fail(input, errorElement, message) {
        showError(input, errorElement, message);
        isValid = false;
        if (!firstInvalid) firstInvalid = input;
      }

      // ===== VALIDATION =====
      if (!nombreValue) {
        fail(nombre, nombreError, "Por favor, escriba su nombre.");
      }

      if (!telefonoValue && !emailValue) {
        fail(telefono, telefonoError, "Déjenos un WhatsApp o un email para poder responderle.");
      } else if (telefonoValue && !phoneRegex.test(telefonoValue)) {
        fail(telefono, telefonoError, "Revise el número. Ejemplo: 221 123 4567");
      }

      if (emailValue && !emailRegex.test(emailValue)) {
        fail(email, emailError, "Revise el email. Ejemplo: nombre@correo.com");
      }

      if (!tramiteValue) {
        fail(tramite, tramiteError, "Elija sobre qué es su consulta.");
      }

      if (!isValid) {
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      // ===== LOADING STATE =====
      submitBtn.disabled = true;
      submitBtn.textContent = "Enviando...";

      try {
        const tokenInput = document.querySelector('[name="cf-turnstile-response"]');
        const companyInput = document.getElementById("company");
        const payload = {
          nombre: nombreValue,
          email: emailValue,
          telefono: telefonoValue,
          tramite: tramiteValue,
          mensaje: mensajeValue,
          company: companyInput ? companyInput.value : "",
          turnstileToken: tokenInput ? tokenInput.value : ""
        };

        const res = await fetch("/api/contact", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        });

        if (!res.ok) {
          throw new Error("Error al enviar");
        }

        form.reset();
        if (window.turnstile && typeof window.turnstile.reset === "function") {
          window.turnstile.reset();
        }
        updateWhatsappLinks("", "");

        showFormMessage("¡Gracias! Recibimos su consulta y le respondemos a la brevedad.", false);
      } catch (error) {
        showFormMessage(
          "No pudimos recibir su consulta en este momento. Pruebe de nuevo o escríbanos por WhatsApp.",
          true
        );
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = "Enviar consulta";
      }
    });
  }

  // ===== MOBILE MENU =====
  const menuBtn = document.getElementById("menu-btn");
  const mobileMenu = document.getElementById("mobile-menu");
  const closeMenuBtn = document.getElementById("close-menu-btn");

  if (menuBtn && mobileMenu) {
    let isOpen = false;

    function openMenu() {
      mobileMenu.classList.remove("opacity-0", "pointer-events-none", "invisible");
      mobileMenu.classList.add("opacity-100");
      mobileMenu.removeAttribute("aria-hidden");
      menuBtn.setAttribute("aria-expanded", "true");
      document.body.classList.add("overflow-hidden");
      isOpen = true;
      if (closeMenuBtn) closeMenuBtn.focus();
    }

    function closeMenu(returnFocus) {
      mobileMenu.classList.add("opacity-0", "pointer-events-none", "invisible");
      mobileMenu.classList.remove("opacity-100");
      mobileMenu.setAttribute("aria-hidden", "true");
      menuBtn.setAttribute("aria-expanded", "false");
      document.body.classList.remove("overflow-hidden");
      isOpen = false;
      if (returnFocus) menuBtn.focus();
    }

    menuBtn.addEventListener("click", function () {
      isOpen ? closeMenu(true) : openMenu();
    });

    if (closeMenuBtn) {
      closeMenuBtn.addEventListener("click", function () { closeMenu(true); });
    }

    mobileMenu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () { closeMenu(false); });
    });

    mobileMenu.addEventListener("click", function (e) {
      if (e.target === mobileMenu) closeMenu(true);
    });

    document.addEventListener("keydown", function (e) {
      if (!isOpen) return;
      if (e.key === "Escape") {
        closeMenu(true);
        return;
      }
      // Mantener el foco dentro del menú abierto
      if (e.key === "Tab") {
        const focusables = mobileMenu.querySelectorAll("a, button");
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });

    // Si se agranda la ventana a escritorio con el menú abierto, cerrarlo
    window.matchMedia("(min-width: 1024px)").addEventListener("change", function (mq) {
      if (mq.matches && isOpen) closeMenu(false);
    });
  }
})();
