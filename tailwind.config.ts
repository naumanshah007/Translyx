import type { Config } from "tailwindcss";

/**
 * Translyx "Boundary" design system.
 * Blue and green are sampled from the Translyx logo. White is the ground,
 * solid blue and navy shapes carry the contrast, green marks "approved".
 */
const config: Config = {
  content: ["./components/**/*.{ts,tsx}", "./app/**/*.{ts,tsx}", "./config/**/*.ts"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-body)", "Segoe UI", "Arial", "sans-serif"],
      },
      colors: {
        brand: {
          DEFAULT: "#2448B4",
          light: "#8FABF2",
          soft: "#EDF2FC",
          tint: "#CBD9F7",
          line: "#D3DDF2",
        },
        ink: {
          DEFAULT: "#0F1F4D",
          body: "#34426B",
          muted: "#4A5780",
        },
        leaf: {
          DEFAULT: "#489C00",
          soft: "#E6F3D8",
          bright: "#8BD34A",
        },
        caution: {
          soft: "#FFD98A",
          ink: "#3D2A00",
        },
      },
      fontSize: {
        // One heading scale for the whole site, largest to smallest.
        display: ["clamp(2.75rem, 6vw, 5.25rem)", { lineHeight: "1", letterSpacing: "-0.035em" }],
        hero: ["clamp(2.5rem, 5.2vw, 4.5rem)", { lineHeight: "1.01", letterSpacing: "-0.035em" }],
        product: ["clamp(2.25rem, 4.2vw, 3.75rem)", { lineHeight: "1.02", letterSpacing: "-0.03em" }],
        title: ["clamp(2rem, 3.4vw, 3rem)", { lineHeight: "1.08", letterSpacing: "-0.03em" }],
      },
      maxWidth: {
        site: "1360px",
      },
    },
  },
  plugins: [],
};

export default config;
