# /kaitai-katazuke — 解体業者・片付け業者様向け 機械買取ページ

## Target
Small and mid-size 解体業者 and 遺品整理・不用品回収・片付け companies (mainly 関東) who find
compressors, generators, welders, lathes, forklifts and small excavators during jobs.
They pay to dispose of them today. The page tells them those machines can become 買取額 instead.

What persuades them: a price from a few LINE photos, pickup and loading by our unic truck on their
schedule, "old / broken is fine", cash on the spot, and a buyer they can call again on the next job.

## Design
`DESIGN.md` in this folder is designmark **xd-17de6e25** (Industrial Black Orange Comparison LP),
chosen over xd-874c4e74 (Navy and Yellow buy-back LP, too close to the factory page's teal) and
xd-e0626ef8 (Orange Frame buy-back, too playful). Tokens are in `tailwind.config.ts` under `kk`.
Only the layout system is used: no logo, photo or copy of the original LP.

References studied in Chrome: the original LP of xd-17de6e25 (diagonal cuts, inverted-triangle POINT
numbers, thin italic display type, three-way fixed footer) and xd-1ad1cc35 (dark power-tool LP).

## Copy
Original copy. Competitor pages read for structure only (no text reused): 武田商事 重量物搬出買取り,
買取UP 重機買取, アクトツール / ツールマーケット LINE査定 pages. Most competitors address the general public;
few speak to 解体・片付け professionals directly, which is this page's angle.
All service facts come from existing site content (25年以上, 出張費・査定料無料, 最短翌日, ユニック車,
その場で現金, 古物商許可, 一般ごみ回収はしない).

## Images
`public/images/kaitai-katazuke/*.webp`, generated with ChatGPT.

## Round 2 (after reviewing designmark.jp in Chrome)
Applied: slanted photo collage hero, three promise badges under the hero with a hazard stripe,
tape-label お悩み heading and items, 買取実績 shown dark with spotlight, and a line for 遺品整理 firms
about lowering their own client's quote with our 買取額.

## Version B: /kaitai-katazuke-b
Alternative design for comparison, from designmark **xd-e513164e** (出張買取 pop LP, original
kaitori-value.com/03shinjuku/), saved as `docs/design/kaitai-katazuke-b/DESIGN.md`. Tokens under `kp`
in Tailwind. Sunburst first view with a staff cut-out, three promise badges, repeated three-button
CTA boxes, illustrated item icons, numbered point cards, vertical-line flow, FAQ. `noindex`, not in
the sitemap, canonical points to /kaitai-katazuke. Extra ChatGPT images: hadis-buyback-staff.webp (cut-out),
unic-truck-machine-loading.webp, icons/<machine>.webp.

## Round 3: SEO, AEO, copy, motion

- Version A is the one linked from the site: main nav (解体・片付け業者様) and a new home section, 業者様・法人様向けのご案内. B stays noindex with its canonical pointing to A.
- Shared facts live in `src/components/pages/kaitai-katazuke/facts.ts` (service facts, area, machines, 12 FAQs). Both versions and the structured data read from it.
- Structured data on A: Service (provider, 古物商 credential, areaServed 関東1都6県, BusinessAudience, offer catalog, free assessment offer) and FAQPage. Breadcrumb as before.
- Images renamed to descriptive filenames. Alt text now says what the photo shows and why it matters to the reader.
- Copy pass in the humanizer-ja spirit: dropped 「最適な」「だからこそ」「〜ではなく」 and similar template phrasing, kept keywords and legal notes.
- Motion: `motion.tsx` (Reveal on scroll, CountUp) and Tailwind keyframes (cta-ring, cta-shine, wobble). All motion, including the sticky bars, is off under prefers-reduced-motion. Content is rendered visible on the server; only sections still below the fold are hidden after hydration and then revealed, so pages read fully without JavaScript and LCP is unaffected. B contact buttons use darker gradients for 4.5:1 text contrast.
- Header nav: gap and font size step down between lg and xl so the extra item fits at 1024px.

## Round 4: page-styled header, image clarity

- Header, mobile drawer and footer follow each page's design, like /factory-service (`getSiteTheme` in src/utils/theme.ts, styles in Header.tsx). Menus scroll to each page's own sections.
- Purchase records show the whole machine on a light panel (object-contain) instead of a dark, cropped portrait.
- "LINEで送るのは、この3枚だけ" guide (PhotoGuide.tsx, images in photo-guide/) replaces the single photo with three captions; also added to B's flow.
- B hero: a 「写真を送るだけ！」 bubble ties the staff member's phone to the offer.

## Version C: /kaitai-katazuke-c
Version A's page as is (copy, sections, text sizes, layout, slanted cuts, italic type), recoloured with
version B's palette (`kp` tokens): yellow first view, beige and pink grounds instead of black and charcoal,
red instead of orange with white text on red, brown text, B's LINE green. Components in
`src/components/pages/kaitai-katazuke-c/` start as copies of A's (motion, facts and useStickyCta are shared).
The shared header, drawer and footer use the `kaitaiC` theme: A's shapes in B's colours. `noindex`,
not in the sitemap, canonical points to A.

### Version C revision (client chose C, 修正指示書 of 2026-12-14)
- New angle: readers who know machines can be sold but can't tell 鉄屑 from 売れる. The offer is LINEで即日査定 with a rough price.
- The 処分/売却 comparison table is gone; its three steps are now their own section (StepsSection).
- Phone and LINE clicks push `tel_click` / `line_click` with `position` (hero, check, items, contact, sticky, header) to the GTM data layer (`tracking.ts`). The GA4 and Google Ads tags must be added in GTM.
- The PC QR code is drawn from the LINE link in ContactDetails.json.
- Waiting on ハディズ: 当日中 cutoff and weekend replies, LINE hours, founding year (1998 / 1999 / 2002 on the site), the LP form (and `form_submit`), public URL (canonical, og:url, noindex, sitemap, structured data).

### Versions A and B removed (2026-12-29)
C is the only 解体・片付け page now, still at /kaitai-katazuke-c until the public URL is decided. The code, images
and tokens only A or B used are gone (see git history), so the sections above about them are a record of how C came about.
facts.ts, motion.tsx, useStickyCta.ts and schema.tsx moved into `src/components/pages/kaitai-katazuke-c/`, and C now
carries the Service, FAQPage and Breadcrumb structured data. The menu and home page link to C.

### Public address: /kaitai-katazuke (2026-12-29)
The page and its code folder moved from kaitai-katazuke-c to kaitai-katazuke; the old address redirects. It was
opened to search (no `noindex`, listed in the sitemap) for the production release on 2027-01-01. Its photos stay in `public/images/kaitai-katazuke-c/`:
images are cached for a year, and version A used some of the same file names.
