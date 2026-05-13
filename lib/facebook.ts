// lib/facebook.ts
export async function sendFbConversion(
  eventName: string,
  eventData: Record<string, any>,
  opts: {
    url?: string;
    fbp?: string;
    fbc?: string;
  } = {}
) {
  const userAgent = navigator.userAgent;
  const clientIp = ""; // Next.js edge cannot know real IP on client; we leave empty – server will fill from headers if needed

  await fetch("/api/facebook-capi", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      eventName,
      eventData,
      userAgent,
      clientIp,
      fbp: opts.fbp,
      fbc: opts.fbc,
      url: opts.url ?? window.location.href,
    }),
  });
}