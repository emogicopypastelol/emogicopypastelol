import Link from "next/link";
import { ExternalLink, LegalPage } from "@/components/LegalPage";
import { CONTACT_EMAIL, SITE_NAME, SITE_URL, pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Terms & Conditions",
  description:
    "Terms and conditions for using CopyPaste Unicode: acceptable use of our copy-paste tools, intellectual property, third-party content, and disclaimer of warranties.",
  path: "/terms",
});

export default function TermsPage() {
  const email = <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>;

  return (
    <LegalPage
      path="/terms"
      title="Terms & Conditions"
      intro={
        <>
          These terms explain the rules for using {SITE_NAME} at{" "}
          <span className="break-all">{SITE_URL}</span>. They are written to be read, so please take a
          few minutes to go through them.
        </>
      }
    >
      <h2>1. Agreement to these terms</h2>
      <p>
        By accessing or using {SITE_NAME} (the &ldquo;Service&rdquo;), you agree to these Terms &amp;
        Conditions and to our <Link href="/privacy-policy">Privacy Policy</Link>. If you do not agree, please
        do not use the Service. If you use the Service on behalf of an organization, you confirm that you are
        allowed to accept these terms for it.
      </p>

      <h2>2. The Service</h2>
      <p>
        {SITE_NAME} is a free online tool for browsing, searching and copying emoji, text symbols, kaomoji,
        invisible characters and other Unicode characters, together with information about them such as
        names and code points. The Service is free and does not require an account.
      </p>
      <p>
        We may change, add or remove features, pages or characters at any time, and we may suspend or stop
        the Service, with or without notice. We are not liable to you or anyone else for doing so.
      </p>

      <h2>3. Using the characters you copy</h2>
      <p>
        Unicode characters, including emoji, symbols and the invisible characters on this site, are part of
        an open, public standard. You are free to copy them and use them in personal and commercial work, such
        as messages, social media posts, usernames, documents, designs and software. You do not need to
        credit us.
      </p>
      <p>
        How a character looks depends on the device, app and font used to display it. Apple, Google,
        Microsoft, Samsung and others each design their own emoji artwork, and those designs belong to their
        owners. Copying a character from our site gives you the character itself, not a licence to any
        company&apos;s artwork.
      </p>

      <h2>4. Acceptable use</h2>
      <p>You agree to use the Service lawfully and respectfully. In particular, you agree not to:</p>
      <ul>
        <li>use the Service, or characters copied from it, for anything illegal, fraudulent or harmful;</li>
        <li>
          use look-alike or invisible characters to impersonate people or brands, disguise malicious links,
          evade content filters or moderation, or mislead others;
        </li>
        <li>use characters copied from the site to harass, threaten or abuse anyone;</li>
        <li>
          scrape, crawl or download the site in bulk with automated tools in a way that puts a heavy load on
          our servers, other than normal search engine indexing;
        </li>
        <li>
          try to break, overload, probe or get around the security of the Service, or introduce viruses or
          other harmful code;
        </li>
        <li>
          copy the site&apos;s design, text or compilation and republish it as your own website or app; or
        </li>
        <li>
          click on ads artificially, use bots to generate ad impressions, or otherwise interfere with the
          advertising on the site.
        </li>
      </ul>
      <p>We may block access to the Service for anyone who breaks these rules.</p>

      <h2>5. Games, apps and social platforms</h2>
      <p>
        Some pages suggest characters for game names, clan tags, profile bios or blank messages on platforms
        such as Free Fire, BGMI, Instagram, WhatsApp and others. {SITE_NAME} is not affiliated with,
        endorsed by or sponsored by any of these platforms, and their names and trademarks belong to their
        owners. Each platform has its own rules about which characters are allowed and can change them at any
        time. It is your responsibility to follow those rules. We are not responsible if a platform rejects a
        name, removes content or takes action on your account.
      </p>

      <h2>6. Intellectual property</h2>
      <p>
        The Unicode characters themselves are not owned by us. The website&apos;s original content (including
        its design, layout, logo, written text, page collections, curated lists, code and the way the
        information is selected and arranged) is owned by {SITE_NAME} and protected by copyright and other
        intellectual property laws. You may view and share links to our pages, and copy characters as
        described above, but you may not reproduce substantial parts of the site without our written
        permission.
      </p>
      <h3>Open-source and third-party materials</h3>
      <p>
        We gratefully use free and open resources, which remain the property of their owners and are used
        under their licences:
      </p>
      <ul>
        <li>
          Character names and properties come from the{" "}
          <ExternalLink href="https://home.unicode.org/">Unicode Standard</ExternalLink>, © Unicode, Inc.,
          used under the <ExternalLink href="https://www.unicode.org/license.txt">Unicode License</ExternalLink>.
          Unicode is a registered trademark of Unicode, Inc. in the United States and other countries.
          {SITE_NAME} is not affiliated with or endorsed by Unicode, Inc.
        </li>
        <li>
          Emoji metadata is provided by the{" "}
          <ExternalLink href="https://github.com/muan/unicode-emoji-json">unicode-emoji-json</ExternalLink>{" "}
          project under the MIT License.
        </li>
        <li>
          Flag and fallback emoji images are from{" "}
          <ExternalLink href="https://github.com/jdecked/twemoji">Twemoji</ExternalLink>, © Twitter, Inc. and
          other contributors, licensed under{" "}
          <ExternalLink href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</ExternalLink>.
        </li>
      </ul>
      <p>
        If you believe something on the site infringes your copyright or other rights, email {email} with a
        description of the material, its location on our site, and your contact details. We will review it
        and remove it where appropriate.
      </p>

      <h2>7. Advertising and third-party links</h2>
      <p>
        The Service is funded by advertising, including ads served by Google AdSense. Ads and links to other
        websites are provided by third parties. We do not control or endorse them and are not responsible for
        their content, products, services or privacy practices. Any dealings you have with advertisers are
        between you and them. See our <Link href="/privacy-policy">Privacy Policy</Link> for how advertising
        cookies work and how to opt out of personalized ads.
      </p>

      <h2>8. Disclaimer of warranties</h2>
      <p>
        The Service is provided <strong>&ldquo;as is&rdquo; and &ldquo;as available&rdquo;</strong>, without
        warranties of any kind, whether express or implied. To the fullest extent allowed by law, we disclaim
        all warranties, including implied warranties of merchantability, fitness for a particular purpose,
        accuracy, and non-infringement.
      </p>
      <p>
        We work hard to keep character data accurate, but we do not guarantee that the Service will be
        uninterrupted, secure or error-free, that every character will display or paste correctly on every
        device, app or platform, or that any information on the site is complete or current. You use the
        Service and any characters you copy at your own risk.
      </p>

      <h2>9. Limitation of liability</h2>
      <p>
        To the fullest extent allowed by law, {SITE_NAME} and the people who run it will not be liable for any
        indirect, incidental, special, consequential or punitive damages, or for any loss of data, profits,
        revenue, accounts or goodwill, arising from or related to your use of, or inability to use, the
        Service. This applies even if we were told such damages were possible. Because the Service is free,
        our total liability for any claim relating to it is limited to zero, or the lowest amount allowed by
        applicable law.
      </p>
      <p>
        Some jurisdictions do not allow certain warranties to be excluded or liability to be limited, so some
        of the above may not apply to you. Nothing in these terms limits any rights you have under consumer
        protection laws that cannot be waived.
      </p>

      <h2>10. Indemnity</h2>
      <p>
        You agree to defend and hold harmless {SITE_NAME} and the people who run it from any claims, damages
        or costs (including reasonable legal fees) that arise from your misuse of the Service or your breach
        of these terms.
      </p>

      <h2>11. Changes to these terms</h2>
      <p>
        We may update these Terms &amp; Conditions from time to time. When we do, we will change the
        &ldquo;Last updated&rdquo; date at the top of this page. Continuing to use the Service after an
        update means you accept the revised terms.
      </p>

      <h2>12. General</h2>
      <p>
        If any part of these terms is found to be unenforceable, the rest will remain in full effect. If we
        do not enforce a right or provision, that does not waive it. These terms, together with our Privacy
        Policy, are the entire agreement between you and us about the Service. They are governed by the laws
        of the jurisdiction where {SITE_NAME}&apos;s operator is based, without regard to conflict-of-law
        rules, except where the law of your country of residence requires otherwise.
      </p>

      <h2>13. Contact</h2>
      <p>
        Questions about these terms? Email {email} or visit our <Link href="/contact">Contact Us</Link> page.
      </p>
    </LegalPage>
  );
}
