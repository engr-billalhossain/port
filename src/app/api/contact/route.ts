import { contactFormSchema } from "@/lib/contact-schema";

export async function POST(request: Request) {
  let payload: unknown;

  try {
    payload = await request.json();
  } catch {
    return Response.json({ error: "The request body must be valid JSON." }, { status: 400 });
  }

  const parsed = contactFormSchema.safeParse(payload);

  if (!parsed.success) {
    return Response.json(
      {
        error: "Please review the form fields and try again.",
        fields: parsed.error.flatten().fieldErrors,
      },
      { status: 400 },
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  const recipient = process.env.CONTACT_EMAIL;
  const sender = process.env.CONTACT_FROM_EMAIL;

  if (!apiKey || !recipient || !sender) {
    return Response.json(
      {
        error:
          "Contact email is not configured yet. Please email directly using the address on this page.",
      },
      { status: 503 },
    );
  }

  const { name, email, subject, message } = parsed.data;

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: sender,
        to: [recipient],
        reply_to: email,
        subject: `Portfolio contact: ${subject}`,
        text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
      }),
      cache: "no-store",
      signal: AbortSignal.timeout(10_000),
    });

    if (!response.ok) {
      console.error("Resend rejected a contact message with status", response.status);
      return Response.json(
        { error: "The email service could not send your message. Please try again later." },
        { status: 502 },
      );
    }

    return Response.json({ message: "Your message has been sent." }, { status: 200 });
  } catch (error) {
    console.error("Contact email delivery failed:", error);
    return Response.json(
      { error: "The email service is temporarily unavailable. Please try again later." },
      { status: 502 },
    );
  }
}
