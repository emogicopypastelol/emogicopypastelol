import Link from "next/link";
import { kaomoji, symbols } from "@repo/data";
import { getAllEmoji } from "@/lib/data";
import { ExternalLink, LegalPage } from "@/components/LegalPage";
import { SITE_NAME, pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "About Us",
  description:
    "CopyPaste Unicode is a free, fast tool for copying emoji, symbols, kaomoji and invisible text. No sign-up, no install. Learn who we are and how the site works.",
  path: "/about",
});

const TOOLS = [
  { href: "/emoji", label: "Emoji", text: "every standard emoji, grouped by the official Unicode categories, with codes for each one." },
  { href: "/symbols", label: "Text symbols", text: "hearts, stars, arrows, math, currency, Greek letters and other special characters." },
  { href: "/kaomoji", label: "Kaomoji", text: "Japanese-style text faces such as ¯\\_(ツ)_/¯ and (╯°□°)╯︵ ┻━┻." },
  { href: "/invisible-text", label: "Invisible text", text: "blank characters for empty messages, game names and spacing tricks." },
  { href: "/gaming-names", label: "Gaming names", text: "stylish symbols for player names and clan tags." },
  { href: "/bio-symbols", label: "Bio symbols", text: "dividers, decorations and aesthetic symbols for social media profiles." },
];

export default function AboutPage() {
  const counts = {
    emoji: getAllEmoji().length.toLocaleString("en-US"),
    symbols: symbols.length.toLocaleString("en-US"),
    kaomoji: kaomoji.length.toLocaleString("en-US"),
  };

  return (
    <LegalPage
      path="/about"
      title="About Us"
      showUpdated={false}
      intro={
        <>
          {SITE_NAME} is a free online tool that lets you find a character and copy it in one tap. No
          accounts, no downloads, no clutter: just the character you need, ready to paste.
        </>
      }
    >
      <h2>Why we built this</h2>
      <p>
        Typing a special character is harder than it should be. The ✓ you want for a checklist, the → for a
        slide, the ♡ for a bio, or a blank name in a game is usually buried in a menu, hidden behind a
        keyboard shortcut, or missing from your phone&apos;s keyboard. Most people end up searching the web,
        copying from a random page, and hoping the character comes through correctly.
      </p>
      <p>
        We built {SITE_NAME} to make that a five-second job. Every character on the site is one tap away
        from your clipboard, and it works the same on phones, tablets and computers.
      </p>

      <h2>What you can do here</h2>
      <p>
        The library has <strong>{counts.emoji} emoji</strong>, <strong>{counts.symbols} text symbols</strong>{" "}
        and <strong>{counts.kaomoji} kaomoji</strong>, plus ready-made collections for specific uses:
      </p>
      <ul>
        {TOOLS.map((tool) => (
          <li key={tool.href}>
            <Link href={tool.href}>{tool.label}</Link>: {tool.text}
          </li>
        ))}
      </ul>

      <h2>What we care about</h2>
      <h3>Speed</h3>
      <p>
        Pages are pre-built and served from a global network, so they load quickly even on slow mobile
        connections. Search runs inside your browser, so results appear as you type without waiting on a
        server.
      </p>
      <h3>Simplicity</h3>
      <p>
        Tap a character and it is copied. There is nothing to sign up for, install or configure. Your
        recently copied characters and your skin tone choice are remembered on your own device so you can
        reuse them quickly.
      </p>
      <h3>Helpfulness</h3>
      <p>
        Each emoji has its own page with its official name, Unicode code points, HTML and CSS codes and the
        version it was added in. That is useful when a character does not display correctly, or when you
        need to use it in a website, document or piece of code.
      </p>

      <h2>Where the characters come from</h2>
      <p>
        We do not invent or own any of these characters. They are part of the{" "}
        <ExternalLink href="https://home.unicode.org/">Unicode Standard</ExternalLink>, the free, open
        standard that lets every modern device display the same text. We rely on free and open-source
        resources to describe them accurately:
      </p>
      <ul>
        <li>
          <strong>Unicode emoji data</strong>: emoji names, groups and versions come from the Unicode
          Consortium&apos;s published data files, via the open-source{" "}
          <ExternalLink href="https://github.com/muan/unicode-emoji-json">unicode-emoji-json</ExternalLink>{" "}
          package (MIT License).
        </li>
        <li>
          <strong>Twemoji</strong>: flag emoji and a few others that some systems cannot draw are shown with
          the open-source{" "}
          <ExternalLink href="https://github.com/jdecked/twemoji">Twemoji</ExternalLink> artwork, licensed
          under CC BY 4.0. Copyright Twitter, Inc. and other contributors.
        </li>
        <li>
          <strong>Symbols and kaomoji</strong>: our lists are hand-picked from the Unicode character charts
          and from text faces that have been shared freely across the internet for decades.
        </li>
      </ul>
      <p>
        How an emoji looks depends on your device. Apple, Google, Microsoft and Samsung each draw their own
        version, so the same character can look slightly different when you paste it somewhere else.
      </p>

      <h2>How the site is funded</h2>
      <p>
        {SITE_NAME} is free for everyone. To cover hosting and development we may show advertising,
        including ads served by Google AdSense. Ads are always kept separate from the characters you copy.
        Our <Link href="/privacy-policy">Privacy Policy</Link> explains how advertising cookies work and how
        you can turn off personalized ads.
      </p>

      <h2>Get in touch</h2>
      <p>
        Found a character that does not copy correctly, a missing symbol, or a mistake? We read every
        message. Visit our <Link href="/contact">Contact Us</Link> page and we will get back to you.
      </p>
    </LegalPage>
  );
}
