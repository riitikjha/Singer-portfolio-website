import { NextResponse } from "next/server";

interface BookingPayload {
  name?: string;
  email?: string;
  phone?: string;
  eventType?: string;
  eventDate?: string;
  location?: string;
  message?: string;
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as BookingPayload;

    const name = body.name?.trim() ?? "";
    const email = body.email?.trim() ?? "";
    const phone = body.phone?.trim() ?? "";
    const eventType = body.eventType?.trim() ?? "";
    const eventDate = body.eventDate?.trim() ?? "";
    const location = body.location?.trim() ?? "";
    const message = body.message?.trim() ?? "";

    if (
      name.length < 2 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      phone.length < 7 ||
      location.length < 2 ||
      message.length < 8
    ) {
      return NextResponse.json(
        { ok: false, error: "Please complete all required enquiry fields." },
        { status: 400 }
      );
    }

    const webhookUrl = process.env.BOOKING_WEBHOOK_URL;
    let forwarded = false;

    if (webhookUrl) {
      const res = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          artist: "Gavaiya",
          name,
          email,
          phone,
          eventType,
          eventDate,
          location,
          message,
          receivedAt: new Date().toISOString(),
        }),
      });
      forwarded = res.ok;
    }

    return NextResponse.json({
      ok: true,
      forwarded,
      referenceId: `GVY-${Date.now().toString(36).toUpperCase()}`,
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Unable to process booking request." },
      { status: 500 }
    );
  }
}
