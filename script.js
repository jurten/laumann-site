(function () {
  "use strict";

  // PENDIENTE: confirmar número de WhatsApp (se usa provisoriamente el mismo teléfono)
  const WHATSAPP_NUMBER = "5492215250538";

  const TRAMITE_LABELS = {
    "Jubilaciones": "jubilaciones y pensiones",
    "Reajustes": "un reajuste de haberes",
    "Amparos de Salud": "un amparo de salud",
    "Sucesiones": "una sucesión",
    "Inmobiliario": "un tema inmobiliario (compra, venta o alquiler)",
    "Otro": "una consulta"
  };

  const reduceMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  function reduceMotion() { return reduceMotionQuery.matches; }
  const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

  // ===== PREGUNTAS FRECUENTES: filtros, abrir todas y apertura suave =====
  const faqToggle = document.getElementById("faq-toggle");
  const questions = Array.from(document.querySelectorAll("#respuestas details"));
  const faqCount = document.getElementById("faq-count");

  function visibleQuestions() {
    return questions.filter(question => !question.hidden);
  }
  function updateToggle() {
    if (!faqToggle) return;
    const visible = visibleQuestions();
    const allOpen = visible.length > 0 && visible.every(question => question.open);
    faqToggle.textContent = allOpen ? "Ocultar estas respuestas" : "Mostrar estas respuestas";
  }
  if (faqToggle) {
    faqToggle.addEventListener("click", function () {
      const visible = visibleQuestions();
      const open = !visible.every(question => question.open);
      visible.forEach(question => { question.open = open; });
      updateToggle();
    });
    questions.forEach(question => question.addEventListener("toggle", updateToggle));
    faqToggle.classList.remove("hidden");
  }

  document.querySelectorAll(".faq-filters [data-topic]").forEach(function (chip, _, chips) {
    chip.addEventListener("click", function () {
      const topic = chip.getAttribute("data-topic");
      chips.forEach(other => other.setAttribute("aria-pressed", other === chip ? "true" : "false"));
      questions.forEach(function (question) {
        question.hidden = topic !== "todas" && question.getAttribute("data-topic") !== topic;
      });
      const n = visibleQuestions().length;
      if (faqCount) faqCount.textContent = n === 1 ? "Se muestra 1 pregunta." : "Se muestran " + n + " preguntas.";
      updateToggle();
    });
  });
  updateToggle();

  // La sección completa se abre y se cierra con un solo botón
  const faqSection = document.getElementById("preguntas");
  const faqExpand = document.getElementById("faq-expand");
  if (faqSection && faqExpand) {
    const expandLabel = faqExpand.querySelector("span");
    const panels = Array.from(faqSection.querySelectorAll(".faq-collapsible"));
    const closedLabel = "Ver las " + questions.length + " preguntas";
    expandLabel.textContent = closedLabel;
    faqExpand.addEventListener("click", function () {
      const open = !faqSection.classList.contains("is-open");
      faqSection.classList.toggle("is-open", open);
      faqExpand.setAttribute("aria-expanded", open ? "true" : "false");
      expandLabel.textContent = open ? "Ocultar las preguntas" : closedLabel;
      if (open && !reduceMotion()) {
        panels.forEach(function (panel) {
          if (panel.animate) panel.animate([{ opacity: 0, transform: "translateY(-8px)" }, { opacity: 1, transform: "none" }], { duration: 320, easing: EASE });
        });
      }
      if (!open) faqSection.scrollIntoView({ block: "nearest", behavior: reduceMotion() ? "auto" : "smooth" });
    });
  }

  // Apertura y cierre con altura animada (sin animación si se pidió reducir movimiento)
  questions.forEach(function (question) {
    const summary = question.querySelector("summary");
    const body = question.querySelector(".faq-body");
    if (!summary || !body || !body.animate) return;
    summary.addEventListener("click", function (e) {
      if (reduceMotion()) return;
      e.preventDefault();
      if (question.classList.contains("is-closing")) return;
      if (!question.open) {
        question.open = true;
        const h = body.scrollHeight;
        body.animate([{ height: "0px", opacity: 0 }, { height: h + "px", opacity: 1 }], { duration: 320, easing: EASE });
      } else {
        question.classList.add("is-closing");
        const anim = body.animate([{ height: body.offsetHeight + "px", opacity: 1 }, { height: "0px", opacity: 0 }], { duration: 240, easing: "ease-in" });
        anim.onfinish = function () {
          question.open = false;
          question.classList.remove("is-closing");
        };
      }
    });
  });

  // La barra móvil aparece cuando las acciones de la portada se pierden de vista.
  const quickContact = document.querySelector(".contact-bar");
  const heroActions = document.querySelector(".hero-actions");
  if (quickContact && heroActions && "IntersectionObserver" in window) {
    new IntersectionObserver(function ([entry]) {
      quickContact.hidden = entry.isIntersecting || entry.boundingClientRect.top > 0;
    }).observe(heroActions);
  }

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

  // Elige el trámite en el formulario, ajusta los enlaces de WhatsApp y lleva al formulario.
  function goToForm(value, situacion) {
    if (!tramite || !value) return false;
    const option = Array.prototype.find.call(tramite.options, function (o) { return o.value === value; });
    if (!option) return false;
    tramite.value = value;
    clearError(tramite, tramiteError);
    currentSituacion = situacion || "";
    updateWhatsappLinks(value, currentSituacion);

    const target = document.getElementById("formulario");
    if (target) {
      target.scrollIntoView({ behavior: reduceMotion() ? "auto" : "smooth", block: "start" });
      history.replaceState(null, "", "#formulario");
    }
    // Foco en el primer campo sin volver a desplazar la página
    setTimeout(function () { nombre && nombre.focus({ preventScroll: true }); }, 400);
    return true;
  }

  document.querySelectorAll("a[data-tramite]").forEach(function (link) {
    link.addEventListener("click", function (e) {
      if (goToForm(link.getAttribute("data-tramite"), link.getAttribute("data-situacion"))) e.preventDefault();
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
      submitBtn.textContent = "Enviando…";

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

        showFormMessage("Gracias. Recibimos su consulta y le respondemos a la brevedad.", false);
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

  // ===== PANEL LATERAL DE SERVICIOS =====
  const panel = document.getElementById("svc-panel");
  const panelTitle = document.getElementById("svc-panel-title");
  const panelBody = document.getElementById("svc-panel-body");
  const panelWhatsapp = panel ? panel.querySelector(".js-panel-whatsapp") : null;
  const panelForm = panel ? panel.querySelector(".js-panel-form") : null;
  let panelTramite = "";
  let panelOpener = null;

  function openPanel(id, opener) {
    const detail = document.getElementById(id);
    if (!panel || !detail || typeof panel.showModal !== "function") return false;
    const card = detail.closest(".svc-card");
    const heading = card ? card.querySelector(".svc-card-title") : null;
    panelTramite = detail.getAttribute("data-tramite") || "";
    panelTitle.textContent = heading ? heading.textContent.trim() : "";
    panelBody.innerHTML = detail.innerHTML.replace(/<(\/?)h4/g, "<$1h3"); // bajo el título h2 del panel
    panelBody.scrollTop = 0;
    if (panelWhatsapp) panelWhatsapp.setAttribute("href", whatsappUrl(whatsappText(panelTramite, "")));
    panelOpener = opener || null;
    panel.classList.remove("is-closing");
    panel.showModal();
    return true;
  }

  function closePanel(then) {
    if (!panel || !panel.open) return;
    function done() {
      panel.classList.remove("is-closing");
      panel.close();
      if (typeof then === "function") then();
      else if (panelOpener && document.contains(panelOpener)) panelOpener.focus();
    }
    if (reduceMotion()) { done(); return; }
    panel.classList.add("is-closing");
    panel.addEventListener("animationend", done, { once: true });
  }

  if (panel) {
    panel.addEventListener("cancel", function (e) { e.preventDefault(); closePanel(); });
    panel.addEventListener("click", function (e) { if (e.target === panel) closePanel(); });
    panel.querySelectorAll("[data-close-panel]").forEach(function (btn) {
      btn.addEventListener("click", function () { closePanel(); });
    });
    if (panelForm) {
      panelForm.addEventListener("click", function (e) {
        e.preventDefault();
        const value = panelTramite;
        closePanel(function () { goToForm(value, ""); });
      });
    }
  }

  document.querySelectorAll("button[data-open-panel]").forEach(function (btn) {
    btn.addEventListener("click", function () { openPanel(btn.getAttribute("data-open-panel"), btn); });
  });

  // Conservar los enlaces de situaciones y el acceso por teclado de cada control.
  document.querySelectorAll(".svc-card").forEach(function (card) {
    const action = card.querySelector(".svc-more, .btn-primary");
    if (!action) return;
    card.addEventListener("click", function (event) {
      if (event.defaultPrevented || event.target.closest("a, button")) return;
      const selection = window.getSelection();
      if (selection && !selection.isCollapsed && card.contains(selection.anchorNode)) return;
      action.click();
    });
  });

  // ===== TARJETAS DE VIDRIO (isla React) =====
  document.querySelectorAll(".svc-card, .contact-glass").forEach(function (card) {
    function light(event) {
      if (event.pointerType !== "mouse" && event.pointerType !== "pen") return;
      const bounds = card.getBoundingClientRect();
      card.style.setProperty("--light-x", (event.clientX - bounds.left) + "px");
      card.style.setProperty("--light-y", (event.clientY - bounds.top) + "px");
      card.classList.add("has-light");
    }
    function clearLight() { card.classList.remove("has-light"); }
    card.addEventListener("pointerenter", light);
    card.addEventListener("pointermove", light);
    card.addEventListener("pointerleave", clearLight);
    card.addEventListener("pointercancel", clearLight);
  });

  // React y el componente de vidrio pesan; se cargan recién cuando Servicios o Contacto se acercan
  // a la pantalla. Sin JS o si falla la carga, las tarjetas quedan con el vidrio de CSS.
  const glassSections = ["servicios", "consulta"].map(id => document.getElementById(id)).filter(Boolean);
  if (glassSections.length && "IntersectionObserver" in window) {
    const islandObserver = new IntersectionObserver(function (entries) {
      if (!entries.some(entry => entry.isIntersecting)) return;
      islandObserver.disconnect();
      const s = document.createElement("script");
      s.src = "/islands/glass.min.js";
      s.async = true;
      document.body.appendChild(s);
    }, { rootMargin: "800px 0px" });
    glassSections.forEach(section => islandObserver.observe(section));
  }

  // ===== MENÚ DE SERVICIOS (escritorio) =====
  const servicesBtn = document.getElementById("services-btn");
  const servicesMenu = document.getElementById("services-menu");
  if (servicesBtn && servicesMenu) {
    function setServicesMenu(open) {
      servicesMenu.hidden = !open;
      servicesBtn.setAttribute("aria-expanded", open ? "true" : "false");
    }
    servicesBtn.addEventListener("click", function () { setServicesMenu(servicesMenu.hidden); });
    document.addEventListener("click", function (e) {
      if (!servicesMenu.hidden && !servicesMenu.contains(e.target) && !servicesBtn.contains(e.target)) setServicesMenu(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !servicesMenu.hidden) { setServicesMenu(false); servicesBtn.focus(); }
    });
    servicesMenu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function (e) {
        setServicesMenu(false);
        const id = link.getAttribute("data-open-panel");
        if (!id) return;
        // Lleva a la tarjeta y abre su detalle
        const card = document.querySelector(link.getAttribute("href"));
        if (card) card.scrollIntoView({ behavior: reduceMotion() ? "auto" : "smooth", block: "start" });
        const opener = card ? card.querySelector("button[data-open-panel]") : null;
        if (openPanel(id, opener)) {
          e.preventDefault();
          history.replaceState(null, "", link.getAttribute("href"));
        }
      });
    });
  }

  // ===== APARICIÓN AL DESPLAZARSE (Motion inView + animate) =====
  // Motion (motion.dev) se sirve desde /vendor/motion.min.js. Sin Motion o con movimiento reducido,
  // todo queda visible en su lugar.
  const M = window.Motion;
  const OUT_EXPO = [0.22, 1, 0.36, 1];
  const chat = document.querySelector(".wa-chat");

  function showAll() {
    document.querySelectorAll(".reveal, .step, .facts").forEach(el => el.classList.add("is-in"));
    if (chat) chat.classList.add("is-played");
  }

  // Corre una sola vez por elemento
  function once(selector, run, options) {
    M.inView(selector, function (el) {
      if (el.dataset.seen) return;
      el.dataset.seen = "1";
      run(el);
    }, options);
  }

  function delayOf(el) {
    return (parseFloat(el.style.getPropertyValue("--d")) || 0) / 1000;
  }

  if (reduceMotion() || !M) {
    showAll();
  } else {
    const view = { margin: "0px 0px -10% 0px", amount: 0.15 };

    // Bloques sueltos: suben y se enfocan. Si el bloque es una cabecera de sección
    // (rótulo, título, bajada), sus partes entran en cascada.
    const RISE = { opacity: [0, 1], transform: ["translateY(20px)", "none"], filter: ["blur(6px)", "blur(0px)"] };
    once(".reveal:not(.svc-card)", function (el) {
      el.classList.add("is-in");
      // Vidrio de Contacto: ni filter ni opacidad sobre la tarjeta, porque apagan el desenfoque.
      // La tarjeta sube y se funden sus capas y su contenido.
      if (el.classList.contains("contact-glass")) {
        const parts = el.classList.contains("is-glass")
          ? Array.from(el.querySelectorAll(".glass-fill > div, :scope > :not(.glass-host)"))
          : [el];
        const timing = { duration: 0.8, delay: delayOf(el), ease: OUT_EXPO };
        M.animate(el, { transform: ["translateY(20px)", "none"] }, timing);
        M.animate(parts, { opacity: [0, 1] }, timing);
        return;
      }
      const parts = el.querySelector(":scope > .section-title") ? el.children : null;
      if (parts && parts.length > 1) {
        M.animate(parts, RISE, { duration: 0.8, delay: M.stagger(0.09, { startDelay: delayOf(el) }), ease: OUT_EXPO });
      } else {
        M.animate(el, RISE, { duration: 0.8, delay: delayOf(el), ease: OUT_EXPO });
      }
    }, view);

    // Tarjetas de servicio: en cascada
    once(".svc-grid", function (grid) {
      const cards = Array.from(grid.querySelectorAll(".svc-card"));
      cards.forEach(card => card.classList.add("is-in"));
      const opts = i => ({ duration: 0.8, delay: i * 0.08, ease: OUT_EXPO });
      const runs = cards.map(function (card, i) {
        const lift = M.animate(card, { transform: ["translateY(32px) scale(0.97)", "none"] }, opts(i));
        // Un ancestro con opacidad < 1 apaga el desenfoque del vidrio, así que en las tarjetas
        // de React se funden las capas del vidrio y no la tarjeta entera
        const layers = card.classList.contains("is-glass") ? card.querySelectorAll(".svc-glass > div") : [card];
        const fade = M.animate(layers, { opacity: [0, 1] }, opts(i));
        return Promise.all([lift.finished || lift, fade.finished || fade]);
      });
      // Al terminar, soltar las animaciones para que el hover de CSS (sin React) vuelva a mandar
      Promise.all(runs).then(function () {
        cards.forEach(card => [card].concat(Array.from(card.querySelectorAll(".svc-glass > div"))).forEach(el =>
          el.getAnimations().forEach(a => { if (!a.transitionProperty && !a.animationName) a.cancel(); })));
      });
    }, { amount: 0.1 });

    // Pasos: los números entran en cascada
    once(".steps", function (list) {
      const steps = list.querySelectorAll(".step");
      steps.forEach(step => step.classList.add("is-in"));
      M.animate(steps, { opacity: [0, 1], transform: ["translateY(18px)", "none"] }, { duration: 0.8, delay: M.stagger(0.12), ease: OUT_EXPO });
      M.animate(list.querySelectorAll(".step-num"), { opacity: [0, 1], transform: ["translateY(14px) scale(0.85)", "none"] }, { duration: 0.7, delay: M.stagger(0.12, { startDelay: 0.15 }), ease: OUT_EXPO });
    }, view);

    once(".facts", function (el) {
      el.classList.add("is-in");
      countUp(el);
    }, view);

    if (chat) once(".wa-chat", playChat, { amount: 0.4 });
  }

  // Conversación de ejemplo: el asistente saluda, la persona responde, el asistente escribe y contesta.
  function playChat(el) {
    const rows = Array.from(el.querySelectorAll(".chat-row"));
    const typing = el.querySelector(".chat-typing");
    const messages = rows.filter(row => row !== typing);
    const wait = s => new Promise(resolve => setTimeout(resolve, s * 1000));
    const enter = (row, fromX) => M.animate(row, { opacity: [0, 1], transform: ["translate(" + fromX + "px, 8px)", "none"] }, { duration: 0.45, ease: OUT_EXPO });

    messages.forEach(row => { row.style.opacity = "0"; });
    el.classList.add("is-played");

    (async function () {
      await enter(messages[0], -12);
      messages[0].style.opacity = "";
      await wait(0.5);
      await enter(messages[1], 12);
      messages[1].style.opacity = "";
      if (typing) {
        typing.hidden = false;
        await enter(typing, -12);
        await wait(1.3);
        typing.hidden = true;
      }
      await enter(messages[2], -12);
      messages[2].style.opacity = "";
    })();
  }

  function countUp(root) {
    root.querySelectorAll("[data-count]").forEach(function (el) {
      const end = parseInt(el.getAttribute("data-count"), 10);
      const start = performance.now();
      const duration = 1100;
      function frame(now) {
        const t = Math.min(1, (now - start) / duration);
        el.textContent = String(Math.round(end * (1 - Math.pow(1 - t, 3))));
        if (t < 1) requestAnimationFrame(frame);
      }
      requestAnimationFrame(frame);
    });
  }

  // ===== VIDEO DEL ESTUDIO =====
  // Solo se reproduce si no se pidió reducir el movimiento ni ahorrar datos. Se pausa fuera de pantalla
  // y tiene un botón para pausarlo (contenido en movimiento de más de 5 segundos).
  const studioVideo = document.getElementById("studio-video");
  const videoToggle = document.getElementById("video-toggle");
  if (studioVideo && videoToggle) {
    const saveData = navigator.connection && navigator.connection.saveData;
    let userPaused = false;
    let onScreen = true;

    function setToggle(paused) {
      videoToggle.setAttribute("aria-pressed", paused ? "true" : "false");
      videoToggle.querySelector("span").textContent = paused ? "Reproducir video" : "Pausar video";
    }
    function tryPlay() {
      if (userPaused || !onScreen) return;
      const p = studioVideo.play();
      if (p && p.catch) p.catch(function () { setToggle(true); });
    }

    if (!reduceMotion() && !saveData) {
      studioVideo.preload = "auto";
      videoToggle.hidden = false;
      if ("IntersectionObserver" in window) {
        new IntersectionObserver(function (entries) {
          onScreen = entries[0].isIntersecting;
          if (onScreen) tryPlay(); else studioVideo.pause();
        }).observe(studioVideo);
      } else {
        tryPlay();
      }
    } else {
      videoToggle.hidden = false;
      setToggle(true);
      userPaused = true;
    }

    studioVideo.addEventListener("play", function () { setToggle(false); });
    studioVideo.addEventListener("pause", function () { setToggle(true); });
    videoToggle.addEventListener("click", function () {
      if (studioVideo.paused) {
        userPaused = false;
        studioVideo.preload = "auto";
        tryPlay();
      } else {
        userPaused = true;
        studioVideo.pause();
        setToggle(true);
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
    window.matchMedia("(min-width: 1180px)").addEventListener("change", function (mq) {
      if (mq.matches && isOpen) closeMenu(false);
    });
  }
})();
