import { item } from "./helpers";
import type { SeoPageData } from "./types";

export const utilityPages: SeoPageData[] = [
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
