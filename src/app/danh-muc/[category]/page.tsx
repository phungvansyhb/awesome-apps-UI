import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ChevronRight } from "lucide-react";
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
              colSpanClass="lg:col-span-7"
              viewport="desktop"
            />
          ))}
        </div>
      </main>

      <StudioFooter />
    </div>
  );
}
