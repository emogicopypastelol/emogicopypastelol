import { item, pair } from "./helpers";
import type { SeoPage } from "./types";

export const socialPages: SeoPage[] = [
  {
    slug: "aesthetic-instagram-bio",
    hub: "symbols",
    layoutType: "builder",
    title: "Aesthetic Symbols for Instagram Bio — Copy & Paste",
    navLabel: "Aesthetic Instagram Bio",
    description:
      "Copy aesthetic symbols for your Instagram bio: sparkles, stars, bows, moons and minimal dividers. Tap to copy or build your full bio line in the composer.",
    intro:
      "Tap any sparkle, moon or bow to copy it, or switch to Add mode and build a full aesthetic bio line in the composer.",
    glyph: "✧˚₊",
    groups: [
      {
        label: "Sparkles",
        items: [
          item("✨", "Sparkles"),
          item("✧", "White four pointed star"),
          item("✦", "Black four pointed star"),
          item("⋆", "Star operator"),
          item("˚", "Ring above"),
          item("₊", "Subscript plus"),
          item("⁺", "Superscript plus"),
          item("˖", "Modifier plus"),
          item("⊹", "Sparkle cross"),
          item("✩", "Outlined star"),
          item("✶", "Six pointed star"),
          item("❋", "Propeller asterisk"),
        ],
      },
      {
        label: "Stars & Moons",
        items: [
          item("☆", "White star"),
          item("★", "Black star"),
          item("⭑", "Small black star"),
          item("⭒", "Small white star"),
          item("✰", "Shadowed star"),
          item("☾", "Last quarter moon"),
          item("☽", "First quarter moon"),
          item("⏾", "Sleep moon"),
          item("🌙", "Crescent moon"),
          item("🌟", "Glowing star"),
          item("☁︎", "Cloud"),
          item("🪐", "Ringed planet"),
        ],
      },
      {
        label: "Bows",
        items: [
          item("🎀", "Ribbon bow"),
          pair("୨ ", " ୧", "Bow brackets"),
          pair("꒰ ", " ꒱", "Cloud brackets"),
          pair("˗ˏˋ ", " ˎˊ˗", "Soft dashes"),
          item("♡", "White heart"),
          item("ᰔ", "Tiny heart"),
          item("ꕤ", "Flower charm"),
          item("𐙚", "Bow charm"),
        ],
      },
      {
        label: "Dividers",
        items: [
          item("⋆｡˚ ☁︎ ˚｡⋆", "Cloud divider"),
          item("˚ ༘ ♡ ⋆｡˚", "Heart sparkle divider"),
          item("✧･ﾟ: *✧･ﾟ:*", "Sparkle trail"),
          item("─── ⋆⋅☆⋅⋆ ───", "Star line"),
          item("⊹ ࣪ ˖", "Mini sparkle"),
          item("·˚ ༘ ₊·", "Floating dots"),
        ],
      },
    ],
    howTo: {
      steps: [
        "Tap a symbol to copy it instantly, or switch to Add mode and tap several to build a bio line in the composer.",
        "Type your words between the symbols, e.g. ⋆｡˚ ☾ dreamer ☽ ˚｡⋆, then tap Copy All.",
        "In Instagram, open Edit profile → Bio, paste and save. Instagram bios have a 150-character limit.",
      ],
      tip: "Thin symbols like ⋆ ˚ ₊ read as aesthetic because they are small and airy. Pair them with one colored emoji such as 🎀 or ✨ rather than many.",
    },
    unicode: [
      { char: "✨", name: "Sparkles", use: "Glow accent at the start or end of a bio line" },
      { char: "⋆", name: "Star Operator", use: "Tiny star for minimal dividers" },
      { char: "☾", name: "Last Quarter Moon", use: "Dreamy, night-themed bios" },
      { char: "🎀", name: "Ribbon", use: "Soft, girly accent next to a name" },
      { char: "✧", name: "White Four Pointed Star", use: "Outlined sparkle for subtle decoration" },
    ],
    related: [
      "cute-instagram-bio-girls",
      "attitude-bio-boys",
      "divider-lines",
      "invisible-character-instagram",
      "wing-symbols",
    ],
  },
  {
    slug: "attitude-bio-boys",
    hub: "symbols",
    layoutType: "builder",
    title: "Attitude Bio Symbols for Boys (Instagram & FB)",
    navLabel: "Attitude Bio Symbols",
    description:
      "Copy attitude bio symbols for boys: crowns, fire, lightning, swords and bold brackets for Instagram and Facebook. One-tap copy plus a quick bio composer.",
    intro:
      "Copy a crown, flame or bold bracket in one tap, or build a full attitude line for your Instagram or Facebook bio.",
    glyph: "♚ϟ",
    groups: [
      {
        label: "Crowns",
        items: [
          item("👑", "Crown"),
          item("♚", "Black chess king"),
          item("♔", "White chess king"),
          item("♛", "Black chess queen"),
          item("♕", "White chess queen"),
          item("🤴", "Prince"),
        ],
      },
      {
        label: "Fire & Power",
        items: [
          item("🔥", "Fire"),
          item("⚡", "High voltage"),
          item("ϟ", "Lightning bolt"),
          item("💥", "Collision"),
          item("☠", "Skull and crossbones"),
          item("💀", "Skull"),
          item("😈", "Smiling devil"),
          item("✪", "Circled star"),
          item("☯", "Yin yang"),
          item("🦁", "Lion"),
        ],
      },
      {
        label: "Weapons",
        items: [
          item("⚔", "Crossed swords"),
          item("🗡", "Dagger"),
          item("†", "Dagger cross"),
          item("✠", "Maltese cross"),
          item("✘", "Heavy ballot X"),
          item("▬▬ι═══════ﺤ", "Sword art"),
        ],
      },
      {
        label: "Brackets",
        items: [
          pair("【", "】", "Black lenticular brackets"),
          pair("『", "』", "White corner brackets"),
          pair("「", "」", "Corner brackets"),
          pair("꧁", "꧂", "Javanese ornaments"),
          pair("《", "》", "Double angle brackets"),
          pair("⫷", "⫸", "Triple angle brackets"),
          pair("⟦", "⟧", "White square brackets"),
          pair("× ", " ×", "Cross marks"),
        ],
      },
      {
        label: "Lines",
        items: [
          item("━━━━━━━", "Heavy line"),
          item("▬▬▬▬▬", "Bar line"),
          item("▄▀▄▀▄▀", "Zigzag blocks"),
          item("⚡ ━━━ ⚡", "Lightning line"),
        ],
      },
    ],
    howTo: {
      steps: [
        "Tap a crown, flame or bracket to copy it, or switch to Add mode to build a full attitude line.",
        "Type a short line like 👑 Born to Rule 👑 or wrap your name in 【 】, then tap Copy All.",
        "On Instagram or Facebook, open Edit profile → Bio, paste and save.",
      ],
      tip: "Bold symbols work best in moderation: one bracket pair around your name plus a single icon reads cleaner than a row of ten emojis.",
    },
    unicode: [
      { char: "👑", name: "Crown", use: "Royal, boss-style bios and names" },
      { char: "♚", name: "Black Chess King", use: "Text crown that follows your font color" },
      { char: "⚡", name: "High Voltage Sign", use: "Energy and speed accent" },
      { char: "⚔", name: "Crossed Swords", use: "Fighter or warrior attitude" },
      { char: "【", name: "Left Black Lenticular Bracket", use: "Bold frame around a name or tag" },
    ],
    related: [
      "crown-king-vip",
      "gaming-clan-name",
      "gun-weapon-symbols",
      "aesthetic-instagram-bio",
      "wing-symbols",
    ],
  },
  {
    slug: "cute-instagram-bio-girls",
    hub: "symbols",
    layoutType: "builder",
    title: "Cute & Aesthetic Bio Symbols for Girls — Copy Paste",
    navLabel: "Cute Bio Symbols for Girls",
    description:
      "Copy cute bio symbols for girls: hearts, flowers, butterflies, ribbons and soft borders. Tap to copy any symbol or build your Instagram bio in one place.",
    intro:
      "Copy soft hearts, flowers and butterflies with one tap, or wrap your name in cute borders using the composer.",
    glyph: "♡ʚɞ",
    groups: [
      {
        label: "Hearts",
        items: [
          item("♡", "White heart"),
          item("♥", "Black heart"),
          item("❥", "Heart bullet"),
          item("❣", "Heart exclamation"),
          item("ღ", "Heart letter"),
          item("💗", "Growing heart"),
          item("💕", "Two hearts"),
          item("🩷", "Pink heart"),
          item("🤍", "White heart emoji"),
          item("💌", "Love letter"),
        ],
      },
      {
        label: "Flowers",
        items: [
          item("❀", "Florette"),
          item("✿", "Black florette"),
          item("❁", "Eight petal florette"),
          item("✾", "Six petal florette"),
          item("⚘", "Flower stem"),
          item("🌸", "Cherry blossom"),
          item("🌷", "Tulip"),
          item("🌼", "Blossom"),
          item("💐", "Bouquet"),
        ],
      },
      {
        label: "Butterflies",
        items: [
          item("🦋", "Butterfly"),
          pair("ʚ", "ɞ", "Butterfly wings"),
          pair("Ƹ", "Ʒ", "Ezh wings"),
          item("ʚ♡ɞ", "Heart butterfly"),
          item("ε(´｡•᎑•`)っ", "Butterfly hug"),
        ],
      },
      {
        label: "Borders",
        items: [
          pair("୨ ", " ୧", "Bow brackets"),
          pair("꒰ ", " ꒱", "Cloud brackets"),
          pair("˗ˏˋ ", " ˎˊ˗", "Soft dashes"),
          item("🎀", "Ribbon bow"),
          item("︶꒷꒦︶꒷꒦", "Lace border"),
          item("⋆˚✿˖°", "Flower sparkle"),
          item("♡⋆｡˚", "Heart trail"),
          item("꒰ᐢ. .ᐢ꒱", "Bunny face"),
        ],
      },
    ],
    howTo: {
      steps: [
        "Tap any heart, flower or butterfly to copy it, or switch to Add mode to build your bio line.",
        "Try a soft pattern like ୨ ♡ your name ♡ ୧ or ʚ name ɞ, then tap Copy All.",
        "Paste it into Instagram (Edit profile → Bio), TikTok or Snapchat and save.",
      ],
      tip: "Text hearts such as ♡ and ❥ match the font of your bio, while emoji hearts like 💗 add color. Mixing one of each looks balanced.",
    },
    unicode: [
      { char: "♡", name: "White Heart Suit", use: "Outlined heart that suits any font" },
      { char: "❀", name: "Black Florette", use: "Text flower for soft borders" },
      { char: "🦋", name: "Butterfly", use: "Colorful, dreamy bio accent" },
      { char: "ʚ", name: "Latin Small Letter Closed Open E", use: "Left butterfly wing around a name" },
      { char: "❥", name: "Rotated Heavy Black Heart Bullet", use: "Heart bullet for bio lists" },
    ],
    related: [
      "aesthetic-instagram-bio",
      "divider-lines",
      "bear-cat",
      "invisible-character-instagram",
      "wing-symbols",
    ],
  },
  {
    slug: "divider-lines",
    hub: "symbols",
    layoutType: "wide-cards",
    title: "Aesthetic Divider Lines & Text Borders Copy Paste",
    navLabel: "Divider Lines",
    description:
      "Copy aesthetic divider lines and text borders for Instagram bios, notes and Discord. Star, heart, flower and simple line dividers that stay in one piece.",
    intro:
      "Tap any divider to copy the whole line, spaces included, and paste it between sections of a bio, note or Discord post.",
    glyph: "─⋆☆⋆─",
    groups: [
      {
        label: "Star dividers",
        items: [
          item("─── ⋆⋅☆⋅⋆ ───", "Star line"),
          item("⋆｡°✩ ⋆｡°✩ ⋆｡°✩", "Star trail"),
          item("✦•┈┈┈┈┈┈•✦", "Diamond dash"),
          item("˚ ༘ ⋆｡˚ ✧ ˚ ༘ ⋆｡˚", "Floating stars"),
          item("◈ ━━━━ ◆ ━━━━ ◈", "Gem line"),
        ],
      },
      {
        label: "Heart & flower dividers",
        items: [
          item("──── ୨୧ ────", "Bow line"),
          item("♡ ─────── ♡", "Heart line"),
          item("❀ ──── ❀ ──── ❀", "Flower line"),
          item("˗ˏˋ ♡ ˎˊ˗", "Soft heart"),
          item("•°•❀•°•", "Flower dots"),
          item("︶꒷꒦︶꒷꒦︶", "Lace border"),
        ],
      },
      {
        label: "Simple lines",
        items: [
          item("━━━━━━━━━━━━", "Heavy line"),
          item("────────────", "Light line"),
          item("════════════", "Double line"),
          item("┈┈┈┈┈┈┈┈┈┈┈┈", "Dotted line"),
          item("▬▬▬▬▬▬▬▬▬", "Bar line"),
          item("· · · · · · · · ·", "Dot line"),
        ],
      },
      {
        label: "Discord boxes",
        items: [
          item("╔═══════════╗", "Box top"),
          item("╚═══════════╝", "Box bottom"),
          item("┏━━━━━━━━━━━┓", "Heavy box top"),
          item("┗━━━━━━━━━━━┛", "Heavy box bottom"),
          item("╭───────────╮", "Rounded box top"),
          item("╰───────────╯", "Rounded box bottom"),
        ],
      },
    ],
    howTo: {
      steps: [
        "Tap a divider to copy the full line exactly as shown, spaces included.",
        "Paste it on its own line between sections of your Instagram bio, Notion page or notes app.",
        "On Discord, put a box top above a heading and the matching box bottom below it to frame a channel title.",
      ],
      tip: "Line widths depend on each app's font, so a divider that fills a phone screen may look shorter on desktop. Use a short line for bios and a longer one for Discord.",
    },
    unicode: [
      { char: "─", name: "Box Drawings Light Horizontal", use: "Thin, clean line segment" },
      { char: "━", name: "Box Drawings Heavy Horizontal", use: "Bold line for headings" },
      { char: "═", name: "Box Drawings Double Horizontal", use: "Double line for Discord boxes" },
      { char: "⋆", name: "Star Operator", use: "Small star in the middle of a divider" },
      { char: "┈", name: "Box Drawings Light Quadruple Dash Horizontal", use: "Dotted line effect" },
    ],
    related: [
      "aesthetic-instagram-bio",
      "cute-instagram-bio-girls",
      "invisible-character-instagram",
      "wing-symbols",
      "blue-tick-checkmark",
    ],
  },
  {
    slug: "blue-tick-checkmark",
    hub: "symbols",
    layoutType: "utility-grid",
    title: "Checkmark & Blue Tick Symbols Copy Paste",
    navLabel: "Checkmark & Blue Tick",
    description:
      "Copy every checkmark and blue tick symbol: ✓ ✔ ☑ ✅ and more, each with its Unicode code. Paste ticks into bios, to-do lists, docs and spreadsheets.",
    intro:
      "Copy any tick, checkbox or cross in one tap. Each card shows its Unicode code so you can type it in Word or code too.",
    glyph: "✓",
    groups: [
      {
        label: "Check marks",
        items: [
          item("✓", "Check mark", ["Word: 2713 Alt+X"]),
          item("✔", "Heavy check mark", ["Word: 2714 Alt+X"]),
          item("✔️", "Check mark emoji"),
          item("✅", "Green check box"),
          item("🗸", "Light check mark"),
          item("√", "Square root tick"),
        ],
      },
      {
        label: "Checkboxes",
        items: [
          item("☑", "Ballot box with check", ["Word: 2611 Alt+X"]),
          item("☑️", "Blue tick box emoji"),
          item("🗹", "Box with bold check"),
          item("☐", "Empty ballot box"),
          item("☒", "Ballot box with X"),
        ],
      },
      {
        label: "Crosses",
        items: [
          item("✗", "Ballot X"),
          item("✘", "Heavy ballot X"),
          item("❌", "Cross mark"),
          item("❎", "Cross mark button"),
          item("✕", "Multiplication X"),
        ],
      },
    ],
    howTo: {
      steps: [
        "Tap a tick to copy it. The badge shows its Unicode code point.",
        "Paste it into your bio, chat, Google Docs or Excel. Text ticks (✓ ✔) take the font color; emoji ticks (✅ ☑️) stay colored.",
        "In Microsoft Word, type the code (for example 2713) and press Alt+X to turn it into ✓ without copying.",
      ],
      tip: "No Unicode character reproduces the official verified badge on Instagram or X. ☑️ and ✔️ are the closest look-alikes, and their colors vary by phone.",
    },
    unicode: [
      { char: "✓", name: "Check Mark", use: "Plain tick for lists and docs", entity: "&check;" },
      { char: "✔", name: "Heavy Check Mark", use: "Bold tick, also shown as an emoji" },
      { char: "☑", name: "Ballot Box with Check", use: "Ticked checkbox for to-do lists" },
      { char: "✅", name: "White Heavy Check Mark", use: "Green done/approved emoji" },
      { char: "✗", name: "Ballot X", use: "Cross for wrong or not done" },
    ],
    related: [
      "crown-king-vip",
      "rupee-currency-symbols",
      "divider-lines",
      "attitude-bio-boys",
      "aesthetic-instagram-bio",
    ],
  },
];
