import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }
  const { fullName, email, message } = req.body;
  try {
    await resend.emails.send({
      from: "Afif Luxury Estates <onboarding@resend.dev>",
      to: ["partners@afifluxuryestates.com"],
      subject: "New Luxury Property Inquiry",
      html: `<h2>New Lead</h2><p><strong>Name:</strong> ${fullName}</p><p><strong>Email:</strong> ${email}</p><p><strong>Message:</strong><br/>${message}</p>`
    });
    return res.status(200).json({ success: true });
  } catch (err) {
    return res.status(500).json({ error: "Email failed" });
  }
}
