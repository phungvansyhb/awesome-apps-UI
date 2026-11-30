# Construction Phase Plan (`construction-plan.md`)

- **Phase**: `CONSTRUCTION`
- **Cadence**: `Per-Unit (Bolt) Execution`
- **Verification Suite**: `npm run typecheck && npm run lint && npm run build`

---

## Unit Checklist & Functional Specifications

### [x] `UNIT-01`: Core Shared Utilities & Live Preview Engine
- **Files**:
  - `src/lib/paths.ts`
  - `src/components/ui/SafeImage.tsx`
  - `src/components/preview/PreviewToolbar.tsx`
  - `src/components/preview/PreviewShell.tsx`
  - `src/app/templates/[slug]/page.tsx`
  - `src/app/preview/layout.tsx`
  - `src/app/preview/[slug]/page.tsx`
- **Key Interfaces / Contracts**:
  - `withBasePath(path: string): string` — ghép `NEXT_PUBLIC_BASE_PATH` an toàn cho `iframe src` và asset tĩnh.
  - `ViewportMode = "desktop" | "tablet" | "mobile"` — điều khiển chiều rộng khung preview (`100%`, `768px`, `390px`) và trạng thái `isFullscreen`.
  - `generateStaticParams()` — sinh toàn bộ static routes từ `TEMPLATE_REGISTRY`.
- **Verification Gate**: `npm run typecheck && npm run lint && npm run build` ✅

---

### [x] `UNIT-02`: Creative Agency Gallery Shell & Scaled Bento Grid
- **Files**:
  - `src/components/gallery/StudioHeader.tsx`
  - `src/components/gallery/AgencyHero.tsx`
  - `src/components/gallery/ScaledPreviewFrame.tsx`
  - `src/components/gallery/TemplateCard.tsx`
  - `src/components/gallery/GalleryShowcase.tsx`
  - `src/components/gallery/ProcessSection.tsx`
  - `src/components/gallery/StudioFooter.tsx`
  - `src/app/page.tsx`
- **Key Interfaces / Contracts**:
  - `ScaledPreviewFrame({ slug, title, surfaceTone })` — dùng `IntersectionObserver` để lazy-mount `<iframe>` và `ResizeObserver` để scale mượt tỷ lệ `1440×960`.
  - `GalleryShowcase` — quản lý state `activeCategory` (`TemplateCategoryId | "all"`) và `searchQuery`, hiển thị lưới Bento bất đối xứng kèm trạng thái rỗng rõ ràng.
- **Verification Gate**: `npm run typecheck && npm run lint && npm run build` ✅

---

### [x] `UNIT-03`: Flagship Templates Batch 1 — Bán lẻ & Landing Page SaaS
- **Files**:
  - `src/templates/lumiere-noi-that/data.ts`
  - `src/templates/lumiere-noi-that/index.tsx`
  - `src/templates/kova-ai-saas/data.ts`
  - `src/templates/kova-ai-saas/index.tsx`
  - `src/templates/registry.ts`
- **Key Interfaces / Contracts**:
  - `LumiereNoiThatTemplate` — state lọc danh mục sản phẩm, chọn biến thể màu/chất liệu, xem nhanh chi tiết, giỏ hàng Drawer thêm/xóa/tăng giảm số lượng và tính tổng VND.
  - `KovaAiSaasTemplate` — bảng mô phỏng 3 luồng AI tương tác, chuyển đổi chu kỳ thanh toán `monthly | yearly`, FAQ accordion.
- **Verification Gate**: `npm run typecheck && npm run lint && npm run build` ✅

---

### [ ] `UNIT-04`: *(Tạm hoãn theo yêu cầu người dùng)* Flagship Templates Batch 2 — Technical Docs & Dashboard Analytics
- **Files**:
  - `src/templates/vietcloud-docs/data.ts`
  - `src/templates/vietcloud-docs/index.tsx`
  - `src/templates/pulse-bi-dashboard/data.ts`
  - `src/templates/pulse-bi-dashboard/index.tsx`
  - `src/templates/registry.ts`
- **Key Interfaces / Contracts**:
  - `VietCloudDocsTemplate` — chọn mục tài liệu ở sidebar, tìm kiếm nhanh mục lục, chuyển ngôn ngữ code `curl | node | python` + Copy clipboard, nút chạy thử API hiển thị JSON response mô phỏng.
  - `PulseBiDashboardTemplate` — bộ lọc `7d | 30d | quarter` cập nhật động KPI và biểu đồ SVG có hover tooltip, lọc & tìm kiếm bảng đơn hàng.
- **Verification Gate**: `npm run typecheck && npm run lint && npm run build`

---

### [ ] `UNIT-05`: *(Tạm hoãn theo yêu cầu người dùng)* Flagship Templates Batch 3 — Portfolio Creative & Dịch vụ / Hospitality
- **Files**:
  - `src/templates/son-ha-studio/data.ts`
  - `src/templates/son-ha-studio/index.tsx`
  - `src/templates/an-nhien-resort/data.ts`
  - `src/templates/an-nhien-resort/index.tsx`
  - `src/templates/registry.ts`
- **Key Interfaces / Contracts**:
  - `SonHaStudioTemplate` — lọc dự án theo lĩnh vực, mở Drawer Case Study chi tiết (thách thức, giải pháp, kết quả, thư viện ảnh).
  - `AnNhienResortTemplate` — chọn hạng phòng/villa, điều chỉnh số đêm & số khách tính tổng dự kiến VND, tab khám phá Ẩm thực / Spa / Trải nghiệm.
- **Verification Gate**: `npm run typecheck && npm run lint && npm run build`

---

### [x] `UNIT-06`: Polish, Responsive QA & Static Export Verification
- **Files**:
  - `src/components/gallery/AgencyHero.tsx` (chuẩn hóa hiển thị đếm mẫu `padStart(2, "0")`)
  - `aidlc-docs/operations/release-and-packaging.md`
- **Key Interfaces / Contracts**:
  - Kiểm chứng đầy đủ file xuất tĩnh trong `out/` cho trang chủ + 2 `/templates/*` + 2 `/preview/*` và kiểm chứng 8/8 ảnh Unsplash trả mã `200 OK`.
  - Kiểm chứng build subpath với `NEXT_PUBLIC_BASE_PATH=/awesome-apps-UI`.
- **Verification Gate**: `npm run typecheck && npm run lint && npm run build` ✅

---

### [x] `UNIT-07`: Brand Refresh ("Xưởng Giao Diện") & Shadcn-Studio-Inspired Showcase Upgrades
- **Files**:
  - `src/config/site.ts` (đổi thương hiệu sang **Xưởng Giao Diện**, email `hello@xuonggiaodien.vn`)
  - `src/app/globals.css` & `src/app/layout.tsx` (hệ token Dark Mode obsidian trung tính, script chống nháy theme, animation marquee)
  - `src/components/gallery/ThemeToggle.tsx`
  - `src/components/gallery/ShowcaseMarquee.tsx` (băng chuyền 2 tầng trưng bày khối UI tương tác, pause on hover)
  - `src/components/gallery/BentoHighlightsSection.tsx` (lưới Bento 4 ô gồm mini Theme Customizer tương tác, đa thiết bị, SEO Zalo & kiến trúc mô-đun)
  - `src/components/gallery/WallOfLoveSection.tsx` (khối đánh giá khách hàng 6 thẻ)
  - `src/components/gallery/StudioHeader.tsx`, `AgencyHero.tsx`, `GalleryShowcase.tsx`, `TemplateCard.tsx`, `src/app/page.tsx`
  - `src/templates/lumiere-noi-that/index.tsx`, `src/templates/kova-ai-saas/index.tsx`
- **Verification Gate**: `npm run typecheck && npm run lint && npm run build` ✅

---

### [x] `UNIT-08`: Technical SEO Foundation & Branded Error Pages (Static Export)
- **Files**:
  - `src/config/site.ts` (`siteUrl` mặc định `https://xuong-giao-dien.pages.dev`)
  - `src/app/sitemap.ts` (`out/sitemap.xml` sinh động từ `TEMPLATE_REGISTRY`)
  - `src/app/robots.ts` (`out/robots.txt`, chặn index `/preview/` và `/500/`)
  - `src/app/manifest.ts` (`out/manifest.webmanifest`) & `src/app/icon.svg` (favicon thương hiệu)
  - `src/app/not-found.tsx` (`out/404.html`), `src/app/error.tsx`, `src/app/global-error.tsx`, `src/app/500/page.tsx` (`out/500/index.html`)
  - `src/app/layout.tsx` (`metadataBase`, canonical, keywords, robots, Twitter Card)
  - `src/app/page.tsx` (JSON-LD `WebSite` + `Organization`)
  - `src/app/templates/[slug]/page.tsx` (canonical riêng từng mẫu) & `src/app/preview/[slug]/page.tsx` (`noindex, nofollow`)
- **Verification Gate**: `npm run typecheck && npm run lint && npm run build` ✅

---

### [x] `UNIT-09`: Comprehensive SEO Upgrade & Brand Refresh (`Xưởng Phần Mềm`)
- **Files**: `src/config/site.ts`, `src/app/layout.tsx`, `src/app/sitemap.ts`, `src/app/templates/[slug]/page.tsx`, `src/app/danh-muc/[category]/page.tsx`, `src/data/faq.ts`, `src/components/gallery/FaqSection.tsx`, `public/og/*.png`, `public/images/avatars/*.webp`, `public/images/showcase/*.webp`
- **Verification Gate**: `npm run typecheck && npm run lint && npm run build` ✅ (`23/23` Static Pages)

---

### [x] `UNIT-10`: Brand Assets, Quiet Luxury Nail Template (`nha-nail-luxury`) & Registry Registration
- **Files**:
  - `public/images/nha-nail-luxury/{hero-manicure,lookbook-cateye,lookbook-pearl,spa-ritual,atelier-interior,artist-1,artist-2,artist-3}.webp`
  - `public/og/nha-nail-luxury.png` (`1200×630`)
  - `src/templates/nha-nail-luxury/data.ts`
  - `src/templates/nha-nail-luxury/index.tsx`
  - `src/templates/registry.ts`, `src/config/site.ts`, `src/app/layout.tsx`, `src/app/sitemap.ts`
- **Key Interfaces / Contracts**:
  - `NailShapeId`, `NailFinishId`, `NailShade`, `NailServiceItem`, `SalonBranch`, `MasterArtist`, `TryOnPreset`
  - `computeDurationLabel(minutes: number): string` & `isSlotViable(slotTime: string, durationMinutes: number, closingHour?: number): boolean`
- **Verification Gate**: `npm run typecheck && npm run lint && npm run build`

---

### [x] `UNIT-11`: Gallery Marquee, Category 2-Column Grid Fix & Dual-Mode Static Export QA
- **Files**:
  - `src/components/gallery/ShowcaseMarquee.tsx`
  - `src/app/danh-muc/[category]/page.tsx`
  - `aidlc-docs/aidlc-state.md`, `aidlc-docs/audit.md`, `aidlc-docs/construction/plans/construction-plan.md`, `aidlc-docs/operations/release-and-packaging.md`
- **Key Interfaces / Contracts**:
  - `getCategoryGridSlot(index: number, total: number): string`
  - `MarqueeBlock["previewType"]` mở rộng thêm `"nail-editorial"` & `"nail-tryon"`
- **Verification Gate**: `npm run typecheck && npm run lint && npm run build` (`25/25` Static Pages) + `NEXT_PUBLIC_BASE_PATH=/awesome-apps-UI npm run build` ✅

