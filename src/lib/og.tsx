import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/content/site.config";
import { theme } from "@/content/theme";

/*
  Shared Open Graph card: the Scruggs logo on a white card (the logo's white
  "S" outline is part of the design, so it needs a white backdrop, as in the
  footer), the page title in the site's Plus Jakarta Sans ExtraBold, the
  Google rating and the phone number.

  og-logo.png is a PNG copy of the logo (the OG renderer can't decode WebP).
  fonts/ holds static TTFs of Plus Jakarta Sans 700 + 800 (SIL Open Font
  License; the renderer can't read woff2 or variable fonts).
  Rendered at build time (static export).
*/
export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

const lib = join(process.cwd(), "src/lib");

function Star() {
  return (
    <svg width="30" height="30" viewBox="0 0 24 24">
      <path fill="#F5A623" d="M12 2.5l2.94 6.1 6.56.9-4.8 4.6 1.18 6.6L12 17.6l-5.88 3.1 1.18-6.6-4.8-4.6 6.56-.9z" />
    </svg>
  );
}

export async function ogImage(title = "#1 Trusted Electrician in Tampa, FL") {
  const [logo, bold, extraBold] = await Promise.all([
    readFile(join(lib, "og-logo.png")),
    readFile(join(lib, "fonts/PlusJakartaSans-Bold.ttf")),
    readFile(join(lib, "fonts/PlusJakartaSans-ExtraBold.ttf")),
  ]);
  const src = `data:image/png;base64,${logo.toString("base64")}`;
  const { value, count, source } = site.rating;
  // Glue the last two words together so the title never ends on a lone word ("FL").
  const text = title.replace(/ (\S+)$/, "\u00A0$1");

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: theme.cream, fontFamily: "Jakarta" }}>
        <div style={{ width: 16, height: "100%", background: theme.accent, display: "flex" }} />
        <div style={{ flex: 1, display: "flex", alignItems: "center", padding: "0 70px 0 64px", gap: 60 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 400,
              height: 400,
              flexShrink: 0,
              background: "#FFFFFF",
              borderRadius: 40,
              boxShadow: "0 18px 50px rgba(30,18,17,0.14)",
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
            <img src={src} width={330} height={270} />
          </div>
          <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
              <Star />
              <Star />
              <Star />
              <Star />
              <Star />
              <div style={{ display: "flex", marginLeft: 12, fontSize: 28, fontWeight: 700, color: theme.ink }}>
                {`${value.toFixed(1)} · ${count} ${source} reviews`}
              </div>
            </div>
            <div style={{ display: "flex", marginTop: 22, fontSize: 62, fontWeight: 800, lineHeight: 1.06, color: theme.ink, letterSpacing: "-0.03em" }}>
              {text}
            </div>
            <div style={{ display: "flex", marginTop: 26, fontSize: 30, fontWeight: 700, color: theme.maroon }}>{`${site.phone} · Tampa Bay, FL`}</div>
          </div>
        </div>
      </div>
    ),
    {
      ...ogSize,
      fonts: [
        { name: "Jakarta", data: bold, weight: 700, style: "normal" },
        { name: "Jakarta", data: extraBold, weight: 800, style: "normal" },
      ],
    },
  );
}
