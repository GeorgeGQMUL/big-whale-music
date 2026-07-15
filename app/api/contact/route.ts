import { resend } from "@/lib/resend";

export async function POST() {
  await resend.emails.send({
    from: "onboarding@resend.dev",
    to: "your-email@example.com",
    subject: "New band enquiry",
    text: "Someone contacted the band!",
  });

  return Response.json({
    success: true,
  });
}