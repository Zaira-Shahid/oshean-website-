import { NextResponse } from "next/server";

// Validates an enquiry. Delivery (email / CRM) is not wired yet: connect it here.
export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const name = String(body?.name ?? "").trim();
  const email = String(body?.email ?? "").trim();

  if (!name || !/^\S+@\S+\.\S+$/.test(email)) {
    return NextResponse.json({ ok: false, error: "Invalid enquiry" }, { status: 400 });
  }
  return NextResponse.json({ ok: true });
}
