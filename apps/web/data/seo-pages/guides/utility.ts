import type { PageGuide } from "../types";

export const utilityGuides: Record<string, PageGuide> = {
  "religious-symbols": {
    overview: [
      "Religious symbols in Unicode let people share faith in text, from festival wishes to profile bios. Om ॐ (U+0950) is a letter of the Devanagari script and represents the sacred sound in Hinduism; 🕉 is its emoji version. The Sikh Khanda appears as ☬ (named Adi Shakti in Unicode) and as the newer 🪯 emoji, and ੴ is Ek Onkar from the Gurmukhi script. Islamic symbols include the star and crescent ☪ and the calligraphic ﷽, a single character that spells the Bismillah.",
      "Symbols are grouped by faith (Hindu, Sikh, Islamic, Christian and other faiths) so you can find them quickly. Each card shows the code point, so you can also insert the symbol in Word without copying.",
    ],
    oneClick: [
      "Tap a symbol to copy it; it is grouped by faith and labelled with its name and code.",
      "Look for Copied ✓ on the card before switching apps.",
      "Paste it into a WhatsApp wish, an Instagram status or your bio.",
    ],
    manual: [
      "Paste the symbol into the Test paste box to see whether your device font supports it.",
      "Write your greeting around it in the box, for example ॐ नमः शिवाय 🔱 or Eid Mubarak ☪.",
      "Select the full greeting, copy it and paste it into your message.",
    ],
    tip: "The Hindu swastika 卐 is a sacred sign of good fortune. Outside South Asia it can be mistaken for the Nazi emblem, so add context when posting for an international audience.",
    uses: [
      { title: "Festival wishes", text: "Diwali, Eid, Gurpurab and Christmas greetings with the right symbol." },
      { title: "Profile bios", text: "Express your faith with ॐ, ☬, ☪ or ✝ in a bio." },
      { title: "Wedding invitations", text: "Add ॐ or ੴ to digital invites and save-the-date messages." },
      { title: "Documents and worksheets", text: "Insert symbols into school projects about world religions." },
      { title: "Prayer reminders", text: "Mark daily prayer or puja notes in your phone." },
    ],
    faqs: [
      { q: "Why does 🪯 show as a box?", a: "The Khanda emoji arrived in Emoji 15.0 in 2022, so older phones lack it. Use the text symbol ☬ instead." },
      { q: "How do I type Om in Microsoft Word?", a: "Type 0950 and press Alt+X on Windows, and Word converts it to ॐ." },
      { q: "Is ﷽ one character?", a: "Yes. U+FDFD is a single ligature character containing the full Bismillah phrase. It is very wide, so it can look large in some apps." },
      { q: "Do these symbols work on Android and iPhone?", a: "Most do. Older devices may lack the newest emoji like 🪯 or 🪬, but text symbols such as ॐ, ☪ and ✝ are widely supported." },
      { q: "Is it respectful to use these symbols?", a: "Yes, when used sincerely. Avoid using sacred symbols in jokes or decorative ways their communities may find offensive." },
    ],
  },

  "rupee-currency-symbols": {
    overview: [
      "The Indian Rupee sign ₹ (U+20B9) was adopted in July 2010, designed by D. Udaya Kumar, and added to Unicode 6.0 the same year. The design was chosen through a public competition and combines the Devanagari letter र (ra) with the Latin capital R and two horizontal lines. Before it, the generic ₨ (U+20A8) was used, and it remains in use for the rupees of Pakistan, Sri Lanka and Nepal. ৳ is the Bengali rupee mark, also used for the Bangladeshi taka.",
      "This page also covers $, €, £ and ¥ and other world currencies, including ₿ for Bitcoin. Each card shows the code point and, where one exists, a keyboard shortcut, so you can type the sign yourself next time. Knowing the code also helps on websites: in HTML, &#8377; displays ₹ even if your keyboard has no rupee key.",
    ],
    oneClick: [
      "Tap ₹ or any currency card; the sign is copied and the card confirms.",
      "Read the badges for the Unicode code and Windows or Mac shortcut.",
      "Paste the sign into your invoice, spreadsheet, post or message.",
    ],
    manual: [
      "Paste the symbol into the Test paste box to confirm it displays.",
      "Type an amount after it, for example ₹1,499, and copy the formatted price.",
      "On Windows with the English (India) layout, press Ctrl+Alt+4 or AltGr+4 to type ₹ directly; on a phone, long-press the currency key.",
    ],
    tip: "For a price in India, write ₹ before the number without a space, as in ₹500. Many style guides keep a space after Rs, as in Rs 500.",
    uses: [
      { title: "Invoices and quotes", text: "Show prices in Word, Google Docs or Excel." },
      { title: "Online selling", text: "Instagram shop posts and WhatsApp catalogue prices." },
      { title: "Budgets", text: "Track spending in Notes or a Google Sheet." },
      { title: "Websites", text: "Use &#8377; in HTML or paste ₹ into a CMS." },
      { title: "Travel planning", text: "Compare prices in €, £ and $ while planning a trip." },
      { title: "Splitting expenses", text: "Share who owes what in a group trip chat, such as Rahul ₹850." },
    ],
    faqs: [
      { q: "Why does ₹ show as a box on my computer?", a: "Fonts made before 2010 do not include it. Update your operating system, or switch to a modern font such as Arial, Calibri or Segoe UI, which all contain ₹." },
      { q: "How do I type ₹ on a Mac?", a: "Press Ctrl+Cmd+Space to open the Character Viewer, search for rupee and click ₹." },
      { q: "What is the difference between ₹ and ₨?", a: "₹ is the official Indian rupee sign. ₨ is the older generic rupee sign still used in other South Asian countries." },
      { q: "How do I type ₹ on Android or iPhone?", a: "Long-press the currency key on the symbols keyboard and pick ₹, or switch to an Indian English keyboard." },
      { q: "Is the currency symbol tool free?", a: "Yes. Copy any currency sign for free, without signing up." },
    ],
  },
};
