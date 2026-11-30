import { item } from "./helpers";
import type { SeoPage } from "./types";

export const utilityPages: SeoPage[] = [
  {
    slug: "religious-symbols",
    hub: "symbols",
    layoutType: "utility-grid",
    title: "Hindu & Religious Symbols Copy Paste (Om, Swastika, Khanda)",
    navLabel: "Religious Symbols",
    description:
      "Copy Hindu and religious symbols: Om ॐ, Swastika 卐, Trishul 🔱, Khanda ☬, Crescent ☪ and Cross ✝. Use them in bios and Diwali, Eid or Christmas wishes.",
    intro:
      "Copy Om, Trishul, Khanda, Crescent, Cross and more in one tap, grouped by faith for festival wishes and bios.",
    glyph: "ॐ",
    groups: [
      {
        label: "Hindu",
        items: [
          item("ॐ", "Om (Devanagari)"),
          item("🕉", "Om emoji"),
          item("卐", "Swastika"),
          item("🔱", "Trishul"),
          item("🪔", "Diya lamp"),
          item("🛕", "Hindu temple"),
          item("🙏", "Namaste"),
        ],
      },
      {
        label: "Sikh",
        items: [item("☬", "Khanda"), item("🪯", "Khanda emoji"), item("ੴ", "Ek Onkar")],
      },
      {
        label: "Islamic",
        items: [
          item("☪", "Star and crescent"),
          item("۞", "Rub el Hizb"),
          item("﷽", "Bismillah"),
          item("🕌", "Mosque"),
          item("🕋", "Kaaba"),
        ],
      },
      {
        label: "Christian",
        items: [
          item("✝", "Latin cross"),
          item("✞", "Shadowed cross"),
          item("☦", "Orthodox cross"),
          item("⛪", "Church"),
        ],
      },
      {
        label: "Other faiths",
        items: [
          item("☸", "Dharma wheel"),
          item("卍", "Buddhist manji"),
          item("✡", "Star of David"),
          item("☯", "Yin yang"),
          item("🪬", "Hamsa"),
        ],
      },
    ],
    howTo: {
      steps: [
        "Tap a symbol to copy it. Om, Trishul, Khanda, Crescent and Cross are grouped by faith.",
        "Paste it into WhatsApp festival wishes, an Instagram bio or status, e.g. ॐ नमः शिवाय 🔱 or Eid Mubarak ☪.",
        "In Microsoft Word, type the code from the badge (e.g. 0950) and press Alt+X to insert the symbol directly.",
      ],
      tip: "The Hindu swastika 卐 is a sacred sign of good fortune. Outside South Asia it can be mistaken for the Nazi emblem, so add context when posting for an international audience.",
    },
    unicode: [
      { char: "ॐ", name: "Devanagari Om", use: "Sacred sound of Hinduism" },
      { char: "卐", name: "CJK Unified Ideograph-5350", use: "Right-facing swastika for good fortune" },
      { char: "🔱", name: "Trident Emblem", use: "Lord Shiva's Trishul" },
      { char: "☬", name: "Adi Shakti", use: "Sikh Khanda emblem" },
      { char: "☪", name: "Star and Crescent", use: "Symbol associated with Islam" },
    ],
    related: [
      "rupee-currency-symbols",
      "blue-tick-checkmark",
      "aesthetic-instagram-bio",
      "whatsapp-blank-message",
      "divider-lines",
    ],
  },
  {
    slug: "rupee-currency-symbols",
    hub: "symbols",
    layoutType: "utility-grid",
    title: "Indian Rupee (₹) & Currency Symbols Copy Paste",
    navLabel: "Rupee & Currency Symbols",
    description:
      "Copy the Indian Rupee symbol ₹ and currency signs like $, €, £ and ¥, with Windows and Mac keyboard shortcuts such as Ctrl + Alt + 4 for typing ₹.",
    intro:
      "Copy ₹ and other currency signs in one tap, and learn the keyboard shortcut to type each one yourself.",
    glyph: "₹",
    groups: [
      {
        label: "Rupee",
        items: [
          item("₹", "Indian rupee", ["Win: Ctrl+Alt+4", "Win: AltGr+4"]),
          item("₨", "Rupee sign (Rs)"),
          item("৳", "Bengali rupee / Taka"),
        ],
      },
      {
        label: "Major currencies",
        items: [
          item("$", "Dollar", ["Shift+4"]),
          item("€", "Euro", ["Win: Alt+0128", "Mac: ⌥⇧2"]),
          item("£", "Pound", ["Win: Alt+0163", "Mac: ⌥3"]),
          item("¥", "Yen / Yuan", ["Win: Alt+0165", "Mac: ⌥Y"]),
          item("¢", "Cent", ["Win: Alt+0162", "Mac: ⌥4"]),
        ],
      },
      {
        label: "World currencies",
        items: [
          item("₩", "Korean won"),
          item("₽", "Russian ruble"),
          item("₺", "Turkish lira"),
          item("₱", "Philippine peso"),
          item("฿", "Thai baht"),
          item("₫", "Vietnamese dong"),
          item("₦", "Nigerian naira"),
          item("₪", "Israeli shekel"),
          item("₴", "Ukrainian hryvnia"),
          item("₿", "Bitcoin"),
          item("¤", "Generic currency"),
        ],
      },
    ],
    howTo: {
      steps: [
        "Tap ₹ or any currency sign to copy it. The badges show its Unicode code and keyboard shortcut.",
        "On Windows with the English (India) keyboard layout, press Ctrl + Alt + 4 (or AltGr + 4) to type ₹ directly.",
        "On a Mac, press Ctrl + Cmd + Space, search “rupee” in the Character Viewer and click ₹. On phones, long-press the currency key.",
      ],
      tip: "₹ (U+20B9) was added in Unicode 6.0 in 2010. The older ₨ (U+20A8) is the generic “Rs” rupee sign still used in Pakistan, Sri Lanka and Nepal.",
    },
    unicode: [
      { char: "₹", name: "Indian Rupee Sign", use: "Official symbol of the Indian rupee" },
      { char: "$", name: "Dollar Sign", use: "US and other dollar currencies", entity: "&dollar;" },
      { char: "€", name: "Euro Sign", use: "Currency of the eurozone", entity: "&euro;" },
      { char: "£", name: "Pound Sign", use: "British pound sterling", entity: "&pound;" },
      { char: "¥", name: "Yen Sign", use: "Japanese yen and Chinese yuan", entity: "&yen;" },
    ],
    related: [
      "religious-symbols",
      "blue-tick-checkmark",
      "crown-king-vip",
      "whatsapp-blank-message",
      "divider-lines",
    ],
  },
];
