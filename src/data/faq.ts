import type { TemplateMetadata } from "@/templates/types";

export interface FaqItem {
  question: string;
  answer: string;
}

export const HOME_FAQS: FaqItem[] = [
  {
    question:
      "Các mẫu giao diện tại Xưởng Phần Mềm có hỗ trợ tùy biến theo nhận diện thương hiệu riêng không?",
    answer:
      "Có. Toàn bộ màu sắc, phông chữ tiếng Việt, bố cục nội dung, hình ảnh và tên miền đều được đội ngũ Xưởng Phần Mềm may đo lại 100% theo bộ nhận diện thương hiệu của doanh nghiệp trong 5–10 ngày làm việc.",
  },
  {
    question:
      "Tôi có thể bấm thử trực tiếp trên điện thoại và máy tính trước khi đặt làm không?",
    answer:
      "Có. Mỗi mẫu trong thư viện đều là ứng dụng web chạy thật (Live Demo), không phải ảnh thiết kế tĩnh. Bạn có thể chuyển đổi qua lại giữa khung hình Máy tính, Máy tính bảng và Điện thoại 390px ngay trên thanh công cụ.",
  },
  {
    question:
      "Website bàn giao có chuẩn SEO kỹ thuật và tối ưu tốc độ tải trang không?",
    answer:
      "Mỗi dự án bàn giao đều được cấu hình sẵn thẻ Canonical, Sitemap XML, Robots.txt, dữ liệu có cấu trúc JSON-LD (Schema.org), ảnh chia sẻ Open Graph (Zalo/Facebook) và tối ưu điểm Core Web Vitals.",
  },
  {
    question:
      "Tôi có được bàn giao toàn bộ mã nguồn sạch và tự chủ hosting/domain không?",
    answer:
      "Có. Bạn sở hữu 100% mã nguồn Next.js + TypeScript + Tailwind CSS sạch sẽ, không bị khóa vào nền tảng đóng và có thể triển khai lên Cloudflare Pages, Vercel hoặc máy chủ riêng của doanh nghiệp.",
  },
  {
    question:
      "Thời gian và quy trình triển khai một website từ mẫu có sẵn mất bao lâu?",
    answer:
      "Quy trình gồm 4 bước gọn nhẹ: (1) Chọn mẫu tương tác phù hợp ngành hàng, (2) Gửi nội dung & nhận diện thương hiệu qua Zalo/Email, (3) Đội ngũ tinh chỉnh & dựng bản chạy thử trong 5–10 ngày, (4) Nghiệm thu, tối ưu SEO và bàn giao trọn gói.",
  },
];

export function getTemplateFaqs(
  template: TemplateMetadata,
  categoryLabel: string
): FaqItem[] {
  return [
    {
      question: `Mẫu "${template.name}" phù hợp với những doanh nghiệp hoặc cá nhân nào?`,
      answer: `Mẫu thuộc nhóm ${categoryLabel}, được thiết kế chuyên biệt cho: ${(
        template.idealFor ?? [
          "Thương hiệu cần giao diện hiện đại, tải nhanh",
          "Doanh nghiệp ưu tiên trải nghiệm di động & tỷ lệ chuyển đổi",
        ]
      ).join("; ")}.`,
    },
    {
      question: `Khi triển khai mẫu "${template.name}" có thể thay đổi màu sắc, phông chữ và tính năng không?`,
      answer:
        "Hoàn toàn có thể. Đội ngũ Xưởng Phần Mềm sẽ điều chỉnh bảng màu chủ đạo, hệ thống chữ tiếng Việt, cấu trúc mục và kết nối thêm API/biểu mẫu/giỏ hàng theo đúng quy trình vận hành thực tế của bạn.",
    },
    {
      question: `Thời gian hoàn thiện và bàn giao mẫu "${template.name}" là bao lâu?`,
      answer:
        "Thông thường từ 5 đến 10 ngày làm việc kể từ khi chốt nội dung và hình ảnh thương hiệu, bao gồm cả kiểm thử đa thiết bị (Desktop, Tablet, Mobile) và cấu hình SEO kỹ thuật.",
    },
  ];
}
