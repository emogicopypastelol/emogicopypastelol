import Link from "next/link";
import { Mail, ShieldCheck, Bug } from "lucide-react";
import { LegalPage } from "@/components/LegalPage";
import { CONTACT_EMAIL, SITE_NAME, pageMetadata } from "@/lib/site";
import { ContactForm } from "./ContactForm";

export const metadata = pageMetadata({
  title: "Contact Us",
  description:
    "Contact the CopyPaste Unicode team. Report a character that won't copy, suggest a symbol, or ask about privacy, advertising or partnerships.",
  path: "/contact",
});

const contactJsonLd = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  name: `Contact ${SITE_NAME}`,
  mainEntity: {
    "@type": "Organization",
    name: SITE_NAME,
    email: CONTACT_EMAIL,
    contactPoint: { "@type": "ContactPoint", contactType: "customer support", email: CONTACT_EMAIL, availableLanguage: "English" },
  },
};

export default function ContactPage() {
  return (
    <LegalPage
      path="/contact"
      title="Contact Us"
      showUpdated={false}
      intro="Questions, bug reports, suggestions or privacy requests: we read every message and reply as soon as we can."
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(contactJsonLd) }} />

      <div className="grid gap-3 sm:grid-cols-3">
        <div className="legal-callout">
          <Mail size={18} className="text-primary" />
          <p className="mt-2 text-sm font-semibold text-foreground">Email</p>
          <a href={`mailto:${CONTACT_EMAIL}`} className="break-all text-sm">
            {CONTACT_EMAIL}
          </a>
        </div>
        <div className="legal-callout">
          <ShieldCheck size={18} className="text-primary" />
          <p className="mt-2 text-sm font-semibold text-foreground">Privacy requests</p>
          <p className="text-sm">Use the &ldquo;Privacy request&rdquo; topic below</p>
        </div>
        <div className="legal-callout">
          <Bug size={18} className="text-primary" />
          <p className="mt-2 text-sm font-semibold text-foreground">Reporting a bug?</p>
          <p className="text-sm">Include the page link and your device or browser</p>
        </div>
      </div>

      <h2>Send us a message</h2>
      <div className="legal-callout">
        <ContactForm email={CONTACT_EMAIL} />
      </div>

      <h2>Before you write</h2>
      <ul>
        <li>
          <strong>A character shows as a box or question mark?</strong> Your device&apos;s font does not
          include it yet. Updating your operating system usually fixes this. The copied character itself is
          still correct.
        </li>
        <li>
          <strong>An emoji looks different after pasting?</strong> Each platform (Apple, Google, Microsoft,
          Samsung) draws emoji in its own style. The character is the same; only the artwork changes.
        </li>
        <li>
          <strong>Privacy or data questions?</strong> Our <Link href="/privacy-policy">Privacy Policy</Link>{" "}
          explains what we collect, how advertising cookies work and how to opt out. You can also email us
          with any privacy request.
        </li>
        <li>
          <strong>Copyright or legal notices?</strong> Please see our{" "}
          <Link href="/terms">Terms &amp; Conditions</Link> and include enough detail for us to find the
          content you are writing about.
        </li>
      </ul>
      <p>
        We only use the details you send to reply to you. We never sell your email address or add it to a
        mailing list.
      </p>
    </LegalPage>
  );
}
