import { NextRequest, NextResponse } from "next/server";
import { EVENTS_API_BASE, SLUG_PATTERN } from "@/lib/events/config";

/** Generic registration proxy: POST /api/events/<slug>/register */
export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  if (!SLUG_PATTERN.test(slug)) {
    return NextResponse.json({ detail: "Unknown event." }, { status: 404 });
  }

  try {
    const body = await req.json().catch(() => ({}));

    const fullName = String(body.full_name || body.fullName || "").trim();
    const phoneNumber = String(body.phone_number || body.phone || "").trim();
    const heardAboutUs = String(
      body.heard_about_us ||
        body.heardAboutUs ||
        body.how_did_you_hear ||
        body.howDidYouHear ||
        body.referral_source ||
        ""
    ).trim();
    const stateCountry = String(
      body.state_country ||
        body.stateCountry ||
        body.country_and_state ||
        body.countryAndState ||
        ""
    ).trim();

    const email = String(body.email || "").trim().toLowerCase();
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { detail: "Please enter a valid email address, or leave it blank." },
        { status: 422 }
      );
    }

    if (!fullName || !phoneNumber) {
      return NextResponse.json(
        { detail: "Full name and phone number are required." },
        { status: 422 }
      );
    }

    let country = String(body.country || "").trim();
    let state = String(body.state || "").trim();
    if (stateCountry) {
      const parts = stateCountry.split(",").map((p) => p.trim()).filter(Boolean);
      if (parts.length >= 2) {
        state = state || parts[0];
        country = country || parts[1];
      } else if (parts.length === 1) {
        state = state || parts[0];
        country = country || parts[0];
      }
    }
    if (!country) country = "Nigeria";

    // Optional event-specific answers, e.g. { attend_day_2: true }
    let responses: Record<string, string | number | boolean> | undefined;
    if (body.responses && typeof body.responses === "object" && !Array.isArray(body.responses)) {
      const clean: Record<string, string | number | boolean> = {};
      for (const [key, value] of Object.entries(body.responses as Record<string, unknown>).slice(0, 20)) {
        if (!/^[a-z0-9_]{1,40}$/.test(key)) continue;
        if (typeof value === "boolean" || (typeof value === "number" && Number.isFinite(value))) {
          clean[key] = value;
        } else if (typeof value === "string" && value.trim()) {
          clean[key] = value.trim().slice(0, 200);
        }
      }
      if (Object.keys(clean).length) responses = clean;
    }

    const payload = {
      full_name: fullName,
      phone_number: phoneNumber,
      ...(email ? { email } : {}),
      state_country: stateCountry,
      heard_about_us: heardAboutUs,
      country_and_state: stateCountry,
      country,
      state: state || country,
      how_did_you_hear: heardAboutUs,
      referral_source: heardAboutUs,
      ...(responses ? { responses } : {}),
    };

    const upstream = await fetch(`${EVENTS_API_BASE}/api/events/${slug}/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await upstream.json().catch(() => null);
    return NextResponse.json(data || { detail: upstream.statusText }, {
      status: upstream.status,
    });
  } catch (error) {
    console.error(`Error proxying registration for ${slug}:`, error);
    return NextResponse.json(
      { detail: "An unexpected server error occurred. Please try again later." },
      { status: 500 }
    );
  }
}
