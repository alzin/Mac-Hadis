import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        noto: ["var(--font-noto-sans-jp)", "sans-serif"],
      },
      colors: {
        "light-red": "#D51A16",
        "dark-red": "#B81122",
        factory: {
          sky: '#3FA7D6',     // accent blue
          teal: '#164E63',    // deep teal (headings)
          yellow: '#FFD166',  // callouts / timeline
          sky50: '#E6F6FD',   // light panel background
        },
        // /kaitai-katazuke tokens, from docs/design/kaitai-katazuke/DESIGN.md (designmark xd-17de6e25)
        kk: {
          orange: '#FF7500',   // primary: bands, triangles, labels
          cta: '#FD7401',      // main CTA
          ink: '#191A1D',      // text on orange
          black: '#010101',    // main dark ground
          charcoal: '#343434', // point sections
          white: '#FDFEFD',    // conclusion ground
          surface: '#F2F2F2',
          red: '#EC0302',      // number badges only (AA-corrected)
          yellow: '#FDE501',
          muted: '#9D9D9D',    // small text on black (AA-corrected)
        },
        // /kaitai-katazuke-b tokens, from docs/design/kaitai-katazuke-b/DESIGN.md (designmark xd-e513164e)
        kp: {
          red: '#E22F01',      // primary (AA-corrected): bands, checks, numbers
          beige: '#F4EEE2',
          pink: '#FFDAD1',
          brown: '#492510',    // headings and body
          brown2: '#6B3420',   // card tab headings
          yellow: '#FEF283',   // first view only
          line: '#FFB8A6',     // salmon frames
          green: '#01A403',    // LINE
          blue: '#1E8FD8',     // mail / web
          orange: '#FD730C',   // phone
        },
      },
      textShadow: {
        red: "-2px -2px 0 #4AC061, 2px -2px 0 #4AC061, -2px 2px 0 #4AC061, 2px 2px 0 #4AC061",
      },
      boxShadow: {
        'custom-light': '0px 2px 8px 0px #0000000D',
      },
    },
  },
} satisfies Config;