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
        // /kaitai-katazuke-c tokens, from docs/design/kaitai-katazuke-b/DESIGN.md (designmark xd-e513164e)
        kp: {
          red: '#E22F01',      // primary (AA-corrected): bands, checks, numbers
          beige: '#F4EEE2',
          pink: '#FFDAD1',
          brown: '#492510',    // headings and body
          yellow: '#FEF283',   // first view only
          green: '#01A403',    // LINE
        },
      },
      textShadow: {
        red: "-2px -2px 0 #4AC061, 2px -2px 0 #4AC061, -2px 2px 0 #4AC061, 2px 2px 0 #4AC061",
      },
      boxShadow: {
        'custom-light': '0px 2px 8px 0px #0000000D',
      },
      // Motion for /kaitai-katazuke-c. Always used behind motion-safe: so reduced-motion users get none.
      keyframes: {
        'cta-ring': {
          '0%': { boxShadow: '0 0 0 0 rgba(255,117,0,0.55)' },
          '70%, 100%': { boxShadow: '0 0 0 14px rgba(255,117,0,0)' },
        },
        'cta-shine': {
          '0%, 60%': { transform: 'translateX(-120%) skewX(-20deg)' },
          '100%': { transform: 'translateX(320%) skewX(-20deg)' },
        },
      },
      animation: {
        'cta-ring': 'cta-ring 2.4s ease-out infinite',
        'cta-shine': 'cta-shine 3.6s ease-in-out infinite',
      },
    },
  },
} satisfies Config;