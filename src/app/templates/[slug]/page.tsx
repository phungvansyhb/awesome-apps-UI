import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Check, ChevronRight, Layers, MessageCircle, Sparkles } from "lucide-react";
import { FaqSection } from "@/components/gallery/FaqSection";
import { StudioFooter } from "@/components/gallery/StudioFooter";
import { PreviewShell } from "@/components/preview/PreviewShell";
import { siteConfig } from "@/config/site";
import { getTemplateFaqs } from "@/data/faq";
import {
  getAdjacentTemplates,
  getCategoryLabel,
  getTemplateBySlug,
  TEMPLATE_REGISTRY,
} from "@/templates/registry";

interface TemplatePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return TEMPLATE_REGISTRY.map((template) => ({
    slug: template.slug,
  }));
}

export async function generateMetadata({
  params,
}: TemplatePageProps): Promise<Metadata> {
  const { slug } = await params;
  const template = getTemplateBySlug(slug);
  if (!template) {
    return { title: "Không tìm thấy mẫu giao diện" };
  }

  const categoryLabel = getCategoryLabel(template.category);
  const canonicalPath = `/templates/${template.slug}/`;
  const ogImageUrl = template.ogImage ?? "/og/og-home.png";

  return {
    title: `${template.name} — Mẫu ${categoryLabel}`,
    description: template.description,
    keywords: [
      ...(template.seoKeywords ?? []),
      ...template.tags,
      categoryLabel,
      siteConfig.brandName,
    ],
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      title: `${template.name} (${categoryLabel}) | ${siteConfig.brandName}`,
      description: template.description,
      url: canonicalPath,
      siteName: siteConfig.brandName,
      locale: siteConfig.locale,
      type: "website",
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: `${template.name} — ${categoryLabel}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${template.name} (${categoryLabel})`,
      description: template.description,
      images: [ogImageUrl],
    },
  };
}

export default async function TemplateViewerPage({
  params,
}: TemplatePageProps) {
  const { slug } = await params;
  const template = getTemplateBySlug(slug);

  if (!template) {
    notFound();
  }

  const categoryLabel = getCategoryLabel(template.category);
  const { prev, next } = getAdjacentTemplates(template.slug);
  const relatedTemplates = TEMPLATE_REGISTRY.filter(
    (item) => item.slug !== template.slug
  ).slice(0, 3);
  const templateFaqs = getTemplateFaqs(template, categoryLabel);

  const canonicalUrl = `${siteConfig.siteUrl}/templates/${template.slug}/`;
  const categoryUrl = `${siteConfig.siteUrl}/danh-muc/${template.category}/`;
  const ogImageAbsolute = `${siteConfig.siteUrl}${template.ogImage ?? "/og/og-home.png"}`;

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        name: template.name,
        headline: template.brandTitle,
        description: template.description,
        applicationCategory: "WebApplication",
        operatingSystem: "All",
        inLanguage: "vi-VN",
        url: canonicalUrl,
        image: ogImageAbsolute,
        author: {
          "@type": "Organization",
          name: siteConfig.brandName,
          url: siteConfig.siteUrl,
        },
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
            name: categoryLabel,
            item: categoryUrl,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: template.name,
            item: canonicalUrl,
          },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: templateFaqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
  };

  return (
    <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      {/* Full-viewport interactive live preview */}
      <PreviewShell
        slug={template.slug}
        name={template.name}
        categoryLabel={categoryLabel}
        prevTemplate={prev ? { slug: prev.slug, name: prev.name } : null}
        nextTemplate={next ? { slug: next.slug, name: next.name } : null}
      />

      {/* Rich SEO & Specification Section below the interactive preview */}
      <section
        id="chi-tiet-mau"
        className="scroll-mt-16 border-t border-[var(--border-subtle)] bg-[var(--bg-canvas)] py-16 sm:py-20"
      >
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          {/* Semantic Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="mb-8 flex flex-wrap items-center gap-1.5 text-xs font-medium text-[var(--text-muted)]"
          >
            <Link
              href="/"
              className="transition-colors hover:text-[var(--text-primary)]"
            >
              Trang chủ
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link
              href={`/danh-muc/${template.category}/`}
              className="transition-colors hover:text-[var(--text-primary)]"
            >
              {categoryLabel}
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-[var(--text-primary)]">{template.name}</span>
          </nav>

          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            {/* Main SEO Copy */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1 text-[11px] font-semibold text-[var(--text-secondary)]">
                <Sparkles className="h-3.5 w-3.5 text-[var(--accent-highlight)]" />
                <span>{categoryLabel}</span>
              </div>

              <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl lg:text-[2.65rem]">
                {template.brandTitle}
              </h1>

              <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
                {template.description}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {template.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1 text-xs font-medium text-[var(--text-secondary)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Highlights */}
              <div className="mt-10 rounded-[22px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8">
                <h2 className="text-lg font-bold tracking-tight text-[var(--text-primary)]">
                  Tính năng & trải nghiệm nổi bật trên bản demo
                </h2>
                <ul className="mt-5 space-y-3.5">
                  {template.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base"
                    >
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                        <Check className="h-3 w-3 stroke-[3]" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right Sidebar: Ideal For & Conversion CTA */}
            <aside className="space-y-6 lg:col-span-5">
              {template.idealFor && template.idealFor.length > 0 && (
                <div className="rounded-[22px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-7">
                  <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.12em] text-[var(--text-muted)] uppercase">
                    <Layers className="h-4 w-4 text-[var(--accent-highlight)]" />
                    <span>Phù hợp nhất cho</span>
                  </div>
                  <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {template.idealFor.map((audience) => (
                      <li key={audience} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-highlight)]" />
                        <span>{audience}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="rounded-[22px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-7">
                <p className="text-xs font-semibold tracking-[0.12em] text-[var(--text-muted)] uppercase">
                  Triển khai theo thương hiệu của bạn
                </p>
                <h2 className="mt-2 text-xl font-bold tracking-tight text-[var(--text-primary)]">
                  Nhận báo giá & tùy biến mẫu {template.name}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                  Đội ngũ {siteConfig.brandName} hỗ trợ thay đổi toàn bộ màu sắc,
                  chữ viết, hình ảnh và tối ưu SEO hoàn chỉnh trong 5–10 ngày.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href={siteConfig.contact.zaloUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[var(--accent-primary)] px-5 py-2.5 text-xs font-semibold text-[var(--accent-primary-fg)] transition-opacity hover:opacity-90"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Nhắn Zalo tư vấn</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                  <Link
                    href={`/danh-muc/${template.category}/`}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4 py-2.5 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--text-muted)]"
                  >
                    <span>Xem thêm mẫu {categoryLabel}</span>
                  </Link>
                </div>
              </div>
            </aside>
          </div>

          {/* Internal Linking: Related Templates */}
          <div className="mt-16 border-t border-[var(--border-subtle)] pt-12">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-[11px] font-semibold tracking-[0.14em] text-[var(--text-muted)] uppercase">
                  Khám phá thêm
                </p>
                <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-[var(--text-primary)]">
                  Các mẫu giao diện tương tác khác
                </h2>
              </div>
              <Link
                href="/#bo-suu-tap"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--text-primary)] hover:underline"
              >
                <span>Xem toàn bộ thư viện</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {relatedTemplates.map((item) => (
                <Link
                  key={item.slug}
                  href={`/templates/${item.slug}/`}
                  className="group flex flex-col justify-between rounded-[20px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 transition-all hover:-translate-y-0.5 hover:border-[var(--text-muted)]"
                >
                  <div>
                    <span className="text-[11px] font-semibold tracking-[0.12em] text-[var(--text-muted)] uppercase">
                      {getCategoryLabel(item.category)}
                    </span>
                    <h3 className="mt-1.5 text-lg font-bold text-[var(--text-primary)]">
                      {item.name}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-sm text-[var(--text-secondary)]">
                      {item.tagline}
                    </p>
                  </div>
                  <div className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[var(--text-primary)]">
                    <span>Mở Live Demo</span>
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <FaqSection
        id="hoi-dap-mau"
        eyebrow="Giải đáp chi tiết"
        title={`Câu hỏi thường gặp về mẫu ${template.name}`}
        subtitle={`Thông tin triển khai, tùy biến giao diện và tối ưu SEO khi sử dụng mẫu ${template.name} tại ${siteConfig.brandName}.`}
        items={templateFaqs}
      />

      <StudioFooter />
    </div>
  );
}
