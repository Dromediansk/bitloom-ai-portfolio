import type { Metadata } from "next";
import { useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";
import PageMasthead from "@/components/loom/PageMasthead";
import { siteConfig } from "@/lib/config";

/**
 * Privacy policy of the Readnest app, linked from its store listing: keep the URL stable.
 * The text mirrors `app/privacy-policy.tsx` in the readnest repo; update both together.
 */
const SECTIONS = [
  { key: "dataCollection", paragraphs: 2 },
  { key: "dataStorage", paragraphs: 1 },
  { key: "thirdParty", paragraphs: 1 },
  { key: "findingBooks", paragraphs: 2 },
  { key: "camera", paragraphs: 2 },
  { key: "reminders", paragraphs: 1 },
  { key: "appUpdates", paragraphs: 1 },
  { key: "contact", paragraphs: 1 },
  { key: "control", paragraphs: 1 },
  { key: "changes", paragraphs: 1 },
];

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "readnestPrivacy" });

  return {
    title: `${t("title")} | Bitloom`,
    description: t("metaDescription"),
  };
}

export default function ReadnestPrivacyPage() {
  const t = useTranslations("readnestPrivacy");

  return (
    <>
      <PageMasthead title={t("title")} chapterLabel={t("title")} weave="plain" compact>
        <p className="loom-soft">{t("intro")}</p>
      </PageMasthead>
      <section className="loom-g-paper loom-section loom-doc-section">
        <div className="loom-wrap">
          <div className="loom-doc">
            {SECTIONS.map(({ key, paragraphs }) => (
              <section key={key}>
                <h2>{t(`sections.${key}.title`)}</h2>
                {Array.from({ length: paragraphs }, (_, i) => (
                  <p key={i}>
                    {t.rich(`sections.${key}.content.paragraph${i + 1}`, {
                      openLibrary: (chunks) => (
                        <a href="https://openlibrary.org" target="_blank" rel="noopener noreferrer">
                          {chunks}
                        </a>
                      ),
                      googlePrivacy: (chunks) => (
                        <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">
                          {chunks}
                        </a>
                      ),
                      email: (chunks) => <a href={`mailto:${siteConfig.contact.email}`}>{chunks}</a>,
                    })}
                  </p>
                ))}
              </section>
            ))}
            <p className="loom-soft loom-doc__gap">{t("lastUpdated")}</p>
          </div>
        </div>
      </section>
    </>
  );
}
