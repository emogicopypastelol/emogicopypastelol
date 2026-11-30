import type { InvisibleOption, SeoPage } from "./types";

// Escapes, not literals: these characters are invisible in an editor.
export const HANGUL_FILLER = "ㅤ";
export const BRAILLE_BLANK = "⠀";
export const ZERO_WIDTH_SPACE = "​";

const hangulFiller = (note: string, recommended = false): InvisibleOption => ({
  char: HANGUL_FILLER,
  name: "Hangul Filler",
  note,
  recommended,
});

const brailleBlank = (note: string, recommended = false): InvisibleOption => ({
  char: BRAILLE_BLANK,
  name: "Braille Blank",
  note,
  recommended,
});

export const invisiblePages: SeoPage[] = [
  {
    slug: "invisible-space-free-fire",
    hub: "invisible-text",
    layoutType: "invisible",
    title: "Invisible Space for Free Fire Name — Copy & Paste",
    navLabel: "Free Fire Invisible Name",
    description:
      "Copy the invisible space for your Free Fire name in one tap. Hangul Filler (U+3164) and Braille Blank (U+2800) blanks that the nickname box accepts.",
    intro:
      "Tap a button to copy a blank character, then paste it into your Free Fire nickname to add empty gaps or make a fully invisible name.",
    glyph: "[ㅤ]",
    invisible: {
      options: [
        hangulFiller("The blank Free Fire accepts most often. Renders as a real gap.", true),
        brailleBlank("Backup if Hangul Filler is rejected in your region."),
      ],
      sizes: [
        { label: "Small", count: 1 },
        { label: "Medium", count: 3 },
        { label: "Large", count: 6 },
      ],
    },
    howTo: {
      steps: [
        "Copy the Hangul Filler (U+3164) above and paste it into the test box to confirm it copied.",
        "In Free Fire, open your Profile and tap the edit icon next to your nickname. Renaming needs a Name Change Card or diamonds.",
        "Paste the blank between words (PROㅤKILLER) or repeat it for an empty-looking name, then confirm.",
      ],
      tip: "If the game says the name is invalid, switch to the Braille Blank or keep one visible letter: some servers reject names made only of blanks.",
    },
    unicode: [
      { char: HANGUL_FILLER, name: "Hangul Filler", use: "Main invisible space for Free Fire names" },
      { char: BRAILLE_BLANK, name: "Braille Pattern Blank", use: "Backup blank that isn't trimmed like a space" },
      { char: " ", name: "Space", use: "Normal space; removed from the start and end of names", entity: "&#x20;" },
      { char: ZERO_WIDTH_SPACE, name: "Zero Width Space", use: "No width; usually stripped by name filters" },
    ],
    related: [
      "invisible-space-bgmi",
      "gaming-clan-name",
      "wing-symbols",
      "crown-king-vip",
      "gun-weapon-symbols",
    ],
  },
  {
    slug: "invisible-space-bgmi",
    hub: "invisible-text",
    layoutType: "invisible",
    title: "Invisible Space for BGMI Name — Blank Symbol Copy",
    navLabel: "BGMI Invisible Name",
    description:
      "Copy a blank symbol for your BGMI name. Compare Hangul Filler (U+3164) with Zero Width Space (U+200B) and see which invisible character BGMI keeps.",
    intro:
      "Compare the two blanks players try most, copy the one BGMI keeps, and test it below before you spend a Rename Card.",
    glyph: "[ㅤ]",
    invisible: {
      options: [
        hangulFiller("Keeps a visible gap. The blank most BGMI players use.", true),
        {
          char: ZERO_WIDTH_SPACE,
          name: "Zero Width Space",
          note: "Has no width at all, so BGMI often strips it or calls the name invalid.",
        },
      ],
      sizes: [
        { label: "Small", count: 1 },
        { label: "Medium", count: 3 },
        { label: "Large", count: 6 },
      ],
    },
    howTo: {
      steps: [
        "Copy the Hangul Filler (U+3164). Unlike U+200B, it takes up real space, so the game can't silently remove it.",
        "In BGMI, open your Inventory, find the Rename Card and tap Use.",
        "Paste the blank into the name field, add your letters or clan tag, and confirm.",
      ],
      tip: "Paste into the test box first: if the counter shows characters but you see nothing, the blank copied correctly and is ready for the game.",
    },
    unicode: [
      { char: HANGUL_FILLER, name: "Hangul Filler", use: "Visible-width blank that BGMI names keep" },
      { char: ZERO_WIDTH_SPACE, name: "Zero Width Space", use: "Zero-width break, often removed by BGMI" },
      { char: BRAILLE_BLANK, name: "Braille Pattern Blank", use: "Alternative wide blank for names and chats" },
    ],
    related: [
      "invisible-space-free-fire",
      "gaming-clan-name",
      "gun-weapon-symbols",
      "wing-symbols",
      "crown-king-vip",
    ],
  },
  {
    slug: "whatsapp-blank-message",
    hub: "invisible-text",
    layoutType: "invisible",
    title: "WhatsApp Blank Message Copy Paste (Empty Text)",
    navLabel: "WhatsApp Blank Message",
    description:
      "Send an empty WhatsApp message in two steps. Copy a small, medium or large blank text made of invisible Braille Blank characters and paste it in a chat.",
    intro:
      "Pick a size, copy the blank text and send it: WhatsApp delivers an empty bubble instead of refusing a message made only of spaces.",
    glyph: "[ ⠀ ]",
    invisible: {
      options: [
        brailleBlank("WhatsApp keeps it, while normal spaces are trimmed away.", true),
        hangulFiller("Alternative blank. Sends the same empty-looking bubble."),
      ],
      sizes: [
        { label: "Small", count: 1 },
        { label: "Medium", count: 5 },
        { label: "Large", count: 20 },
      ],
      joiner: "\n",
    },
    howTo: {
      steps: [
        "Choose Small for a tiny bubble or Large for a tall, multi-line empty message, then tap Copy.",
        "Open a WhatsApp chat, long-press the message box and choose Paste.",
        "Tap Send. The recipient sees a blank bubble on Android, iPhone, WhatsApp Web and Desktop.",
      ],
      tip: "WhatsApp strips plain spaces and empty lines, which is why the send button won't work for them. Braille Blank counts as a real character, so the message goes through.",
    },
    unicode: [
      { char: BRAILLE_BLANK, name: "Braille Pattern Blank", use: "Invisible character WhatsApp doesn't trim" },
      { char: HANGUL_FILLER, name: "Hangul Filler", use: "Second blank that also sends as empty" },
      { char: " ", name: "Space", use: "Trimmed by WhatsApp, so it can't be sent alone", entity: "&#x20;" },
      { char: "\n", name: "Line Feed", use: "Line break between blanks in Medium and Large", entity: "&#xA;" },
    ],
    related: [
      "invisible-character-instagram",
      "invisible-space-free-fire",
      "invisible-space-bgmi",
      "shrug",
      "divider-lines",
    ],
  },
  {
    slug: "invisible-character-instagram",
    hub: "invisible-text",
    layoutType: "invisible",
    title: "Invisible Character for Instagram Bio & Username",
    navLabel: "Instagram Invisible Character",
    description:
      "Copy the invisible character for Instagram bios and names. Add clean line breaks, center your text and keep the empty spacing Instagram usually removes.",
    intro:
      "Copy an empty character to keep blank lines and spacing in your Instagram bio, Name field and captions.",
    glyph: "[ ⠀ ]",
    invisible: {
      options: [
        brailleBlank("Keeps empty lines in bios and captions from collapsing.", true),
        hangulFiller("Wider blank for spacing words in your display name."),
      ],
      sizes: [
        { label: "Small", count: 1 },
        { label: "Medium", count: 3 },
        { label: "Large", count: 8 },
      ],
    },
    howTo: {
      steps: [
        "Copy the Braille Blank above. One character on its own line becomes an empty line.",
        "In Instagram, go to Profile → Edit profile → Bio, start a new line, paste the blank, then press Enter again for the next line.",
        "For spacing in your Name, paste the Hangul Filler between words or at the start to push text toward the center, then tap Done.",
      ],
      tip: "Your @username only accepts letters, numbers, periods and underscores, so Instagram rejects invisible characters there. Use them in your Name, bio, captions and comments.",
    },
    unicode: [
      { char: BRAILLE_BLANK, name: "Braille Pattern Blank", use: "Blank line in bios and captions" },
      { char: HANGUL_FILLER, name: "Hangul Filler", use: "Wide gap for spacing your display name" },
      { char: ZERO_WIDTH_SPACE, name: "Zero Width Space", use: "Collapses to nothing; not useful for empty lines" },
    ],
    related: [
      "aesthetic-instagram-bio",
      "cute-instagram-bio-girls",
      "attitude-bio-boys",
      "divider-lines",
      "whatsapp-blank-message",
    ],
  },
];
