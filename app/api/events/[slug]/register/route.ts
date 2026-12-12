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

    const payload = {
      full_name: fullName,
      phone_number: phoneNumber,
      state_country: stateCountry,
      heard_about_us: heardAboutUs,
      country_and_state: stateCountry,
      country,
      state: state || country,
      how_did_you_hear: heardAboutUs,
      referral_source: heardAboutUs,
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
