# Design: SEO Growth — Notes Section & Discoverability

Status: **Notes section on hold** (no new content for now) · Owner: Yangyang Cai · Last updated: 2026-11-02

## 0. Done: existing-content pass (2026-11-02, approved in chat)

No new content; only changes to how existing pages are built and described.

1. **Image weight**: 16 heavy images get web-sized WebP copies in `src/assets/optimized/` (`scripts/optimize-images.mjs`); the largest image on any page dropped from 4.5 MB to 282 KB. Originals untouched.
2. **Headings & name**: home h1 → `i’m Yangyang Cai` / `我是蔡阳阳`; Business offerings promoted h4 → h3 with anchors `#mentoring`, `#bootcamp`, `#workshops` (also listed in `llms.txt`); avatar alt text added.
3. **Titles**: Business → `Practical AI Workshops & Data Engineering Bootcamp in Melbourne`; Chinese About/Work/Business/Community titles made descriptive.

## 0b. Done: performance & security pass (2026-11-05, approved in chat)

1. **Mobile speed**: orchard backdrop no longer preloaded at high priority (`fetchPriority="low"`), phones get a 1024px copy (77 KB vs 234 KB); Google Analytics loads `lazyOnload`.
2. **Crawlable links**: all Links-page friend groups render in HTML (inactive tabs use `hidden`), so People and Tools entries are indexable.
3. **New tool links**: FAT Agent (spruikco/fat-agent-skill) and Agent Skills by mblode added to Fun → "Creative Systems I'm Exploring" (not "Made by friends": neither is by a friend).
4. **Security**: case-study chat renders visitor questions as text, not HTML; Next.js 16.2.10 → 16.4.5 (clears the critical advisory); `npm audit fix` leaves 8 moderate lint-tool-only findings.

5. **Follow-ups (2026-11-06)**: MAP Connect 03 (Yangyang as guest) featured first on Community with `PodcastEpisode` JSON-LD and an llms.txt entry; heading order fixed on Business and Fun (tags only, pixel-identical); EN/中文/Register-interest accessible names now include the visible text; desktop hash links no longer shift the window; CI on Node 22 with checkout/setup-node v5; README refreshed.

6. **Phone nav (2026-11-06, chosen by owner)**: the bottom bar is a swipeable row of icon + label links with the current page centred, replacing the 7-column dock whose cells were narrower than the links (labels overlapped); extra end space keeps Connect clear of the Register interest tab.

7. **Home event button (2026-11-08, owner's design)**: an orange pill next to "Leave me a note" (same style) linking straight to the Community event card (`/community/#next-map-event`). Labels follow `mapEvent.date` in `src/data/desktop.ts`: "Upcoming event / 近期活动" and "Next MAP event" until that day ends (Melbourne), then "Latest event / 最新活动" and "Latest MAP event". Static HTML uses the build time; browsers re-check with their own clock. For a new event, update the date with the poster and link; set `eventShortcut` to `null` to hide the button.

8. **Measurement & small fixes (2026-11-08, from a FAT Agent audit)**: Google Analytics now queues calls from first paint and sends the landing `page_view` explicitly (the deferred loader had been dropping it); later navigations are left to GA4 Enhanced Measurement's history-change page views, so they are not double-counted; new events `generate_lead` (interest form) and `guestbook_note`, sent via `trackEvent()` in `src/components/analytics/GoogleAnalytics.tsx`. Home and case-study descriptions shortened to under 155 characters; added `theme-color`, `referrer` and a 180px `apple-icon.png`.

9. **New tool link (2026-11-09)**: NVIDIA Auto Ontology added to Fun → "Creative Systems I'm Exploring".

10. **MAP Connect #4 + signup tracking (2026-11-09)**: the Community event card now shows MAP Connect #4 (24 Nov 2026, Yifei Wang) with a "Register on Eventbrite" button that hides once the event has passed; event details live in `mapEvent` (`src/data/desktop.ts`). The home event button's accessible name includes the event name. Any click on an Eventbrite link sends `workshop_signup_click`.
11. **Claude workshop as the next event (2026-11-10)**: the event card and home button now feature the MAP hands-on Claude workshop (22 Nov 2026, Glen Waverley, co-hosted by Maggie and Michelle), which comes before MAP Connect #4. The MAP Connect #4 poster stays in `src/assets/optimized/` for reuse. The three home buttons (Learn or build with me / Leave me a note / event) now stack vertically on desktop too, matching mobile.
12. **Co-host badge (2026-11-11)**: the "Build Your Knowledge Agent" card (latest completed workshop) shows a playful green sticker "Guess who co-hosted? Me! 🙌" under its title, with the same pop-in / wave / hover-wiggle motion as the podcast guest sticker (item 13).
13. **Playful guest sticker (2026-11-11)**: on MAP Connect podcast episode 03 (Yangyang is the guest) the badge reads "Guess who? It’s me! 👋" (one line, also on phones) as a tilted gold sticker that pops in, waves and wiggles on hover. Colour rule for the podcast cards: purple = podcast (icon, eyebrow, CTA), gold = "this one is me" (border + sticker only). Card width on phones stays 88vw (owner prefers the original shape). All motion is off under prefers-reduced-motion.
14. **Apache Doris link (2026-11-11)**: added to Fun → "Creative Systems I’m Exploring" as the first card (third-party tools go there, not in "Made by friends").
15. **AuraFlow launched (2026-11-16)**: the Home Studio IoT card (AuraFlow) moves from "Under discussion / Contract discussions underway" to "Launched / Project launched" with a green rocket status pill.
16. **Claude FDE path (2026-11-25)**: "Learning next" gets a second card, Anthropic's Claude Forward Deployed Engineer path (partner Skilljar), right after CCA-F, with a secondary link to the free Claude Platform 101 for visitors without partner access. The planned AuraFlow → AurumFlow rename is on hold until the new logo is ready.
17. **MAP Muse session as the next event (2026-11-26)**: the event card and home button now feature the MAP Muse session (9 Dec 2026, 8–9pm Melbourne, Google Meet, Muse users only), MAP's last event of 2026. Sign-up is the WeChat group QR on the poster, so `mapEvent.registerUrl` is now optional and the Eventbrite button only shows when it is set. The Claude workshop poster stays in `src/assets/optimized/` for reuse.
18. **Home role tags + "Business Builder" wording (2026-11-30)**: the home intro paragraph is replaced by four role tags, colour-matched to their nav sections: Senior Data Engineer (amber), MAP Board Member (cyan), AI Lecturer & Mentor (mint), Business Builder (pink); Chinese: 高级数据工程师 / MAP 董事会成员 / AI 讲师与导师 / 创业实践者. Shown as plain labels with a coloured dot (no pill background), so they don't look like the buttons below; one row on desktop, a fixed 2×2 grid on phones (the first pill version wrapped 1/1/2 on a phone and read as seven stacked buttons). Owner finds "venture" uncommon, so visible English copy no longer says "venture": Home Essentials is an "Ecommerce Business", Ren Jun's role is "Business Builder · Pre-launch Startup", the tag is "Business Building". Chinese copy (创业) is unchanged; the `/ventures/` redirect route and internal code names stay.
19. **MAP Connect podcast episode 04 (2026-11-30)**: "Putting AI into Action / 让 AI 真正行动起来" (host Shan, guest Yifei Wang of AIBUILD, 37 min) added as the last card on the Community podcast shelf, after episode 02, as the owner asked.
20. **Business page view switch (2026-12-19, owner's design)**: below "Register your interest" (unchanged), a two-button switch **Business | Individual** (合作创业 / 个人服务) shows one section at a time: Business = Collaborative Businesses (Home Studio, AuraFlow, startup project) and is the default; Individual = Independent Practice (mentoring, bootcamp, workshops): paid services Yangyang provides on her own, as opposed to businesses built with partners. Labels avoid "venture" (item 18); "Services" and "Learning" were tried and dropped (Business is also paid work; these are services she sells, not just learning). "Individual" can also read as "for individuals", which is equally true of these offerings. Each view has its own FAQ (owner's call, superseding an always-visible FAQ): Business shows "Building businesses together" (3 questions, `businessFaq` in `src/data/desktop.ts`), Individual shows the existing workshop/bootcamp/mentoring FAQ; the `FAQPage` JSON-LD lists all seven. Both views stay in the static HTML; the inactive one uses `hidden`, the same pattern as the Links-page tabs. Deep links `#mentoring`, `#bootcamp`, `#workshops` (listed in `llms.txt`) open the Individual view first. The choice is not remembered between visits.
21. **AOMA TECH and OUDEN cards (2026-12-19, owner's content)**: the Business view gains two cards. **AOMA TECH / 澳码科技** (registered as 澳码（徐州）网络课件服务有限公司; startup; Yangyang is the main technical services provider) sits beside Ren Jun Jewellery under "Startup Projects / 创业项目", so Ren Jun moves from the wide single-card layout to the two-column grid; it uses a name tile until the redesigned logo is ready. **OUDEN** (agarwood/sandalwood fragrance brand; ecommerce partnership on its Shopify store, servers, integrations, SEO/GEO) is a Home Studio (family) project, so it joins that group after AuraFlow as a full-width card (image beside copy; stacks on phones). It has its gift-tag photo, cropped to the tag and shown with `contain` so the logo stays whole at any width, the same green "Project launched / 项目已启动" pill as AuraFlow (Home Essentials now shows it too: all three launched projects carry it), and a quote labelled "Why we partnered / 合作契机": the partner's message condensed at the owner's request (names of people and the former workplace removed; to be confirmed with OUDEN before going live), with an English translation (no post-project feedback yet). No links for either yet. Venture cards are now data-driven (`ventures` in `src/data/desktop.ts`: `id`, optional `status`, `quotes`; images in `ventureImages`), with no visual change to existing cards.
22. **Summary badges (2026-12-19, owner's design)**: under each view's heading, badges in the existing `practice-impact-badges` style. Business: "5 Projects" with the line "+5 opportunities / 另有 5 个潜在合作机会" (`businessOpportunities`: real, nameable opportunities not yet under contract; update by hand when one is signed or falls through; a number only, no names, not counted in the 5; a project gets a card once signed or launched), "3 Launched", "2 In progress" (the cards already sit under "Startup Projects"), counted from `ventures` by `stage` (`launched` / `in-progress`), which also drives the green "Project launched" pill, so a new card updates both. AuraFlow moved into `ventures` for this (same look; its wordmark stays a plain, non-enlargeable image). Individual: "2 Bootcamp cohorts · +1 upcoming" and "4 Workshops · More to come", from `practiceStats` in `src/data/desktop.ts`, which the bootcamp and workshop cards now read too. The Community page sentence "Four workshops delivered for 25 participants…" is still written out by hand.
23. **"New" badge on the home Business tile (2026-12-19, owner's choice over a permanent star)**: a playful pink sticker "New ✨ / 上新啦 ✨" at the top-right of the Business icon on the home page (tilted upward, pops in, sparkle twinkles, wiggles on hover, like the podcast guest sticker; the first, flat "New" badge felt too stiff; "Fresh!" was tried and dropped as less clear than "New"), announcing items 20–22. It disappears by itself after 2027-01-18 (30 days; `navNewBadge` in `src/data/desktop.ts`, same build-time + browser-clock check as the event button). A permanent star was not used: the home page already has three highlighted buttons plus the Register interest tab, and a star would mark Business as the main focus. Set `navNewBadge` to a new section and date for the next update, or `null`.
25. **Sky Nova link (2026-12-27, approved in chat)**: a new card in Links → Friends → "Tools & Technology / 工具与科技", right after Pingcheng Tech, linking to https://ai.skynova.com.au/. Sky Nova Technologies is a Melbourne company building custom AI agents and software; the copy is a neutral description and states no relationship. The cover is a screenshot of its home page (`src/assets/friends/sky-nova.jpg`, `coverMode: "screenshot"`).

Not done (needs owner or design decision): undeploy the unused `knowledge-agent-interest` Apps Script; self-host fonts (372 KB, also fixes the flaky build); privacy page for GA and form data; colour contrast of the orange home heading (#ed8b00, 2.53:1) and a Fun-page label (#b86632 on #f7eee8, 3.68:1); mobile podcast cards are wider than their shelf and clip on the right.

Sections below are the deferred Notes plan, kept for when writing becomes possible.


## 1. Problem → Cause → Solution

| | |
|---|---|
| **Problem** | People who don't already know "Yangyang Cai" can't find the site. Even the brand query is crowded by academics named Yang Cai. |
| **Cause** | The site has ~9 indexable pages, all about *who I am*. None answer a question anyone searches for, so there is nothing to rank for non-brand queries, and little for other sites to link to. |
| **Solution** | Add a **Notes** section: practical, original write-ups on topics I already teach and work on. Each note targets one validated search topic and links readers to the workshop/bootcamp/mentoring pages. |

Technical SEO (canonical, hreflang, structured data, OG images, sitemap, llms.txt) is already done (commit `c73e53b`). This design is about **content and discoverability**, not more metadata.

## 2. Goals & non-goals

**Goals**
1. Rank on page 1 in Google AU for the brand queries `Yangyang Cai` and `蔡阳阳`.
2. Earn impressions for 5+ non-brand queries within 3 months of the first note.
3. Every note gives readers a next step (workshop, bootcamp, or mentoring interest form).

**Non-goals**
- No CMS, no comments, no newsletter platform.
- No machine-translated Chinese pages: a Chinese note exists only when I've written or reviewed it.
- No change to the existing desktop/window experience beyond adding a Notes entry point.

## 3. Proposed changes

### 3.1 Notes section (core)

**URLs**
- `/notes/`: index of all notes, newest first
- `/notes/<slug>/`: one note, e.g. `/notes/lgc-stc-shortfall-explained/`
- `/zh-hans/notes/<slug>/`: only when a Chinese version exists

**Rendering: standalone static pages, not inside the desktop window.**
The desktop UI is a client component. Notes must be plain server-rendered HTML with their own `<h1>`, so crawlers and AI engines get the full text instantly. Visually they reuse the existing window chrome (traffic-light bar, title `notes/<slug>.md`) so they still feel like part of the site.

```
┌─ ● ● ●        notes/lgc-stc-shortfall-explained.md ─────────┐
│  ← Yangyang Cai / Notes                                     │
│                                                             │
│  How Australia's LGC & STC shortfall works                  │  ← h1
│  12 Nov 2026 · 8 min read · Data engineering, Energy        │
│                                                             │
│  [TL;DR box: 3 bullet answer]                               │  ← quotable by AI engines
│  ...article body (h2 / h3, code, images, tables)...         │
│                                                             │
│  ┌ Want to build this yourself? ──────────────────────────┐ │
│  │ AI-Data Engineering Bootcamp → [Register interest]     │ │  ← CTA to /business/
│  └────────────────────────────────────────────────────────┘ │
│  Related: case study · other notes                          │
└─────────────────────────────────────────────────────────────┘
```

**Authoring: one Markdown file per note** in `content/notes/<slug>.md` (and `<slug>.zh-hans.md` for a Chinese version):

```markdown
---
title: How Australia's LGC & STC shortfall works
description: A data walkthrough of Clean Energy Regulator shortfall data...
published: 2026-11-12
updated: 2026-11-12
tags: [Data engineering, Renewable energy]
tldr:
  - ...
cta: bootcamp        # bootcamp | workshop | mentoring
---
Body in Markdown.
```

- Parsing: `gray-matter` (frontmatter) + `marked` (Markdown → HTML) at build time. These are the only new dependencies, and nothing extra ships to the browser.
- Why Markdown rather than MDX: it's easier for me to write and needs no JSX knowledge. MDX can be added later if a note needs interactive charts.

**SEO/GEO built in (automatic per note)**
- `BlogPosting` JSON-LD: author = existing `#person` entity, `datePublished`, `dateModified`, `inLanguage`
- `BreadcrumbList`: Home → Notes → note
- Generated 1200×630 OG card per note (reuses `renderOgCard`)
- Sitemap entries with `lastmod` from `updated`
- `llms.txt` "Notes" list generated at build (moves from a static file to a route handler)
- RSS feed at `/notes/feed.xml`, for feed readers and AI crawlers

### 3.2 Entry points (internal links)

| Where | Change |
|---|---|
| Desktop navigation | Add a **Notes** item (links out to `/notes/`, like the case study link) |
| Home overview | "Latest notes" strip showing the 3 newest titles |
| Case study page | "Related notes" links at the bottom |
| Business page | Notes tagged to a service appear under that service |

### 3.3 Home "at a glance" facts (small, optional)

A one-line strip under the home intro, built only from facts already on the site:

`10+ yrs data engineering · Renewable energy · 2 bootcamp cohorts · 25 workshop participants · 4.45/5 rating`

This gives the home page (currently ~160 words) concrete, quotable facts. It's a visible design change, so it needs your yes/no.

### 3.4 Build reliability

Self-host the 4 Google fonts with `next/font/local`. This removes the intermittent Turbopack font failure that currently relies on the 3-attempt retry in CI. No visual change is intended. It needs a before/after screenshot check.

## 4. Content plan: first 3 notes (topics to validate in Google Trends first)

| # | Working title | Target topic | Why me | CTA |
|---|---|---|---|---|
| 1 | How Australia's LGC & STC shortfall works: a data walkthrough | `LGC shortfall`, `renewable energy certificates` | Builds on the existing case study; few competing write-ups | Bootcamp |
| 2 | Letting an AI agent query your Power BI model with MCP | `Power BI MCP`, `MCP server` | Taught in the bootcamp; topic is new, so results are thin | Bootcamp |
| 3 | Build a personal knowledge agent in an afternoon | `knowledge agent`, `AI workshop Melbourne` | Same outcome as the paid workshops | Workshop |

Cadence: one note every 2 weeks. I write the substance, and Claude can help with outline, editing, and SEO fields. Original experience is what ranks and what AI engines cite.

Trends checks to run before writing (AU, past 12 months unless noted):
1. `data engineer` vs `AI engineer` vs `analytics engineer` (5 years): which title to lead with
2. `Databricks` vs `Microsoft Fabric` vs `Snowflake` vs `dbt`
3. `Power BI MCP` vs `MCP server` vs `Databricks Genie` (worldwide)
4. `AI course` vs `AI workshop` vs `AI training` (Victoria)

Use **Related queries → Rising** to pick each note's exact title phrasing.

## 5. Off-site actions (no code, owner: Yangyang)

1. **Google Search Console**: verify the domain via DNS, submit `sitemap.xml`, request indexing of `/`. Then import into **Bing Webmaster Tools**.
2. **Backlinks I control**: LinkedIn website field + Featured; GitHub profile README; Make AI Practical bio; podcast show notes; Meetup/Eventbrite event pages.
3. **Consistent name** everywhere: "Yangyang Cai (蔡阳阳)".

## 6. Rollout (lean increments)

| Phase | Scope | Size |
|---|---|---|
| P0 | Search Console + Bing (you); self-hosted fonts (3.4) | ~1 hr |
| P1 | Notes MVP: index + note page + schema + sitemap + OG + nav link, published with note #1 | 1 session |
| P2 | Latest-notes strip, related notes, RSS, generated llms.txt, at-a-glance strip (if approved) | 1 session |
| P3 | Chinese notes as written; cadence continues | ongoing |

## 7. Success metrics (from Search Console, reviewed monthly)

- Brand: `Yangyang Cai` average position ≤ 3
- Non-brand: ≥ 5 queries with impressions, 3 months after note #1
- Conversion: interest-form submissions referred from `/notes/` (GA4 event)

## 8. Decisions needed

1. **Section name**: `Notes` (recommended; fits the desktop "files" metaphor) vs `Blog` vs `Articles`.
2. **Language**: English-first, adding a Chinese version only when written (recommended), vs always bilingual.
3. **At-a-glance strip (3.3)**: yes / no.
4. **Self-hosted fonts (3.4)**: include in P0: yes / no.
5. **First note**: #1 (recommended; reuses existing case study material) / #2 / #3.
