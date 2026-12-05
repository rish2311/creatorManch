import "server-only";

type SendEmailInput = {
  to: string;
  subject: string;
  text: string;
  html?: string;
};

/**
 * Minimal transactional email sender.
 * Uses Resend when RESEND_API_KEY is set; otherwise logs the payload for local/dev.
 */
export async function sendEmail(input: SendEmailInput): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY;
  const from =
    process.env.EMAIL_FROM ?? "CreatorManch <onboarding@resend.dev>";

  if (!apiKey) {
    console.info("[email] RESEND_API_KEY unset — logging message instead", {
      to: input.to,
      subject: input.subject,
      text: input.text,
    });
    return;
  }

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: input.to,
      subject: input.subject,
      text: input.text,
      html: input.html ?? `<p>${input.text}</p>`,
    }),
  });

  if (!response.ok) {
    const body = await response.text();
    console.error("[email] Resend failed:", response.status, body);
    throw new Error("Failed to send email");
  }
}
