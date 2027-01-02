import type { NextConfig } from "next";

function contentSecurityPolicy(): { name: string; value: string } {
  const dev = process.env.NODE_ENV !== "production";
  const apiOrigin = (() => {
    try {
      return new URL(process.env.NEXT_PUBLIC_CRM_API_URL ?? "http://localhost:8000").origin;
    } catch {
      return "";
    }
  })();

  const hasMetaPixel = /^\d{10,20}$/.test((process.env.NEXT_PUBLIC_META_PIXEL_ID ?? "").trim());
  const hasTurnstile = Boolean((process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? "").trim());
  const turnstileOrigin = "https://challenges.cloudflare.com";

  const directives: Record<string, string[]> = {
    "default-src": ["'self'"],
    "script-src": [
      "'self'",
      "'unsafe-inline'",
      ...(hasMetaPixel ? ["https://connect.facebook.net"] : []),
      ...(hasTurnstile ? [turnstileOrigin] : []),
      ...(dev ? ["'unsafe-eval'"] : []),
    ],
    "style-src": ["'self'", "'unsafe-inline'"],
    "img-src": ["'self'", "data:", "blob:", ...(hasMetaPixel ? ["https://www.facebook.com"] : [])],
    "media-src": ["'self'"],
    "font-src": ["'self'", "data:"],
    "connect-src": [
      "'self'",
      apiOrigin,
      ...(hasMetaPixel ? ["https://connect.facebook.net", "https://www.facebook.com"] : []),
      ...(hasTurnstile ? [turnstileOrigin] : []),
      ...(dev ? ["ws:", "wss:"] : []),
    ].filter(Boolean),
    "frame-src": hasTurnstile ? [turnstileOrigin] : ["'none'"],
    "object-src": ["'none'"],
    "base-uri": ["'self'"],
    "form-action": ["'self'", ...(hasMetaPixel ? ["https://www.facebook.com"] : [])],
    "frame-ancestors": ["'none'"],
  };

  const value = Object.entries(directives)
    .map(([name, sources]) => `${name} ${sources.join(" ")}`)
    .join("; ");

  return {
    name:
      process.env.CSP_MODE === "report-only"
        ? "Content-Security-Policy-Report-Only"
        : "Content-Security-Policy",
    value,
  };
}

const nextConfig: NextConfig = {
  reactStrictMode: true,
  output: process.env.NEXT_OUTPUT === "standalone" ? "standalone" : undefined,
  async headers() {
    const csp = contentSecurityPolicy();
    const security = [
      { key: csp.name, value: csp.value },
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "X-Frame-Options", value: "DENY" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=()" },
      ...(process.env.NODE_ENV === "production"
        ? [{ key: "Strict-Transport-Security", value: "max-age=31536000; includeSubDomains" }]
        : []),
    ];

    return [
      {
        source: "/:path*",
        headers: security,
      },
    ];
  },
};

export default nextConfig;
