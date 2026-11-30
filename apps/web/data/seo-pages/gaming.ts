import { item, pair } from "./helpers";
import type { SeoPage } from "./types";

export const gamingPages: SeoPage[] = [
  {
    slug: "gaming-clan-name",
    hub: "symbols",
    layoutType: "builder",
    title: "Stylish Gaming Symbols for Free Fire & BGMI Names",
    navLabel: "Gaming Clan Name Symbols",
    description:
      "Copy stylish gaming symbols for Free Fire and BGMI names: clan tags, ꧁ ꧂ and 『 』 brackets, pro dividers and icons. Build your full name, then copy it.",
    intro:
      "Type your name, tap a bracket or clan tag to decorate it, and copy the finished gaming name in one go.",
    glyph: "꧁亗꧂",
    groups: [
      {
        label: "Brackets",
        items: [
          pair("꧁", "꧂", "Javanese ornaments"),
          pair("『", "』", "White corner brackets"),
          pair("「", "」", "Corner brackets"),
          pair("【", "】", "Black lenticular brackets"),
          pair("〖", "〗", "White lenticular brackets"),
          pair("★彡", "彡★", "Star streaks"),
          pair("︻", "︻", "Gun brackets"),
          pair("⫷", "⫸", "Triple angle brackets"),
        ],
      },
      {
        label: "Clan Tags",
        items: [
          item("亗", "Clan tag 亗"),
          item("乂", "Clan tag 乂"),
          item("么", "Clan tag 么"),
          item("々", "Repeat mark"),
          item("ツ", "Tsu"),
          item("メ", "Me"),
          item("〆", "Closing mark"),
          item("ᴾᴿᴼ", "Pro superscript"),
          item("ᴳᵒᵈ", "God superscript"),
          item("ᵛᶦᵖ", "VIP superscript"),
        ],
      },
      {
        label: "Dividers",
        items: [
          item("丨", "Vertical stroke"),
          item("|", "Pipe"),
          item("•", "Bullet"),
          item("×", "Times"),
          item("ϟ", "Lightning bolt"),
          item("▪", "Small square"),
          item("⁞", "Vertical dots"),
          item("ﾟ", "Halfwidth dot"),
        ],
      },
      {
        label: "Icons",
        items: [
          item("♛", "Queen crown"),
          item("☠", "Skull and crossbones"),
          item("⚡", "High voltage"),
          item("🔥", "Fire"),
          item("✪", "Circled star"),
          item("⦿", "Circled bullet"),
          item("✞", "Latin cross"),
          item("♆", "Trident"),
          item("⚔", "Crossed swords"),
          item("⌖", "Crosshair"),
        ],
      },
    ],
    howTo: {
      steps: [
        "Switch to Add mode, type your name in the composer, then tap a bracket like ꧁ ꧂ to wrap it.",
        "Add a clan tag such as 亗 or 么 in front, check the character counter, then tap Copy All.",
        "In Free Fire or BGMI, use your Name Change or Rename Card, paste the name and confirm.",
      ],
      tip: "Both games cap nickname length, and some decorative symbols count as two characters. Check the composer counter before spending a rename card.",
    },
    unicode: [
      { char: "꧁", name: "Javanese Left Rerenggan", use: "Left ornament around a gaming name" },
      { char: "꧂", name: "Javanese Right Rerenggan", use: "Matching right ornament" },
      { char: "『", name: "Left White Corner Bracket", use: "Clean frame for clan tags" },
      { char: "』", name: "Right White Corner Bracket", use: "Closes the clan tag frame" },
      { char: "亗", name: "CJK Unified Ideograph-4E97", use: "Popular pro-player clan tag" },
    ],
    related: [
      "invisible-space-free-fire",
      "invisible-space-bgmi",
      "wing-symbols",
      "crown-king-vip",
      "gun-weapon-symbols",
    ],
  },
  {
    slug: "crown-king-vip",
    hub: "symbols",
    layoutType: "builder",
    title: "Crown, King & VIP Symbols — One-Click Copy",
    navLabel: "Crown & King Symbols",
    description:
      "Copy crown, king and VIP symbols in one click: ♔ ♕ ♚ ♛ 👑 plus VIP brackets and badges. Perfect for gaming names, Instagram bios and royal nicknames.",
    intro:
      "Copy any crown in one tap, or wrap your name in VIP brackets and badges with the composer.",
    glyph: "♛",
    groups: [
      {
        label: "Crowns",
        items: [
          item("♔", "White chess king"),
          item("♕", "White chess queen"),
          item("♚", "Black chess king"),
          item("♛", "Black chess queen"),
          item("👑", "Crown"),
          item("🤴", "Prince"),
          item("👸", "Princess"),
        ],
      },
      {
        label: "VIP Badges",
        items: [
          item("ᴠɪᴘ", "Small caps VIP"),
          item("ᵛᶦᵖ", "Superscript VIP"),
          item("🅥🅘🅟", "Circled VIP"),
          item("🆅🅸🅿", "Squared VIP"),
          item("ⓋⒾⓅ", "Outlined circled VIP"),
          item("💎", "Gem"),
          item("🏆", "Trophy"),
        ],
      },
      {
        label: "Brackets",
        items: [
          pair("♛ ", " ♛", "Crown frame"),
          pair("👑 ", " 👑", "Emoji crown frame"),
          pair("【", "】", "Black lenticular brackets"),
          pair("『", "』", "White corner brackets"),
          pair("《", "》", "Double angle brackets"),
          pair("꧁", "꧂", "Javanese ornaments"),
        ],
      },
      {
        label: "Royal",
        items: [
          item("⚜", "Fleur-de-lis"),
          item("❦", "Floral heart"),
          item("✠", "Maltese cross"),
          item("♰", "West Syriac cross"),
          item("✯", "Pinwheel star"),
          item("❖", "Diamond"),
        ],
      },
    ],
    howTo: {
      steps: [
        "Tap a crown to copy it, or switch to Add mode and build a name like ♛ KING ♛.",
        "Wrap your name in 【 】 or 『 』 and add a badge such as ᴠɪᴘ, then tap Copy All.",
        "Paste it into a Free Fire or BGMI rename card, your Instagram bio or a Discord nickname.",
      ],
      tip: "Chess crowns (♔ ♚) are plain text, so they follow your font color and usually pass game name filters. 👑 is an emoji and may be blocked in some games.",
    },
    unicode: [
      { char: "♔", name: "White Chess King", use: "Outlined text crown" },
      { char: "♕", name: "White Chess Queen", use: "Outlined queen crown" },
      { char: "♚", name: "Black Chess King", use: "Solid king crown for names" },
      { char: "♛", name: "Black Chess Queen", use: "Solid crown, the most used" },
      { char: "👑", name: "Crown", use: "Colored emoji crown for bios" },
    ],
    related: [
      "gaming-clan-name",
      "attitude-bio-boys",
      "wing-symbols",
      "gun-weapon-symbols",
      "blue-tick-checkmark",
    ],
  },
  {
    slug: "gun-weapon-symbols",
    hub: "symbols",
    layoutType: "wide-cards",
    title: "Gun, Sword & Crosshair Symbols Copy Paste",
    navLabel: "Gun & Weapon Symbols",
    description:
      "Copy gun, sword and crosshair symbols like ▄︻デ══━一, ⚔ and ⌖ for gaming nicknames. Text-art rifles, pistols, swords and scopes that paste in one piece.",
    intro:
      "Copy text-art guns, swords and crosshairs in one tap. Each design is copied as a single piece, ready for your nickname.",
    glyph: "︻デ═一",
    groups: [
      {
        label: "Guns",
        items: [
          item("▄︻デ══━一", "Sniper rifle"),
          item("︻デ═一", "Short rifle"),
          item("︻╦╤─", "Assault rifle"),
          item("︻┳デ═—", "Machine gun"),
          item("━╤デ╦︻", "Reversed rifle"),
          item("︻╦══╤──", "Long rifle"),
          item("(⌐■_■)–︻╦╤─", "Cool shooter"),
          item("🔫", "Pistol emoji"),
        ],
      },
      {
        label: "Swords",
        items: [
          item("⚔", "Crossed swords"),
          item("🗡", "Dagger"),
          item("▬▬ι═══════ﺤ", "Long sword"),
          item("-═══════ι▬▬", "Long sword left"),
          item("†", "Dagger cross"),
          item("o()xxxx[{::::::::::::>", "Broadsword"),
        ],
      },
      {
        label: "Crosshairs",
        items: [
          item("⌖", "Position indicator"),
          item("⊕", "Circled plus"),
          item("◎", "Bullseye"),
          item("⊗", "Circled times"),
          item("✛", "Open center cross"),
          item("🎯", "Direct hit"),
        ],
      },
      {
        label: "Explosives",
        items: [
          item("💥", "Collision"),
          item("💣", "Bomb"),
          item("✹", "Explosion star"),
          item("☢", "Radioactive"),
          item("☣", "Biohazard"),
        ],
      },
    ],
    howTo: {
      steps: [
        "Tap a gun, sword or crosshair to copy it. Text-art guns are copied in one piece.",
        "Paste it into your Free Fire, BGMI, COD Mobile or Discord nickname, e.g. ▄︻デ══━一 SNIPER.",
        "If the game rejects it, try a shorter gun like ︻デ═一 or a single symbol such as ⌖. Long art can exceed the name limit.",
      ],
      tip: "Text-art guns are built from a katakana letter (デ) and box-drawing lines (═ ━), so they look best in apps with full Unicode font support.",
    },
    unicode: [
      { char: "︻", name: "Presentation Form for Vertical Left Black Lenticular Bracket", use: "Gun barrel and scope piece" },
      { char: "デ", name: "Katakana Letter De", use: "Trigger and grip of text guns" },
      { char: "═", name: "Box Drawings Double Horizontal", use: "Rifle body and sword blade" },
      { char: "⚔", name: "Crossed Swords", use: "Single-character battle icon" },
      { char: "⌖", name: "Position Indicator", use: "Crosshair or scope for snipers" },
    ],
    related: [
      "gaming-clan-name",
      "invisible-space-free-fire",
      "crown-king-vip",
      "attitude-bio-boys",
      "table-flip",
    ],
  },
  {
    slug: "wing-symbols",
    hub: "symbols",
    layoutType: "builder",
    title: "Angel Wings & Feather Symbols for Stylish Names",
    navLabel: "Wing Symbols",
    description:
      "Copy angel wings and feather symbols for stylish names: matching ༺ ༻, ʚ ɞ and ꧁ ꧂ pairs that wrap your name. Tap a wing pair to frame your nickname.",
    intro:
      "Type your name, then tap a matching wing pair to wrap it, or copy a single wing or feather in one tap.",
    glyph: "༺ ༻",
    groups: [
      {
        label: "Wing Pairs",
        items: [
          pair("༺", "༻", "Tibetan wings"),
          pair("ʚ", "ɞ", "Butterfly wings"),
          pair("꧁", "꧂", "Javanese wings"),
          pair("꧁༺", "༻꧂", "Double wings"),
          pair("⋆༺", "༻⋆", "Star wings"),
          pair("Ƹ", "Ʒ", "Ezh wings"),
          pair("-ˋˏ ", " ˎˊ-", "Feather strokes"),
          pair("꧁༒☬ ", " ☬༒꧂", "Royal wings"),
        ],
      },
      {
        label: "Single Wings",
        items: [
          item("🪽", "Wing"),
          item("🪶", "Feather"),
          item("🕊", "Dove"),
          item("👼", "Baby angel"),
          item("😇", "Halo face"),
          item("༒", "Tibetan centre mark"),
          item("☬", "Khanda"),
        ],
      },
      {
        label: "Centrepieces",
        items: [
          item("༺༒༻", "Winged centre"),
          item("༺❀༻", "Winged flower"),
          item("ʚ♡ɞ", "Winged heart"),
          item("꧁☆꧂", "Winged star"),
        ],
      },
    ],
    howTo: {
      steps: [
        "Switch to Add mode, type your name in the composer, then tap a wing pair like ༺ ༻ to wrap it.",
        "Stack pairs for a bigger frame, e.g. ꧁༺ Name ༻꧂, or tap a single 🪽 to copy it.",
        "Tap Copy All and paste into your game nickname, Instagram name or Discord profile.",
      ],
      tip: "Wing pairs are mirror images: the left piece goes before the name and the right piece after it. The composer's wrap buttons place both for you.",
    },
    unicode: [
      { char: "༺", name: "Tibetan Mark Gug Rtags Gyon", use: "Left wing before a name" },
      { char: "༻", name: "Tibetan Mark Gug Rtags Gyas", use: "Right wing after a name" },
      { char: "ʚ", name: "Latin Small Letter Closed Open E", use: "Left butterfly wing" },
      { char: "ɞ", name: "Latin Small Letter Closed Reversed Open E", use: "Right butterfly wing" },
      { char: "꧁", name: "Javanese Left Rerenggan", use: "Ornate left wing for gaming names" },
    ],
    related: [
      "gaming-clan-name",
      "crown-king-vip",
      "aesthetic-instagram-bio",
      "cute-instagram-bio-girls",
      "invisible-space-free-fire",
    ],
  },
];
