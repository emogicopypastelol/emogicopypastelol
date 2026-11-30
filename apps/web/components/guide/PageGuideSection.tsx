import { Lightbulb, MousePointerClick, TextCursorInput } from "lucide-react";
import type { PageGuide } from "@/data/seo-pages";

/** FAQPage structured data; the questions and answers match the visible FAQ word for word. */
export function faqJsonLd(guide: PageGuide) {
  return {
    "@type": "FAQPage",
    mainEntity: guide.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a },
    })),
  };
}

function Steps({ steps }: { steps: readonly string[] }) {
  return (
    <ol className="mt-3 space-y-3">
      {steps.map((step, index) => (
        <li key={index} className="flex gap-3">
          <span className="niche-step" aria-hidden="true">
            {index + 1}
          </span>
          <span className="pt-0.5">{step}</span>
        </li>
      ))}
    </ol>
  );
}

/** Editorial guide rendered below the tool: overview, how-to, use cases and FAQ. */
export function PageGuideSection({ slug, guide }: { slug: string; guide: PageGuide }) {
  const heading = (part: string) => `${slug}-${part}`;

  return (
    <div className="guide">
      <section className="niche-section" aria-labelledby={heading("overview")}>
        <h2 id={heading("overview")} className="niche-section__title">
          Introduction &amp; Overview
        </h2>
        <div className="guide-prose mt-3">
          {guide.overview.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
      </section>

      <section className="niche-section" aria-labelledby={heading("howto")}>
        <h2 id={heading("howto")} className="niche-section__title">
          How to Use This Tool
        </h2>
        <div className="guide-prose mt-4 grid gap-6 md:grid-cols-2">
          <div>
            <h3 className="guide-method">
              <MousePointerClick size={17} aria-hidden="true" />
              Method 1: One-Click Copy
            </h3>
            <Steps steps={guide.oneClick} />
          </div>
          <div>
            <h3 className="guide-method">
              <TextCursorInput size={17} aria-hidden="true" />
              Method 2: Manual Copy &amp; Testing
            </h3>
            <Steps steps={guide.manual} />
          </div>
        </div>
        <p className="niche-tip">
          <Lightbulb size={16} className="mt-0.5 shrink-0 text-accent-text" aria-hidden="true" />
          <span>{guide.tip}</span>
        </p>
      </section>

      <section className="niche-section" aria-labelledby={heading("uses")}>
        <h2 id={heading("uses")} className="niche-section__title">
          Where You Can Use It
        </h2>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          {guide.uses.map((use) => (
            <li key={use.title} className="guide-use">
              <h3 className="font-semibold text-foreground">{use.title}</h3>
              <p className="mt-1">{use.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="niche-section" aria-labelledby={heading("faq")}>
        <h2 id={heading("faq")} className="niche-section__title">
          Frequently Asked Questions
        </h2>
        <dl className="guide-faq mt-2">
          {guide.faqs.map((faq) => (
            <div key={faq.q}>
              <dt>{faq.q}</dt>
              <dd>{faq.a}</dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}
