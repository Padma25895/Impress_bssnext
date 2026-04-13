import nodemailer from "nodemailer";

const isValidEmail = (value) => {
  if (typeof value !== "string") return false;
  const email = value.trim();
  if (!email) return false;
  // pragmatic validation (not RFC exhaustive)
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
};

const htmlResponse = (html, status = 200) =>
  new Response(html, {
    status,
    headers: {
      "content-type": "text/html; charset=utf-8",
      "cache-control": "no-store",
    },
  });

export async function POST(request) {
  try {
    const contentType = request.headers.get("content-type") || "";

    let email = "";
    if (contentType.includes("application/json")) {
      const body = await request.json();
      email = body?.email || "";
    } else {
      const form = await request.formData();
      email = form.get("email") || "";
    }

    if (!isValidEmail(email)) {
      return htmlResponse(
        '<div class="text-danger">Please enter a valid email address.</div>',
        400
      );
    }

    const host = process.env.SMTP_HOST;
    const port = Number(process.env.SMTP_PORT || 587);
    const secure =
      String(process.env.SMTP_SECURE || "false").toLowerCase() === "true";
    const user = process.env.SMTP_USER;
    const pass = process.env.SMTP_PASS;
    const from = process.env.SMTP_FROM || user;
    const to = process.env.SUBSCRIBE_TO || "padma@impressbss.com";

    if (!host || !user || !pass || !to) {
      return htmlResponse(
        '<div class="text-danger">Email service is not configured.</div>',
        500
      );
    }

    const transporter = nodemailer.createTransport({
      host,
      port,
      secure,
      auth: { user, pass },
    });

    await transporter.sendMail({
      from,
      to,
      subject: "New newsletter subscription",
      text: `New subscriber: ${String(email).trim()}`,
      replyTo: String(email).trim(),
    });

    return htmlResponse(
      '<div class="text-success">Thanks! You have been subscribed.</div>',
      200
    );
  } catch (err) {
    console.error("Subscribe error:", err);
    return htmlResponse(
      '<div class="text-danger">Something went wrong. Please try again.</div>',
      500
    );
  }
}
