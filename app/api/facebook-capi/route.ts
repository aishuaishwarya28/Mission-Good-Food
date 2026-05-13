// app/api/facebook/capi/route.ts
import { type NextRequest, NextResponse } from "next/server";
import crypto from "crypto";

const PIXEL_ID = process.env.NEXT_PUBLIC_FB_PIXEL_ID!;
const ACCESS_TOKEN = process.env.FB_CAPI_ACCESS_TOKEN!;
const TEST_CODE = process.env.FB_CAPI_TEST_CODE; // optional

if (!PIXEL_ID || !ACCESS_TOKEN) {
  throw new Error("Facebook CAPI env vars missing");
}

/** Hash any PII (email, phone, etc.) */
const hash = (s: string) =>
  crypto.createHash("sha256").update(s.toLowerCase().trim()).digest("hex");

export async function POST(req: NextRequest) {
  try {
    const {
      eventName,
      eventData,
      userAgent,
      clientIp,
      fbp,
      fbc,
      url,
    }: {
      eventName: string;
      eventData: Record<string, any>;
      userAgent: string;
      clientIp: string;
      fbp?: string;
      fbc?: string;
      url?: string;
    } = await req.json();

    if (!eventName) {
      return NextResponse.json(
        { error: "eventName required" },
        { status: 400 }
      );
    }

    const payload = {
      data: [
        {
          event_name: eventName,
          event_time: Math.floor(Date.now() / 1000),
          action_source: "website",
          event_source_url: url ?? "",
          user_data: {
            client_ip_address: clientIp ?? "",
            client_user_agent: userAgent ?? "",
            ...(fbp && { fbp }),
            ...(fbc && { fbc }),
          },
          custom_data: eventData,
        },
      ],
      ...(TEST_CODE && { test_event_code: TEST_CODE }),
    };

    const res = await fetch(
      `https://graph.facebook.com/v20.0/${PIXEL_ID}/events?access_token=${ACCESS_TOKEN}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      }
    );

    const result = await res.json();

    if (!res.ok) {
      console.error("[FB CAPI] error:", result);
      return NextResponse.json(
        { error: "Facebook rejected event", details: result },
        { status: 502 }
      );
    }

    return NextResponse.json({ success: true, result });
  } catch (err) {
    console.error("[FB CAPI] unexpected:", err);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}