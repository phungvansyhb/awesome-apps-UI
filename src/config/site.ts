export interface SiteContactInfo {
  hotline: string;
  hotlineHref: string;
  zaloUrl: string;
  email: string;
  facebookUrl: string;
  address: string;
  workingHours: string;
}

export interface SiteConfig {
  brandName: string;
  siteUrl: string;
  tagline: string;
  description: string;
  locale: string;
  contact: SiteContactInfo;
  navigation: {
    label: string;
    href: string;
  }[];
}

export const siteConfig: SiteConfig = {
  brandName: "Xưởng Phần Mềm",
  siteUrl: (
    process.env.NEXT_PUBLIC_SITE_URL || "https://xuong-phan-mem.pages.dev"
  ).replace(/\/+$/, ""),
  tagline: "Tuyển tập mẫu website & phần mềm tương tác chuẩn SEO",
  description:
    "Khám phá thư viện mẫu website và giao diện phần mềm được thiết kế chỉn chu theo từng ngành hàng: Tiệm Nail Luxury, Bán lẻ E-commerce, Landing Page SaaS, Portfolio sáng tạo, Nhà hàng Bistro và Giáo dục STEM.",
  locale: "vi_VN",
  contact: {
    hotline: "0901 234 567",
    hotlineHref: "tel:+84901234567",
    zaloUrl: "https://zalo.me/0901234567",
    email: "hello@xuongphanmem.vn",
    facebookUrl: "https://facebook.com/xuongphanmem",
    address: "Tầng 8, Tòa nhà Sáng Tạo, Quận 1, TP. Hồ Chí Minh",
    workingHours: "Thứ 2 – Thứ 7 · 08:30 – 18:00",
  },
  navigation: [
    { label: "Bộ sưu tập", href: "/#bo-suu-tap" },
    { label: "Điểm nổi bật", href: "/#diem-noi-bat" },
    { label: "Đánh giá", href: "/#danh-gia" },
    { label: "Hỏi đáp", href: "/#hoi-dap" },
    { label: "Liên hệ", href: "/#lien-he" },
  ],
};
