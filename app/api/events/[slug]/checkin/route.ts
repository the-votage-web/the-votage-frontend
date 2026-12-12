import { NextRequest, NextResponse } from "next/server";
import { EVENTS_API_BASE, SLUG_PATTERN } from "@/lib/events/config";

/**
 * Generic check-in proxy: POST /api/events/<slug>/checkin
 * Accepts either { phone_number } (JSON API) or { message } (ChatWidget).
 */
export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  let isChatMessage = false;

  if (!SLUG_PATTERN.test(slug)) {
    return NextResponse.json({ detail: "Unknown event." }, { status: 404 });
  }

  try {
    const body = await req.json().catch(() => ({}));
    isChatMessage = typeof body.message === "string";
    let phoneNumber = "";

    if (isChatMessage) {
      const rawText = body.message.trim();
      if (rawText.toLowerCase() === "end session") {
        return NextResponse.json({
          reply:
            "Session ended. Please type your registered phone number whenever you're ready to check in.",
        });
      }
      const match = rawText.match(/(?:\+?\d[\d\s-]{6,16}\d|\d{8,15})/);
      if (!match) {
        return NextResponse.json({
          reply:
            "Hi! 👋 To check in, please type your registered phone number (e.g. 08012345678).",
        });
      }
      phoneNumber = match[0].replace(/[\s-]/g, "");
    } else {
      phoneNumber = String(body.phone_number || body.phone || "").trim();
      if (!phoneNumber) {
        return NextResponse.json(
          { detail: "Phone number is required for check-in." },
          { status: 422 }
        );
      }
    }

    const upstream = await fetch(`${EVENTS_API_BASE}/api/events/checkin`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ phone_number: phoneNumber, event_name: slug }),
    });
    const status = upstream.status;
    const data = await upstream.json().catch(() => null);

    if (!isChatMessage) {
      return NextResponse.json(data || { detail: upstream.statusText }, { status });
    }
    if (status === 200) {
      return NextResponse.json({ reply: data?.detail || "Check-in successful! Welcome." });
    }
    if (status === 404) {
      return NextResponse.json({
        reply:
          data?.detail ||
          `We couldn't find a registration with phone number ${phoneNumber}. Please register for the event first.`,
      });
    }
    return NextResponse.json({
      reply:
        data?.detail ||
        data?.message ||
        "Sorry, we couldn't complete your check-in. Please verify your phone number and try again.",
    });
  } catch (error) {
    console.error(`Error proxying check-in for ${slug}:`, error);
    if (isChatMessage) {
      return NextResponse.json({
        reply:
          "We are having trouble connecting to the check-in server right now. Please try again shortly or use the Registration tab.",
      });
    }
    return NextResponse.json(
      { detail: "An unexpected server error occurred. Please try again later." },
      { status: 500 }
    );
  }
}
