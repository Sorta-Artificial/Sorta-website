// Receives contact form submissions.
// To deliver email, set RESEND_API_KEY and CONTACT_TO_EMAIL (and optionally CONTACT_FROM_EMAIL).
// Without them, submissions are logged in development and rejected in production.

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function field(data: FormData, name: string, max: number) {
  const value = data.get(name);
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export async function POST(request: Request) {
  let data: FormData;
  try {
    data = await request.formData();
  } catch {
    return Response.json({ message: "Invalid submission." }, { status: 400 });
  }

  // Honeypot filled in: pretend success so bots learn nothing.
  if (field(data, "company_website", 200)) {
    return Response.json({ ok: true });
  }

  const name = field(data, "name", 100);
  const organisation = field(data, "organisation", 120);
  const email = field(data, "email", 200);
  const message = field(data, "message", 3000);

  if (!name || !EMAIL_RE.test(email) || message.length < 10) {
    return Response.json(
      { message: "Please provide your name, a valid email address and a message of at least 10 characters." },
      { status: 400 },
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;

  if (!apiKey || !to) {
    if (process.env.NODE_ENV !== "production") {
      console.info("[contact] Email delivery not configured. Submission:", { name, organisation, email, message });
      return Response.json({ ok: true });
    }
    return Response.json(
      { message: "Our contact form is temporarily unavailable. Please email us directly." },
      { status: 503 },
    );
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM_EMAIL ?? "Sorta Website <onboarding@resend.dev>",
      to: [to],
      reply_to: email,
      subject: `New enquiry from ${name}${organisation ? ` (${organisation})` : ""}`,
      text: `Name: ${name}\nOrganisation: ${organisation || "-"}\nEmail: ${email}\n\n${message}`,
    }),
  });

  if (!res.ok) {
    console.error("[contact] Email provider error", res.status, await res.text().catch(() => ""));
    return Response.json({ message: "We couldn't send your message. Please email us directly." }, { status: 502 });
  }

  return Response.json({ ok: true });
}
