/** Form delivery through Web3Forms (https://web3forms.com). The key is set in .env.local. */
const ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY ?? "";

/** False while the key is missing or still the placeholder from .env.example. */
export const isFormConfigured = ACCESS_KEY.length > 0 && !ACCESS_KEY.startsWith("YOUR_");

/**
 * Sends one submission. `fields` become the rows of the email (their keys are the labels).
 * Throws if the form isn't configured or Web3Forms rejects the submission.
 */
export async function submitToWeb3Forms(
  meta: { subject: string; fromName: string; replyTo: string; botcheck: string },
  fields: Record<string, string>,
) {
  if (!isFormConfigured) {
    console.warn("Forms: set NEXT_PUBLIC_WEB3FORMS_KEY in .env.local and rebuild.");
    throw new Error("Form not configured");
  }
  const res = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      access_key: ACCESS_KEY,
      subject: meta.subject,
      from_name: meta.fromName,
      ...(meta.replyTo && { replyto: meta.replyTo }),
      ...fields,
      botcheck: meta.botcheck,
    }),
  });
  const data = (await res.json()) as { success?: boolean };
  if (!res.ok || !data.success) throw new Error("Submission failed");
}
