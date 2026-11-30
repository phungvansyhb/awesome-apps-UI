import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  ChevronRight,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import { StudioFooter } from "@/components/gallery/StudioFooter";
import { StudioHeader } from "@/components/gallery/StudioHeader";
import { TemplateCard } from "@/components/gallery/TemplateCard";
import { siteConfig } from "@/config/site";
import {
  getActiveCategories,
  getCategoryById,
  getTemplatesByCategory,
} from "@/templates/registry";
import type { TemplateMetadata } from "@/templates/types";

interface CategoryPageProps {
  params: Promise<{ category: string }>;
}

function getCategoryGridSlot(index: number, total: number): string {
  if (total === 1) {
    return "lg:col-span-7";
  }

  if (total === 2) {
    return index === 0 ? "lg:col-span-7" : "lg:col-span-5";
  }

  const rowIndex = Math.floor(index / 2);
  const isEvenRow = rowIndex % 2 === 0;
  const isFirstInRow = index % 2 === 0;

  if (isEvenRow) {
    return isFirstInRow ? "lg:col-span-7" : "lg:col-span-5";
  }
  return isFirstInRow ? "lg:col-span-5" : "lg:col-span-7";
}

function getCategoryCtaSpan(total: number): string | null {
  if (total === 1) {
    return "lg:col-span-5";
  }
  if (total >= 3 && total % 2 === 1) {
    const rowIndex = Math.floor(total / 2);
    return rowIndex % 2 === 0 ? "lg:col-span-5" : "lg:col-span-7";
  }
  return null;
}

export function generateStaticParams() {
  return getActiveCategories().map((cat) => ({
    category: cat.id,
  }));
}

export async function generateMetadata({
  params,
}: CategoryPageProps): Promise<Metadata> {
  const { category: categoryId } = await params;
  const category = getCategoryById(categoryId);
  if (!category) {
    return { title: "Danh mục không tồn tại" };
  }

  const templates = getTemplatesByCategory(category.id);
  const canonicalPath = `/danh-muc/${category.id}/`;
  const firstOgImage = templates[0]?.ogImage ?? "/og/og-home.png";
  const title = `Mẫu website ${category.label} chuẩn SEO`;
  const description = `${category.description} Trải nghiệm trực tiếp các mẫu giao diện ${category.label} đa thiết bị tại ${siteConfig.brandName}.`;

  return {
    title,
    description,
    keywords: [
      `mẫu website ${category.shortLabel.toLowerCase()}`,
      `thiết kế website ${category.label.toLowerCase()}`,
      siteConfig.brandName,
    ],
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      title: `${title} | ${siteConfig.brandName}`,
      description,
      url: canonicalPath,
      siteName: siteConfig.brandName,
      locale: siteConfig.locale,
      type: "website",
      images: [
        {
          url: firstOgImage,
          width: 1200,
          height: 630,
          alt: `${title} — ${siteConfig.brandName}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${siteConfig.brandName}`,
      description,
      images: [firstOgImage],
    },
  };
}

export default async function CategoryLandingPage({
  params,
}: CategoryPageProps) {
  const { category: categoryId } = await params;
  const category = getCategoryById(categoryId);

  if (!category) {
    notFound();
  }

  const activeCategories = getActiveCategories();
  const serializableTemplates: TemplateMetadata[] = getTemplatesByCategory(
    category.id
  ).map(({ Component: _unused, ...meta }) => {
    void _unused;
    return meta;
  });

  if (serializableTemplates.length === 0) {
    notFound();
  }

  const canonicalUrl = `${siteConfig.siteUrl}/danh-muc/${category.id}/`;

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        name: `Mẫu website ${category.label}`,
        description: category.description,
        url: canonicalUrl,
        inLanguage: "vi-VN",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Trang chủ",
            item: `${siteConfig.siteUrl}/`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: category.label,
            item: canonicalUrl,
          },
        ],
      },
      {
        "@type": "ItemList",
        numberOfItems: serializableTemplates.length,
        itemListElement: serializableTemplates.map((template, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          name: template.name,
          url: `${siteConfig.siteUrl}/templates/${template.slug}/`,
        })),
      },
    ],
  };

  return (
    <div className="flex min-h-screen flex-col bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <StudioHeader />

      <main className="mx-auto w-full max-w-[1360px] flex-1 px-5 py-12 sm:px-8 sm:py-16">
        <nav
          aria-label="Breadcrumb"
          className="mb-6 flex flex-wrap items-center gap-1.5 text-xs font-medium text-[var(--text-muted)]"
        >
          <Link
            href="/"
            className="transition-colors hover:text-[var(--text-primary)]"
          >
            Trang chủ
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="text-[var(--text-primary)]">{category.label}</span>
        </nav>

        <div className="max-w-3xl">
          <p className="text-[11px] font-semibold tracking-[0.14em] text-[var(--accent-highlight)] uppercase">
            Danh mục ngành hàng · {siteConfig.brandName}
          </p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-5xl">
            Mẫu website {category.label}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
            {category.description} Bấm vào từng mẫu để trải nghiệm trực tiếp trên
            Desktop, Tablet và Mobile 390px.
          </p>
        </div>

        {/* Category switcher pills */}
        <div className="mt-8 flex flex-wrap items-center gap-2">
          <Link
            href="/#bo-suu-tap"
            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2 text-xs font-semibold text-[var(--text-secondary)] transition-colors hover:border-[var(--text-muted)] hover:text-[var(--text-primary)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Tất cả ngành hàng</span>
          </Link>
          {activeCategories.map((cat) => {
            const isCurrent = cat.id === category.id;
            return (
              <Link
                key={cat.id}
                href={`/danh-muc/${cat.id}/`}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                  isCurrent
                    ? "bg-[var(--accent-primary)] text-[var(--accent-primary-fg)]"
                    : "border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--text-muted)] hover:text-[var(--text-primary)]"
                }`}
              >
                {cat.shortLabel}
              </Link>
            );
          })}
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {serializableTemplates.map((template, index) => (
            <TemplateCard
              key={template.slug}
              template={template}
              index={index}
              colSpanClass={getCategoryGridSlot(
                index,
                serializableTemplates.length
              )}
              viewport="desktop"
            />
          ))}

          {(() => {
            const ctaSpan = getCategoryCtaSpan(serializableTemplates.length);
            if (!ctaSpan) return null;

            return (
              <aside className={`flex flex-col ${ctaSpan}`}>
                <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-[22px] border border-dashed border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 transition-all duration-300 hover:border-[var(--text-muted)] hover:shadow-[0_24px_60px_rgba(0,0,0,0.08)] sm:p-8">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-20 -right-20 h-56 w-56 rounded-full bg-[var(--accent-highlight)]/10 blur-3xl"
                  />

                  <div className="relative z-10">
                    <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-3 py-1 text-[11px] font-semibold text-[var(--text-secondary)]">
                      <Sparkles className="h-3.5 w-3.5 text-[var(--accent-highlight)]" />
                      <span>Dịch vụ dựng mẫu riêng</span>
                    </div>

                    <h2 className="mt-5 text-2xl leading-tight font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
                      Thiết kế may đo cho ngành {category.shortLabel}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                      Chưa thấy đúng tông màu hoặc cấu trúc trang bạn mong muốn?{" "}
                      <span className="font-semibold text-[var(--text-primary)]">
                        {siteConfig.brandName}
                      </span>{" "}
                      dựng giao diện tương tác riêng cho ngành{" "}
                      {category.label.toLowerCase()} trong 5–10 ngày.
                    </p>

                    <ul className="mt-6 space-y-2.5 border-t border-dashed border-[var(--border-subtle)] pt-5 text-xs text-[var(--text-secondary)]">
                      {[
                        "Trải nghiệm bản mẫu chạy thật trên Desktop, Tablet & Mobile",
                        "Tùy biến 100% nhận diện, bảng giá VND & luồng đặt lịch",
                        "Tối ưu SEO kỹ thuật & bàn giao mã nguồn sạch",
                      ].map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[var(--accent-highlight)]/15 text-[var(--accent-highlight)]">
                            <Check className="h-2.5 w-2.5 stroke-[3]" />
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="relative z-10 mt-8 flex flex-wrap items-center gap-3 border-t border-[var(--border-subtle)]/80 pt-5">
                    <Link
                      href="/#lien-he"
                      className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-primary)] px-5 py-2.5 text-xs font-semibold text-[var(--accent-primary-fg)] transition-opacity hover:opacity-90"
                    >
                      <span>Đặt thiết kế riêng</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                    <a
                      href={siteConfig.contact.zaloUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4 py-2.5 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--text-muted)]"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      <span>Nhắn Zalo tư vấn</span>
                    </a>
                  </div>
                </div>
              </aside>
            );
          })()}
        </div>
      </main>

      <StudioFooter />
    </div>
  );
}
