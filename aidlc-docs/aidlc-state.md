# AI-DLC Workflow State Tracker (`aidlc-state.md`)

## Project Metadata
- **Project Name**: Xưởng Phần Mềm (`awesome-apps-UI` / `xuong-phan-mem.pages.dev`) — Thư viện trưng bày mẫu giao diện website & phần mềm tương tác chuẩn SEO
- **Project Type**: Greenfield (`Next.js 16 App Router + TypeScript + Tailwind CSS v4 + Framer Motion + Lucide Icons · Static Export`)
- **Active Phase**: `CONSTRUCTION` (`UNIT-11` Complete + `NHÃ` v2 Pure White Dashed-Bento Redesign)
- **Active Stage**: `NHÃ v2 Completed` — Pure White `#FFFFFF` + Black `#0D0D0D`, Dashed Bento Grid, Mobile `390px` Fix & Zero `Sparkles` (`25/25` Static Pages)
- **Last Updated**: `2026-11-30T04:55:00Z`

---

## Phase 1: INCEPTION Progress
- [x] **Stage 1.1: Workspace Detection & Baseline Scaffold** — Khởi tạo khung Next.js 16 Static Export (`package.json`, `next.config.ts`, `tsconfig.json`, `eslint.config.mjs`, `src/config/site.ts`, `src/templates/registry.ts`) và cài đặt dependencies sạch 0 lỗi.
- [x] **Stage 1.2: Requirements Analysis** — Hoàn tất phân tích `FR-*`, `NFR-*`, `CON-*`, `PRE-*`, `EX-*`, `SC-*` từ 11 quyết định `/grill-me` và bổ sung `FR-08..11` cho mẫu Nail Luxury trong [`requirements.md`](inception/requirements/requirements.md).
- [x] **Stage 1.3: User Stories** — Định nghĩa `US-01` → `US-09` với tiêu chí chấp nhận Given/When/Then trong [`user-stories.md`](inception/user-stories/user-stories.md).
- [x] **Stage 1.4: Application & UI Design** — Hoàn tất kiến trúc cô lập iframe + Static Export tại [`architecture.md`](inception/application-design/architecture.md) và thiết kế Creative Agency + mẫu flagship Quiet Luxury Nail tại [`ui-design.md`](inception/application-design/ui-design.md).
- [x] **Stage 1.5: Units Generation** — Phân rã Units độc lập (`UNIT-01` → `UNIT-11`) trong [`units.md`](inception/units/units.md).
- [x] **Stage 1.6: Workflow Planning** — Hoàn tất [`execution-plan.md`](inception/plans/execution-plan.md) và [`construction-plan.md`](construction/plans/construction-plan.md).
- [x] **Gate 1 Sign-Off**: Đã được người dùng phê duyệt (`NHÃ — Tiệm Nail Nghệ Thuật` / `nha-nail-luxury`, vị trí `#1` đầu lưới Bento, `UNIT-10` → `UNIT-11`).

---

## Phase 2: CONSTRUCTION Progress
- [x] **`UNIT-01`**: Core Shared Utilities & Live Preview Engine (`/templates/[slug]`, `/preview/[slug]`, Viewport Switcher, Prev/Next, Fullscreen)
- [x] **`UNIT-02`**: Creative Agency Gallery Shell & Lazy-Loaded Scaled Bento Grid (`/`)
- [x] **`UNIT-03`**: Flagship Templates Batch 1 — Bán lẻ (`lumiere-noi-that`) & Landing Page SaaS (`kova-ai-saas`)
- [ ] **`UNIT-04`**: *(Tạm hoãn)* Flagship Templates Batch 2 — Technical Docs (`vietcloud-docs`) & Dashboard Analytics (`pulse-bi-dashboard`)
- [ ] **`UNIT-05`**: *(Tạm hoãn)* Flagship Templates Batch 3 — Portfolio Creative (`son-ha-studio`) & Dịch vụ / Hospitality (`an-nhien-resort`)
- [x] **`UNIT-06`**: Polish, Responsive QA & Static Export Verification (Root + Subpath `NEXT_PUBLIC_BASE_PATH=/awesome-apps-UI` + 8/8 Unsplash HTTP 200)
- [x] **`UNIT-07`**: Brand Refresh & Shadcn-Studio-Inspired Showcase Upgrades (Light/Dark Mode Toggle, Dual-Row Showcase Marquee, Visual Bento Highlights, Vertical Wall of Love & Hero Animated Counters)
- [x] **`UNIT-08`**: Technical SEO Foundation & Branded Error Pages (`sitemap.xml`, `robots.txt`, `manifest.webmanifest`, `icon.svg`, JSON-LD, canonical URLs, `not-found.tsx`, `error.tsx`, `global-error.tsx`, `/500/`)
- [x] **`UNIT-09`**: Comprehensive SEO Upgrade & Brand Refresh to **Xưởng Phần Mềm** (`xuong-phan-mem.pages.dev`, 6 static OG images `1200×630`, `apple-touch-icon.png`, rich `/templates/[slug]/` SEO detail + Breadcrumb + `SoftwareApplication` JSON-LD, `/danh-muc/[category]/` landing pages, `FaqSection` + `FAQPage` Schema, local WebP avatars/showcase & Google Search Console env support)
- [x] **`UNIT-10`**: Quiet Luxury Nail Atelier (`nha-nail-luxury` — `NHÃ — Tiệm Nail Nghệ Thuật`): 8 WebP assets + static OG `1200×630`, Interactive Nail Try-On Studio SVG, Multi-select Service Menu & Drawer, VIP Booking + Appointment Pass, Registry #1 placement
- [x] **`UNIT-11`**: `ShowcaseMarquee` 2-card Nail upgrade, `/danh-muc/[category]/` 12-col Grid Balancing (`7+5` for `dich-vu`), Dual-Mode Static Export QA (`25/25` pages) & AI-DLC Release Docs
- [x] **Full Build & Verification**: `npm run typecheck && npm run lint && npm run build` (`25/25` Static Pages) + `NEXT_PUBLIC_BASE_PATH=/awesome-apps-UI npm run build`

---

## Phase 3: OPERATIONS Progress
- [x] **Stage 3.1: Production Build & Packaging Verification** ([`release-and-packaging.md`](operations/release-and-packaging.md))
- [ ] **Stage 3.2: Release Documentation & Smoke Check**

---

## Session Recovery Instructions
To resume work or add new features in any future session:
1. Read this file (`aidlc-docs/aidlc-state.md`).
2. Locate the first unchecked `[ ]` stage or unit and follow [`aidlc-docs/inception/plans/execution-plan.md`](inception/plans/execution-plan.md) or [`aidlc-docs/construction/plans/construction-plan.md`](construction/plans/construction-plan.md).
3. After completing any user prompt, update this file and append a new entry to [`aidlc-docs/audit.md`](audit.md).
