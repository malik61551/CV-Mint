import { NextResponse } from "next/server";
import { Resend } from "resend";
import { contactFormSchema } from "@/lib/schemas";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const parsed = contactFormSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Please check the form for errors.", issues: parsed.error.flatten() },
      { status: 422 }
    );
  }

  // Honeypot: if this hidden field is filled, silently accept without sending.
  if (parsed.data.website) {
    return NextResponse.json({ success: true });
  }

  const { name, email, phone, country, service, message } = parsed.data;

  const apiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL || "daksh070124@gmail.com";
  const fromEmail = process.env.CONTACT_FROM_EMAIL || "CV Mint <onboarding@resend.dev>";

  if (!apiKey) {
    console.error(
      "RESEND_API_KEY is not set. Add it to your environment variables to enable email delivery."
    );
    return NextResponse.json(
      { error: "Email service is not configured yet. Please try again later." },
      { status: 500 }
    );
  }

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      replyTo: email,
      subject: "New CV Mint Inquiry",
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 560px; margin: 0 auto;">
          <h2 style="color:#0B3D91;">New CV Mint Inquiry</h2>
          <table style="width:100%; border-collapse: collapse;">
            <tbody>
              <tr><td style="padding:8px 0; font-weight:bold; width:120px;">Name</td><td style="padding:8px 0;">${escapeHtml(name)}</td></tr>
              <tr><td style="padding:8px 0; font-weight:bold;">Email</td><td style="padding:8px 0;">${escapeHtml(email)}</td></tr>
              <tr><td style="padding:8px 0; font-weight:bold;">Phone</td><td style="padding:8px 0;">${escapeHtml(phone)}</td></tr>
              <tr><td style="padding:8px 0; font-weight:bold;">Country</td><td style="padding:8px 0;">${escapeHtml(country)}</td></tr>
              <tr><td style="padding:8px 0; font-weight:bold;">Service</td><td style="padding:8px 0;">${escapeHtml(service)}</td></tr>
            </tbody>
          </table>
          <p style="font-weight:bold; margin-top:16px;">Message</p>
          <p style="white-space: pre-wrap; line-height:1.6;">${escapeHtml(message)}</p>
        </div>
      `,
    });

    if (error) {
      console.error("Resend error:", error);
      return NextResponse.json(
        { error: "We couldn't send your message right now. Please try again." },
        { status: 502 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Contact form error:", err);
    return NextResponse.json(
      { error: "Something went wrong. Please try again shortly." },
      { status: 500 }
    );
  }
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
