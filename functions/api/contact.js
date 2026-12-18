export async function onRequestPost(context) {
  const { request, env } = context;

  try {
    const body = await request.json();

    const {
      nombre = "",
      email = "",
      telefono = "",
      tramite = "",
      mensaje = "",
      company = "",
      turnstileToken = ""
    } = body;

    // Honeypot anti-spam
    if (company) {
      return jsonResponse({ error: "Spam detected" }, 400);
    }

    const cleanEmail = String(email).trim();
    const cleanTelefono = String(telefono).trim();

    // Required fields: nombre, trámite y al menos un medio de contacto (teléfono o email)
    if (!String(nombre).trim() || !String(tramite).trim()) {
      return jsonResponse({ error: "Missing required fields" }, 400);
    }
    if (!cleanEmail && !cleanTelefono) {
      return jsonResponse({ error: "Missing contact (telefono or email)" }, 400);
    }

    // Trámites aceptados (deben coincidir con las opciones del formulario)
    const TRAMITES = ["Jubilaciones", "Reajustes", "Amparos de Salud", "Sucesiones", "Inmobiliario", "Otro"];
    if (!TRAMITES.includes(String(tramite).trim())) {
      return jsonResponse({ error: "Invalid tramite" }, 400);
    }

    // Email validation (solo si se informó)
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (cleanEmail && !emailRegex.test(cleanEmail)) {
      return jsonResponse({ error: "Invalid email" }, 400);
    }

    // Phone validation (solo si se informó)
    const phoneRegex = /^[\d\s()+-]{6,20}$/;
    if (cleanTelefono && !phoneRegex.test(cleanTelefono)) {
      return jsonResponse({ error: "Invalid phone" }, 400);
    }

    // Turnstile validation
    if (!turnstileToken) {
      return jsonResponse({ error: "Missing Turnstile token" }, 400);
    }

    const verifyRes = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded"
        },
        body: new URLSearchParams({
          secret: env.TURNSTILE_SECRET_KEY,
          response: turnstileToken,
          remoteip: request.headers.get("CF-Connecting-IP") || ""
        })
      }
    );

    const verifyData = await verifyRes.json();

    if (!verifyData.success) {
      return jsonResponse(
        {
          error: "Turnstile verification failed",
          details: verifyData["error-codes"] || []
        },
        400
      );
    }

    // 1) Email to the firm
    const notifyFirmResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        from: "Laumann Web <consultas@send.laumannasociados.com.ar>",
        to: [env.CONTACT_TO_EMAIL],
        subject: "Nueva consulta desde la web",
        html: `
          <h2>Nueva consulta desde la web</h2>
          <p><strong>Nombre:</strong> ${escapeHtml(nombre)}</p>
          <p><strong>WhatsApp:</strong> ${escapeHtml(cleanTelefono) || "No proporcionado"}</p>
          <p><strong>Email:</strong> ${escapeHtml(cleanEmail) || "No proporcionado"}</p>
          <p><strong>Trámite:</strong> ${escapeHtml(tramite)}</p>
          <p><strong>Situación:</strong><br>
            ${mensaje ? escapeHtml(mensaje) : "No especificada"}
          </p>
        `,
        ...(cleanEmail ? { reply_to: cleanEmail } : {})
      })
    });

    if (!notifyFirmResponse.ok) {
      const errorText = await notifyFirmResponse.text();
      return jsonResponse(
        { error: "Email send failed", detail: errorText },
        502
      );
    }

    // 2) Auto-reply to the user (best effort, solo si dejó email)
    if (cleanEmail) try {
      const autoReplyResponse = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${env.RESEND_API_KEY}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          from: "Estudio Jurídico Laumann & Asociados <consultas@send.laumannasociados.com.ar>",
          to: [cleanEmail],
          subject: "Hemos recibido su consulta",
          html: `
            <p>Hola ${escapeHtml(nombre)},</p>

            <p>Gracias por comunicarse con el Estudio Jurídico Laumann & Asociados.</p>

            <p>Hemos recibido su consulta correctamente y será revisada a la brevedad.</p>

            <p>Nos estaremos comunicando con usted por este medio o telefónicamente, en caso de haberlo informado.</p>

            <p>Saludos cordiales,<br>Estudio Jurídico Laumann & Asociados</p>
          `
        })
      });

      if (!autoReplyResponse.ok) {
        const autoReplyError = await autoReplyResponse.text();
        console.log("Auto-reply failed:", autoReplyError);
      }
    } catch (autoReplyError) {
      console.log(
        "Auto-reply request failed:",
        autoReplyError instanceof Error ? autoReplyError.message : String(autoReplyError)
      );
    }

    return jsonResponse({ success: true }, 200);
  } catch (error) {
    return jsonResponse(
      {
        error: "Server error",
        detail: error instanceof Error ? error.message : String(error)
      },
      500
    );
  }
}

function jsonResponse(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json"
    }
  });
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}
