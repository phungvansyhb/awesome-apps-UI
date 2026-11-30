import { AgencyHero } from "@/components/gallery/AgencyHero";
import { BentoHighlightsSection } from "@/components/gallery/BentoHighlightsSection";
import { FaqSection } from "@/components/gallery/FaqSection";
import { GalleryShowcase } from "@/components/gallery/GalleryShowcase";
import { ShowcaseMarquee } from "@/components/gallery/ShowcaseMarquee";
import { StudioFooter } from "@/components/gallery/StudioFooter";
import { StudioHeader } from "@/components/gallery/StudioHeader";
import { WallOfLoveSection } from "@/components/gallery/WallOfLoveSection";
import { siteConfig } from "@/config/site";
import { HOME_FAQS } from "@/data/faq";
import { TEMPLATE_REGISTRY } from "@/templates/registry";
import type { TemplateMetadata } from "@/templates/types";

export default function HomePage() {
  const serializableTemplates: TemplateMetadata[] = TEMPLATE_REGISTRY.map(
    ({ Component: _unused, ...meta }) => {
      void _unused;
      return meta;
    }
  );

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        name: siteConfig.brandName,
        url: siteConfig.siteUrl,
        description: siteConfig.description,
        inLanguage: "vi-VN",
      },
      {
        "@type": "Organization",
        name: siteConfig.brandName,
        url: siteConfig.siteUrl,
        logo: `${siteConfig.siteUrl}/icon.svg`,
        email: siteConfig.contact.email,
        telephone: siteConfig.contact.hotline,
        sameAs: [siteConfig.contact.facebookUrl],
      },
      {
        "@type": "ItemList",
        name: "Bộ sưu tập mẫu website & phần mềm tương tác",
        numberOfItems: serializableTemplates.length,
        itemListElement: serializableTemplates.map((template, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: template.name,
          url: `${siteConfig.siteUrl}/templates/${template.slug}/`,
        })),
      },
      {
        "@type": "FAQPage",
        mainEntity: HOME_FAQS.map((faq) => ({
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
    <div className="flex min-h-screen flex-col bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <StudioHeader />
      <main className="flex-1">
        <AgencyHero templateCount={serializableTemplates.length} />
        <ShowcaseMarquee />
        <GalleryShowcase templates={serializableTemplates} />
        <BentoHighlightsSection />
        <WallOfLoveSection />
        <FaqSection items={HOME_FAQS} />
      </main>
      <StudioFooter />
    </div>
  );
}
