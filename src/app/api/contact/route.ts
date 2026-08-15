import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/contact-schema";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const parsed = contactSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: "Invalid submission.", issues: parsed.error.flatten() },
      { status: 400 }
    );
  }

  // TODO: Wire this up to a real email/booking service (e.g. Resend, SendGrid,
  // or a CRM webhook). Requires an API key — see .env.example.
  // For now the submission is logged server-side so nothing is silently lost.
  console.log("New IMswimming contact request:", parsed.data);

  return NextResponse.json({ ok: true });
}
