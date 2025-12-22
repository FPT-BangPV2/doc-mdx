// src/lib/fonts.ts
import localFont from "next/font/local";

export async function loadGoogleFont(font: string, weight: number) {
  const url = `https://fonts.googleapis.com/css2?family=${font}:wght@${weight}&display=swap`;
  const css = await fetch(url).then((res) => res.text());
  // Parse font file URL from CSS
  const resource = css.match(
    /src: url\((.+)\) format\('(opentype|truetype)'\)/,
  );

  if (resource) {
    const response = await fetch(resource[1]);
    if (response.status === 200) {
      return await response.arrayBuffer();
    }
  }

  // Fallback: try to match any src url if specific format check fails
  const simpleMatch = css.match(/src: url\((.+)\)/);
  if (simpleMatch) {
    const response = await fetch(simpleMatch[1]);
    if (response.status === 200) {
      return await response.arrayBuffer();
    }
  }

  throw new Error("failed to load font data");
}

// This configures the Next.js Font for Open Sans
// We then export a variable and class name to be used
// within Tailwind (tailwind.config.ts) and Storybook (preview.js)
export const OPEN_SANS = localFont({
  variable: "--font-open-sans",
  display: "swap", // 'swap' tốt hơn 'fallback' cho UX (ít FOIT)
  src: [
    {
      path: "../../public/static/fonts/open-sans.woff2",
      weight: "400",
      style: "normal",
    },
  ],
});

// This configures the Next.js Font for IBM Plex Mono
// We then export a variable and class name to be used
// within Tailwind (tailwind.config.ts) and Storybook (preview.js)
export const IBM_PLEX_MONO = localFont({
  variable: "--font-ibm-plex-mono",
  display: "swap",
  src: [
    {
      path: "../../public/static/fonts/ibm-plex-mono.woff2",
      weight: "400",
      style: "normal",
    },
  ],
});
