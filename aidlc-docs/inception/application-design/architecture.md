# Application Architecture & Technical Design (`architecture.md`)

- **Phase**: `INCEPTION`
- **Stage**: `Stage 1.4 — Application Design`

---

## 1. High-Level System Architecture

```mermaid
flowchart TD
  SiteConfig["src/config/site.ts<br/>(Brand & Contact Config)"]
  Registry["src/templates/registry.ts<br/>(Single Source of Truth)"]
  Templates["src/templates/{slug}/*<br/>(6 Isolated Flagship Modules)"]

  GalleryPage["/ (src/app/page.tsx)<br/>Creative Agency Bento Gallery"]
  ScaledCard["ScaledPreviewCard<br/>(IntersectionObserver + ResizeObserver)"]
  ViewerPage["/templates/[slug]<br/>(Live Preview Toolbar + Viewport Stage)"]
  PreviewRoute["/preview/[slug]<br/>(Isolated Full-Page Template Route)"]

  StaticOut["out/ Static Bundle<br/>(Cloudflare Pages / GitHub Pages)"]

  SiteConfig --> GalleryPage
  SiteConfig --> ViewerPage
  Registry --> GalleryPage
  Registry --> ViewerPage
  Registry --> PreviewRoute
  Templates --> Registry

  GalleryPage --> ScaledCard
  ScaledCard -. "lazy iframe src" .-> PreviewRoute
  ViewerPage -. "interactive iframe src" .-> PreviewRoute

  GalleryPage --> StaticOut
  ViewerPage --> StaticOut
  PreviewRoute --> StaticOut
```

---

## 2. Component Boundaries & Data Contracts

### 2.1 Module Map
- **`src/config/site.ts`**: Nguồn dữ liệu duy nhất cho thương hiệu (**Awesome UI Studio**), navigation, metadata SEO và kênh liên hệ (Hotline/Zalo, Email, Facebook, Địa chỉ, Giờ làm việc).
- **`src/templates/types.ts` & `src/templates/registry.ts`**: Khai báo kiểu dữ liệu (`TemplateCategory`, `TemplateMetadata`, `TemplateRegistryEntry`) và hàm truy vấn (`getTemplateBySlug`, `getTemplatesByCategory`, `getAdjacentTemplates`).
- **`src/templates/<slug>/`**: Mỗi mẫu giao diện là một module React độc lập gồm `index.tsx` và dữ liệu tiếng Việt cục bộ (`data.ts`), tự quản lý state tương tác và bảng màu/phong cách riêng.
- **`src/components/gallery/`**: Các thành phần của trang chủ Creative Agency (`StudioHeader`, `AgencyHero`, `TemplateFilterBar`, `BentoGalleryGrid`, `ScaledPreviewFrame`, `ProcessSection`, `StudioFooter`).
- **`src/components/preview/`**: Các thành phần của trình xem mẫu (`PreviewShell`, `PreviewToolbar`, `ViewportCanvas`).
- **`src/app/templates/[slug]/page.tsx`**: Trang xem mẫu có `generateStaticParams()` và `generateMetadata()` (SEO/OG riêng cho từng mẫu).
- **`src/app/preview/[slug]/page.tsx`**: Route cô lập hoàn toàn không gắn Header/Footer của Gallery, chỉ render component mẫu ở kích thước 100% viewport để nhúng vào `<iframe>`.

### 2.2 Core Data Contracts
- **Static Route Generation**:
  - `src/app/templates/[slug]/page.tsx` và `src/app/preview/[slug]/page.tsx` đều export `generateStaticParams()` đọc từ `TEMPLATE_REGISTRY`.
  - Hỗ trợ helper `withBasePath(path)` dựa trên `process.env.NEXT_PUBLIC_BASE_PATH || ""` cho `iframe src` (vì thẻ `<iframe src>` thuần HTML không tự động cộng `basePath` như `next/link`).
- **Scaled Live Thumbnail Mechanism (`ScaledPreviewFrame`)**:
  - Giả lập viewport desktop gốc `1440 × 900` bên trong `<iframe>` với `pointer-events: none`, `tabIndex={-1}`, `aria-hidden="true"`.
  - Dùng `ResizeObserver` tính tỷ lệ `scale = containerWidth / 1440` để co giãn sắc nét theo đúng chiều rộng thẻ Bento (wide / tall / standard).
  - Dùng `IntersectionObserver` (`rootMargin: "250px"`) để chỉ mount `<iframe>` khi thẻ gần khung nhìn, hiển thị shimmer skeleton cho tới sự kiện `onLoad`.
- **Viewport Switcher (`PreviewShell`)**:
  - `desktop`: `w-full h-full` (100% chiều rộng khung xem)
  - `tablet`: `w-[768px]` căn giữa trong khung stage có viền thiết bị tinh tế
  - `mobile`: `w-[390px]` căn giữa mô phỏng khung điện thoại hiện đại
  - `fullscreen`: Ẩn thanh toolbar (chỉ giữ nút nổi nhỏ góc dưới phải để thoát) hoặc nút mở trực tiếp `/preview/[slug]` ở tab mới.

### 2.3 Isolation, Security & Failure Modes
- **CSS & Scroll Isolation**: Nhờ render qua `/preview/[slug]` trong `<iframe>`, các hiệu ứng `sticky`/`fixed`, `min-h-screen`, bảng màu dark/light và media queries của từng mẫu không bao giờ xung đột với trang Gallery.
- **Unsplash Image Fallback**: Tạo component dùng chung `SafeImage` (`src/components/ui/SafeImage.tsx`) bọc thẻ `<img>` với `loading="lazy"`, hiệu ứng fade-in khi tải xong và gradient fallback có biểu tượng tinh tế nếu URL ngoài gặp sự cố mạng.
- **Static Export Safety**: Tuyệt đối không dùng `cookies()`, `headers()`, API routes hoặc `next/image` optimizer mặc định; toàn bộ build xuất tĩnh sang `out/`.

---

## 3. Delta Architecture — `nha-nail-luxury` & 6-Template Bento Grid (`UNIT-10` → `UNIT-11`)
- **True Bento Prominence (`GalleryShowcase.tsx`)**: Đặt `nha-nail-luxury` ở `index 0` (`lg:col-span-7` Desktop) đối xứng cùng `kova-ai-saas` ở `index 1` (`lg:col-span-5 lg:row-span-2` Mobile `390px` nền tối Obsidian), giữ nguyên tương phản Dark/Light và tự khép kín hàng 4 (`axiom-lop-hoc` 7 cột + Studio CTA 5 cột).
- **Category Grid Balancing (`src/app/danh-muc/[category]/page.tsx`)**: Bổ sung `getCategoryGridSlot(index, total)` phân bổ `7 + 5` khi có 2 mẫu (`/danh-muc/dich-vu/`) và bổ sung thẻ CTA khi số mẫu lẻ (`total % 2 === 1`) để mọi trang danh mục luôn kín `12/12` cột.
- **Asset Isolation & Subpath Compatibility**: 8 ảnh WebP trong `public/images/nha-nail-luxury/*.webp` và OG `public/og/nha-nail-luxury.png` luôn truy cập qua `withBasePath(...)` để hoạt động chuẩn cả ở root domain lẫn `NEXT_PUBLIC_BASE_PATH=/awesome-apps-UI`.

