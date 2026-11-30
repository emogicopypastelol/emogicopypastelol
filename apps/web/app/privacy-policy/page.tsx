import Link from "next/link";
import { ExternalLink, LegalPage } from "@/components/LegalPage";
import { CONTACT_EMAIL, SITE_NAME, SITE_URL, pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Privacy Policy",
  description:
    "How CopyPaste Unicode handles your data: log files, analytics, local storage, Google AdSense and DoubleClick cookies, and how to opt out of personalized ads.",
  path: "/privacy-policy",
});

const SECTIONS = [
  { id: "who-we-are", title: "Who we are" },
  { id: "information-we-collect", title: "Information we collect" },
  { id: "how-we-use-information", title: "How we use information" },
  { id: "cookies", title: "Cookies and similar technologies" },
  { id: "advertising", title: "Advertising and Google AdSense" },
  { id: "opt-out", title: "Opting out of personalized ads" },
  { id: "consent", title: "Consent in the EEA, UK and Switzerland" },
  { id: "third-parties", title: "Third-party service providers" },
  { id: "retention", title: "How long we keep data" },
  { id: "security", title: "How we protect your data" },
  { id: "your-rights", title: "Your privacy rights" },
  { id: "children", title: "Children's privacy" },
  { id: "other-sites", title: "Links to other websites" },
  { id: "changes", title: "Changes to this policy" },
  { id: "contact", title: "Contact us" },
] as const;

function Section({ id }: { id: (typeof SECTIONS)[number]["id"] }) {
  const index = SECTIONS.findIndex((s) => s.id === id);
  return (
    <h2 id={id}>
      {index + 1}. {SECTIONS[index]?.title}
    </h2>
  );
}

export default function PrivacyPolicyPage() {
  const email = <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>;

  return (
    <LegalPage
      path="/privacy-policy"
      title="Privacy Policy"
      intro={
        <>
          This policy explains what information {SITE_NAME} collects when you use the website at{" "}
          <span className="break-all">{SITE_URL}</span>, how it is used, and the choices you have,
          including how to turn off personalized advertising.
        </>
      }
    >
      <div className="legal-callout">
        <p className="font-semibold text-foreground">The short version</p>
        <ul className="mt-2">
          <li>You can use every tool on this site without an account, and we do not ask for your name or email.</li>
          <li>Searching and copying happen in your browser. We do not see what you search for or copy.</li>
          <li>Your recently copied characters and settings stay on your own device.</li>
          <li>
            We use Google AdSense to show ads. Google and its partners may use cookies to show ads based on
            your visits to this and other websites. You can <a href="#opt-out">turn this off</a> at any time.
          </li>
          <li>We do not sell your personal information.</li>
        </ul>
      </div>

      <nav aria-label="Privacy policy contents">
        <p className="font-semibold text-foreground">Contents</p>
        <ol className="legal-toc mt-2 pl-5">
          {SECTIONS.map((s) => (
            <li key={s.id}>
              <a href={`#${s.id}`}>{s.title}</a>
            </li>
          ))}
        </ol>
      </nav>

      <Section id="who-we-are" />
      <p>
        {SITE_NAME} (&ldquo;we&rdquo;, &ldquo;us&rdquo; or &ldquo;our&rdquo;) runs a free website for finding
        and copying emoji, symbols, kaomoji and other Unicode characters. We are responsible for the
        information described in this policy. You can reach us at {email} or through our{" "}
        <Link href="/contact">Contact Us</Link> page.
      </p>
      <p>
        By using this website, you agree to the practices described in this Privacy Policy. If you do not
        agree, please do not use the site.
      </p>

      <Section id="information-we-collect" />
      <h3>Information you give us</h3>
      <p>
        We only receive personal information from you if you choose to email us, for example through the
        contact form. That message includes your email address, any name you give, and whatever you write.
        We use it only to reply to you.
      </p>

      <h3>Log files</h3>
      <p>
        Like almost every website, {SITE_NAME} uses standard server log files. When your browser requests a
        page, our hosting provider automatically records technical information such as your IP address,
        browser type and version, operating system, referring and exit pages, the pages you requested, and
        the date and time of the request. This information is not linked to anything that identifies you
        personally. We use it to keep the site secure and running, to diagnose errors, to prevent abuse and
        to understand overall traffic.
      </p>

      <h3>Analytics and performance data</h3>
      <p>
        We may use Vercel Web Analytics and Vercel Speed Insights to understand how many people visit,
        which pages are popular and how quickly pages load. These services report aggregated statistics,
        such as page views, referring websites, country, device type and loading times. They do not use
        cookies and do not give us information that identifies individual visitors.
      </p>

      <h3>Information stored on your device</h3>
      <p>
        To make the site faster to use, we save a few small items in your browser&apos;s local storage: the
        characters you recently copied, your copy tray and your preferred emoji skin tone. This information
        is stored only on your device and is never sent to us. You can remove it at any time by clearing
        your browser&apos;s site data for this website.
      </p>

      <h3>What we do not collect</h3>
      <p>
        We do not require accounts and do not ask for your name, phone number, address or payment details.
        Searches run inside your browser, so your search terms are not sent to our servers. When you copy a
        character, the site writes it to your clipboard. It never reads your clipboard.
      </p>

      <Section id="how-we-use-information" />
      <p>We use the limited information described above to:</p>
      <ul>
        <li>provide, operate and maintain the website;</li>
        <li>understand which pages and tools are useful so we can improve them;</li>
        <li>find and fix technical problems and measure page speed;</li>
        <li>detect, prevent and respond to fraud, abuse, spam and security issues;</li>
        <li>show advertising that pays for the free service, as described below;</li>
        <li>reply to messages you send us; and</li>
        <li>meet our legal obligations.</li>
      </ul>
      <p>
        Where the EU or UK General Data Protection Regulation applies, we rely on our legitimate interests
        in running a secure and useful website, and on your consent where the law requires it (for example,
        for personalized advertising cookies).
      </p>

      <Section id="cookies" />
      <p>
        Cookies are small text files that a website stores in your browser. Web beacons (also called pixels)
        are tiny images or scripts that record when a page or ad has been viewed. {SITE_NAME} does not set
        its own cookies to track you. However, third parties, mainly our advertising partners, may place
        and read cookies on your browser, or use web beacons and similar technologies, when you visit our
        pages.
      </p>
      <p>
        You can block or delete cookies in your browser settings. Most browsers also let you block
        third-party cookies only. If you do, the tools on this site will keep working, but the ads you see
        may be less relevant to you.
      </p>

      <Section id="advertising" />
      <p>
        We use Google AdSense, an advertising service provided by Google LLC, to show ads on this website.
        We may also work with other third-party ad networks in the future; if we do, this policy will be
        updated to name them.
      </p>
      <ul>
        <li>
          Third-party vendors, including Google, use cookies to serve ads based on your prior visits to this
          website or to other websites.
        </li>
        <li>
          Google&apos;s use of advertising cookies, including the <strong>DoubleClick DART cookie</strong>,
          enables Google and its partners to serve ads to you based on your visits to this site and/or other
          sites on the internet.
        </li>
        <li>
          Third-party ad servers and ad networks use technologies such as cookies, JavaScript and web beacons
          in the ads and links that appear on {SITE_NAME}. These are sent directly to your browser, and the
          ad networks automatically receive your IP address when this happens. They use these technologies to
          measure how well their ads work and to personalize the ads you see.
        </li>
        <li>
          We have no access to or control over the cookies used by third-party advertisers. Their use of
          your information is governed by their own privacy policies, not by this one. We encourage you to
          read them for more detail on their practices and on how to opt out.
        </li>
      </ul>
      <p>
        To learn more, read{" "}
        <ExternalLink href="https://policies.google.com/technologies/partner-sites">
          how Google uses information from sites or apps that use its services
        </ExternalLink>
        ,{" "}
        <ExternalLink href="https://policies.google.com/technologies/ads">how Google uses cookies in advertising</ExternalLink>{" "}
        and the <ExternalLink href="https://policies.google.com/privacy">Google Privacy Policy</ExternalLink>.
      </p>

      <Section id="opt-out" />
      <p>You can choose not to receive personalized (interest-based) ads:</p>
      <ul>
        <li>
          <strong>Google:</strong> visit{" "}
          <ExternalLink href="https://www.google.com/settings/ads">Google Ads Settings</ExternalLink> (My Ad
          Center) to turn off personalized advertising from Google, including ads served with the
          DoubleClick cookie.
        </li>
        <li>
          <strong>Other participating ad networks:</strong> opt out of personalized advertising from many
          third-party vendors at <ExternalLink href="https://www.aboutads.info/choices/">aboutads.info</ExternalLink>{" "}
          (United States) or{" "}
          <ExternalLink href="https://www.youronlinechoices.eu/">youronlinechoices.eu</ExternalLink> (Europe).
        </li>
        <li>
          <strong>Your browser:</strong> block third-party cookies or delete existing cookies in your browser
          settings. On mobile devices, you can also limit ad tracking in your device&apos;s privacy settings.
        </li>
      </ul>
      <p>
        Opting out does not remove ads from the website. You will still see ads, but they will not be based
        on your interests or browsing history.
      </p>

      <Section id="consent" />
      <p>
        If you visit from the European Economic Area, the United Kingdom or Switzerland, we ask for your
        consent through a consent message before advertising cookies are used to personalize ads. You can
        accept, refuse or adjust your choices, and you can change them at any time from the privacy link in
        that message. If you do not consent, Google may still show non-personalized ads, which use cookies
        only for purposes such as frequency capping, aggregated reporting and fighting fraud.
      </p>

      <Section id="third-parties" />
      <p>We use a small number of trusted providers to run the website:</p>
      <ul>
        <li>
          <strong>Vercel Inc.</strong> hosts the website, keeps server logs and provides the analytics and
          speed measurement described above.
        </li>
        <li>
          <strong>jsDelivr</strong>, a public content delivery network, serves the open-source Twemoji images
          used for flag emoji. When your browser loads one of these images, jsDelivr receives your IP address
          and browser details, as with any web request.
        </li>
        <li>
          <strong>Google LLC</strong> provides advertising through Google AdSense, as described above.
        </li>
      </ul>
      <p>
        These providers may process data on servers outside your country, including in the United States.
        Where required, they rely on lawful transfer safeguards such as the European Commission&apos;s
        Standard Contractual Clauses.
      </p>

      <Section id="retention" />
      <p>
        Server logs are kept only for a limited period by our hosting provider and are then deleted
        automatically. Analytics data is kept in aggregated form that does not identify you. Emails you send
        us are kept only as long as needed to deal with your request and any follow-up, then deleted.
        Information in your browser&apos;s local storage stays on your device until you clear it.
      </p>

      <Section id="security" />
      <p>
        The entire site is served over encrypted HTTPS. We keep the amount of personal information we handle
        as small as possible, limit who can access it, and choose providers with strong security practices.
        No method of transmitting or storing data over the internet is completely secure, so we cannot
        guarantee absolute security. We will act promptly if we become aware of a problem.
      </p>

      <Section id="your-rights" />
      <p>Depending on where you live, you may have the right to:</p>
      <ul>
        <li>ask what personal information we hold about you and receive a copy of it;</li>
        <li>ask us to correct or delete your personal information;</li>
        <li>object to or restrict how we process it;</li>
        <li>receive your information in a portable format;</li>
        <li>withdraw consent at any time, where we rely on consent; and</li>
        <li>complain to your local data protection authority.</li>
      </ul>
      <p>
        <strong>GDPR (EEA and UK):</strong> the rights above apply to you. We will respond to your request
        within one month.
      </p>
      <p>
        <strong>California (CCPA/CPRA) and other US states:</strong> you have the right to know what personal
        information is collected, to request its deletion, and to opt out of the &ldquo;sale&rdquo; or
        &ldquo;sharing&rdquo; of personal information for targeted advertising. We do not sell personal
        information for money. Advertising cookies set by our ad partners may count as &ldquo;sharing&rdquo;
        under California law; you can opt out using the options in{" "}
        <a href="#opt-out">Opting out of personalized ads</a>. We will not treat you differently for exercising any of these rights.
      </p>
      <p>
        To make a request, email {email}. Because we hold very little personal information, we may only be
        able to act on information you can help us find, such as the email address you wrote to us from.
      </p>

      <Section id="children" />
      <p>
        {SITE_NAME} is a general-audience website and is not directed at children under 13 (or under 16 in
        the EEA and UK). We do not knowingly collect personal information from children. If you are a parent
        or guardian and believe your child has sent us personal information, please contact us at {email} and
        we will delete it promptly.
      </p>

      <Section id="other-sites" />
      <p>
        Our pages may link to other websites, and ads on our pages may lead to advertisers&apos; websites. We
        are not responsible for the content or privacy practices of those sites. Please read their privacy
        policies before giving them any personal information.
      </p>

      <Section id="changes" />
      <p>
        We may update this Privacy Policy from time to time, for example when we add a new service or when
        the law changes. When we do, we will change the &ldquo;Last updated&rdquo; date at the top of this
        page. If a change is significant, we will make it clearly visible on the site. Continuing to use the
        site after an update means you accept the revised policy.
      </p>

      <Section id="contact" />
      <p>
        If you have questions about this Privacy Policy or want to exercise your privacy rights, email us at{" "}
        {email} or use our <Link href="/contact">Contact Us</Link> page. You can also read our{" "}
        <Link href="/terms">Terms &amp; Conditions</Link>.
      </p>
    </LegalPage>
  );
}
