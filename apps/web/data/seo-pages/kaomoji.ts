import { item } from "./helpers";
import type { SeoPage } from "./types";

// Backslashes are doubled: "¯\\_(ツ)_/¯" is the string ¯\_(ツ)_/¯.
export const kaomojiPages: SeoPage[] = [
  {
    slug: "shrug",
    hub: "kaomoji",
    layoutType: "wide-cards",
    title: "Shrug Kaomoji Copy Paste ¯\\_(ツ)_/¯",
    navLabel: "Shrug Kaomoji",
    description:
      "Copy the classic shrug kaomoji ¯\\_(ツ)_/¯ and 15 variations: cute, confused, happy and bear shrugs. One tap copies the whole text face, arms included.",
    intro:
      "Copy the classic ¯\\_(ツ)_/¯ or a cute, confused or happy variation, with arms and face exactly as shown.",
    glyph: "¯\\_(ツ)_/¯",
    groups: [
      {
        label: "Classic",
        items: [
          item("¯\\_(ツ)_/¯", "Classic shrug"),
          item("¯\\\\\\_(ツ)\\_/¯", "Markdown-safe shrug (Discord, Reddit)"),
          item("┐(￣ヘ￣)┌", "Annoyed shrug"),
          item("┐(‘～` )┌", "Casual shrug"),
        ],
      },
      {
        label: "Cute",
        items: [
          item("¯\\_(•ᴥ•)_/¯", "Bear shrug"),
          item("¯\\_(◕‿◕)_/¯", "Sweet shrug"),
          item("┐(︶▽︶)┌", "Pleased shrug"),
          item("¯\\_( ͡° ͜ʖ ͡°)_/¯", "Lenny shrug"),
        ],
      },
      {
        label: "Confused",
        items: [
          item("¯\\(°_o)/¯", "Confused shrug"),
          item("¯\\(°_°)/¯", "Blank shrug"),
          item("┐(´д｀)┌", "Exasperated shrug"),
          item("┐( ˘_˘ )┌", "Unimpressed shrug"),
        ],
      },
      {
        label: "Happy",
        items: [
          item("┐(￣∀￣)┌", "Grinning shrug"),
          item("ヽ(´ー` )┌", "Carefree shrug"),
          item("¯\\_(^ω^)_/¯", "Happy shrug"),
          item("┐(＾▽＾)┌", "Cheerful shrug"),
        ],
      },
    ],
    howTo: {
      steps: [
        "Tap any shrug to copy it with both arms and the ツ face intact.",
        "Paste it into WhatsApp, Instagram, Messenger or a text message as it is.",
        "On Discord, Reddit or Slack, use the Markdown-safe version: its extra backslashes stop the arm and mouth from disappearing.",
      ],
      tip: "The face in ¯\\_(ツ)_/¯ is the Japanese katakana ツ (tsu), and the arms are a macron, a backslash, underscores and a slash.",
    },
    unicode: [
      { char: "¯", name: "Macron", use: "Raised shoulders of the shrug", entity: "&macr;" },
      { char: "ツ", name: "Katakana Letter Tu", use: "The smiling face" },
      { char: "\\", name: "Reverse Solidus", use: "Left arm; hidden by Markdown unless escaped", entity: "&bsol;" },
      { char: "_", name: "Low Line", use: "Forearms on both sides", entity: "&lowbar;" },
      { char: "/", name: "Solidus", use: "Right arm", entity: "&sol;" },
    ],
    related: ["table-flip", "lenny-face", "crying-sad", "bear-cat", "whatsapp-blank-message"],
  },
  {
    slug: "table-flip",
    hub: "kaomoji",
    layoutType: "wide-cards",
    title: "Table Flip Kaomoji Copy Paste (╯°□°）╯︵ ┻━┻",
    navLabel: "Table Flip Kaomoji",
    description:
      "Copy the table flip kaomoji (╯°□°）╯︵ ┻━┻ plus angry, double flip and put-the-table-back ┬─┬ノ( º _ ºノ) versions. One tap copies the whole face.",
    intro:
      "Flip a table, flip two, or calmly put it back. Every face is copied in one piece, table included.",
    glyph: "(╯°□°）╯︵ ┻━┻",
    groups: [
      {
        label: "Angry flip",
        items: [
          item("(╯°□°）╯︵ ┻━┻", "Classic table flip"),
          item("(╯°□°)╯︵ ┻━┻", "Narrow table flip"),
          item("(ノಠ益ಠ)ノ彡┻━┻", "Furious table flip"),
          item("(┛ಠ_ಠ)┛彡┻━┻", "Glaring table flip"),
          item("(ﾉ≧∇≦)ﾉ ﾐ ┸━┸", "Excited table flip"),
          item("ʕノ•ᴥ•ʔノ ︵ ┻━┻", "Bear table flip"),
        ],
      },
      {
        label: "Double flip",
        items: [
          item("┻━┻ ︵ヽ(`Д´)ﾉ︵ ┻━┻", "Double table flip"),
          item("┻━┻ ︵ ¯\\(ツ)/¯ ︵ ┻━┻", "Shrug double flip"),
          item("(/ .□.)\\ ︵╰(゜益゜)╯︵ /(.□. \\)", "Person flip"),
        ],
      },
      {
        label: "Put it back",
        items: [
          item("┬─┬ノ( º _ ºノ)", "Put table back"),
          item("┬─┬ ノ( ゜-゜ノ)", "Calm table back"),
          item("┬──┬◡ﾉ(° -°ﾉ)", "Careful table back"),
          item("(ヘ･_･)ヘ┳━┳", "Set table down"),
        ],
      },
    ],
    howTo: {
      steps: [
        "Tap a flip to copy it. The face, arms and table are copied together.",
        "Paste it into Discord, WhatsApp, Twitch chat or a group text when things go wrong.",
        "End the joke politely with a put-the-table-back face such as ┬─┬ノ( º _ ºノ).",
      ],
      tip: "The table is made of box-drawing characters (┻━┻ upside down, ┬─┬ upright), and the motion line ︵ is a vertical-form parenthesis.",
    },
    unicode: [
      { char: "╯", name: "Box Drawings Light Arc Up and Left", use: "Raised arms doing the flip" },
      { char: "□", name: "White Square", use: "Wide-open shouting mouth" },
      { char: "︵", name: "Presentation Form for Vertical Left Parenthesis", use: "Motion arc of the flying table" },
      { char: "┻", name: "Box Drawings Heavy Up and Horizontal", use: "Upside-down table legs" },
      { char: "┬", name: "Box Drawings Light Down and Horizontal", use: "Table standing upright again" },
    ],
    related: ["shrug", "lenny-face", "crying-sad", "bear-cat", "gun-weapon-symbols"],
  },
  {
    slug: "lenny-face",
    hub: "kaomoji",
    layoutType: "wide-cards",
    title: "Lenny Face Copy Paste ( ͡° ͜ʖ ͡°)",
    navLabel: "Lenny Face",
    description:
      "Copy the Lenny face ( ͡° ͜ʖ ͡°) in one tap, plus wink, sad, angry and sunglasses variations. Paste the full text face into Discord, Reddit or any chat.",
    intro:
      "Copy the classic ( ͡° ͜ʖ ͡°) or a wink, sad, angry or cool variation, combining marks and all.",
    glyph: "( ͡° ͜ʖ ͡°)",
    groups: [
      {
        label: "Classic",
        items: [
          item("( ͡° ͜ʖ ͡°)", "Classic Lenny"),
          item("( ͠° ͟ʖ ͡°)", "Suspicious Lenny"),
          item("( ͡°( ͡° ͜ʖ( ͡° ͜ʖ ͡°)ʖ ͡°) ͡°)", "Lenny crowd"),
          item("( ͡◉ ͜ʖ ͡◉)", "Wide-eyed Lenny"),
        ],
      },
      {
        label: "Wink & happy",
        items: [
          item("( ͡~ ͜ʖ ͡°)", "Winking Lenny"),
          item("( ͡ᵔ ͜ʖ ͡ᵔ )", "Happy Lenny"),
          item("( ͡^ ͜ʖ ͡^)", "Smiling Lenny"),
          item("( ͡♥ ͜ʖ ͡♥)", "Heart-eyes Lenny"),
        ],
      },
      {
        label: "Sad",
        items: [
          item("( ͡° ʖ̯ ͡°)", "Sad Lenny"),
          item("( ͡ಥ ͜ʖ ͡ಥ)", "Crying Lenny"),
          item("( ͡°︹ ͡° )", "Frowning Lenny"),
        ],
      },
      {
        label: "Angry & cool",
        items: [
          item("(ง ͠° ͟ل͜ ͡°)ง", "Fighting Lenny"),
          item("( ಠ ͜ʖಠ)", "Disapproving Lenny"),
          item("( ▀ ͜͞ʖ▀)", "Sunglasses Lenny"),
          item("ᕦ( ͡° ͜ʖ ͡°)ᕤ", "Strong Lenny"),
        ],
      },
    ],
    howTo: {
      steps: [
        "Tap a Lenny face to copy it with all of its combining marks.",
        "Paste it into Discord, Reddit, Twitch or a group chat.",
        "If the eyebrows look shifted, that's the app's font: the copied text is still correct and looks right to most readers.",
      ],
      tip: "The eyebrows ( ͡ ) and mouth ( ͜ ) are combining characters that attach to the character before them, which is why Lenny faces look slightly different from app to app.",
    },
    unicode: [
      { char: "͡", name: "Combining Double Inverted Breve", use: "The raised eyebrows" },
      { char: "°", name: "Degree Sign", use: "The eyes", entity: "&deg;" },
      { char: "͜", name: "Combining Double Breve Below", use: "The smirking mouth" },
      { char: "ʖ", name: "Latin Letter Inverted Glottal Stop", use: "The nose" },
    ],
    related: ["shrug", "table-flip", "bear-cat", "crying-sad", "gun-weapon-symbols"],
  },
  {
    slug: "bear-cat",
    hub: "kaomoji",
    layoutType: "wide-cards",
    title: "Cute Bear & Cat Kaomoji Copy Paste",
    navLabel: "Bear & Cat Kaomoji",
    description:
      "Copy cute bear and cat kaomoji like ʕ•ᴥ•ʔ and (=^･ω･^=) in one tap. Waving, sleepy, loving and happy animal text faces for chats, bios and captions.",
    intro:
      "Copy a cute bear or cat face in one tap for chats, captions and bios.",
    glyph: "ʕ•ᴥ•ʔ",
    groups: [
      {
        label: "Bears",
        items: [
          item("ʕ•ᴥ•ʔ", "Classic bear"),
          item("ʕ·ᴥ·ʔ", "Small-eyed bear"),
          item("ʕ ᵔᴥᵔ ʔ", "Happy bear"),
          item("ʕ ꈍᴥꈍʔ", "Sleepy bear"),
          item("ʕっ•ᴥ•ʔっ", "Hugging bear"),
          item("ʕ•ᴥ•ʔﾉ♡", "Bear with heart"),
          item("ᕦʕ •ᴥ•ʔᕤ", "Strong bear"),
          item("ʕ•̀ω•́ʔ✧", "Determined bear"),
          item("ʕ￫ᴥ￩ʔ", "Grumpy bear"),
        ],
      },
      {
        label: "Cats",
        items: [
          item("(=^･ω･^=)", "Classic cat"),
          item("(=^‥^=)", "Calm cat"),
          item("ฅ^•ﻌ•^ฅ", "Cat paws"),
          item("≽^•⩊•^≼", "Smiling cat"),
          item("/ᐠ｡ꞈ｡ᐟ\\", "Sitting cat"),
          item("(ฅ'ω'ฅ)", "Pawing cat"),
          item("(^・ω・^ )", "Curious cat"),
          item("( =ω=)..nyaa", "Sleepy cat"),
          item("(=①ω①=)", "Wide-eyed cat"),
        ],
      },
    ],
    howTo: {
      steps: [
        "Tap a bear or cat face to copy it instantly.",
        "Paste it into Instagram captions, WhatsApp, Discord or your bio for a soft, playful tone.",
        "Combine a face with a heart or symbol, e.g. ʕ•ᴥ•ʔﾉ♡, to say hi or thank you.",
      ],
      tip: "The bear's snout ᴥ is the phonetic letter Ain, and the cat's mouth ω is the Greek letter omega. That's why these faces work in almost every app.",
    },
    unicode: [
      { char: "ʕ", name: "Latin Letter Pharyngeal Voiced Fricative", use: "Left side of the bear's head" },
      { char: "ᴥ", name: "Latin Letter Ain", use: "Bear snout" },
      { char: "ʔ", name: "Latin Letter Glottal Stop", use: "Right side of the bear's head" },
      { char: "ω", name: "Greek Small Letter Omega", use: "Cat mouth", entity: "&omega;" },
      { char: "ฅ", name: "Thai Character Kho Khon", use: "Raised cat paws" },
    ],
    related: ["cute-instagram-bio-girls", "shrug", "crying-sad", "lenny-face", "table-flip"],
  },
  {
    slug: "crying-sad",
    hub: "kaomoji",
    layoutType: "wide-cards",
    title: "Crying & Sad Kaomoji Copy Paste",
    navLabel: "Crying & Sad Kaomoji",
    description:
      "Copy crying and sad kaomoji such as (╥﹏╥) and (ಥ﹏ಥ) for chats and captions. Tearful, heartbroken and pouting text faces copied with one simple tap.",
    intro:
      "Copy a tearful, pouting or heartbroken text face in one tap, from playful (T_T) to properly sad (ಥ﹏ಥ).",
    glyph: "(╥﹏╥)",
    groups: [
      {
        label: "Crying",
        items: [
          item("(╥﹏╥)", "Crying tears"),
          item("(ಥ﹏ಥ)", "Teary eyes"),
          item("(T_T)", "Simple crying"),
          item("( ; ω ; )", "Sobbing"),
          item("｡ﾟ(ﾟ´Д｀ﾟ)ﾟ｡", "Bawling"),
          item("(ノД`)・゜・。", "Wailing"),
          item("(ಥ_ಥ)", "Holding back tears"),
          item("( ╥ω╥ )", "Cute crying"),
        ],
      },
      {
        label: "Sad",
        items: [
          item("(｡•́︿•̀｡)", "Pouting"),
          item("(╯︵╰,)", "Downcast"),
          item("(◞‸◟；)", "Disappointed"),
          item("(︶︹︺)", "Gloomy"),
          item("( ´•︵•` )", "Sad face"),
          item("(´；ω；`)", "Quiet tears"),
        ],
      },
      {
        label: "Heartbroken",
        items: [
          item("( ˘︹˘ )💔", "Broken heart"),
          item("(πーπ)", "Tearful sigh"),
          item("(っ˘̩╭╮˘̩)っ", "Needs a hug"),
          item("(〒﹏〒)", "Overflowing tears"),
        ],
      },
    ],
    howTo: {
      steps: [
        "Tap a face to copy it. Tears and mouths are copied exactly as shown.",
        "Paste it into WhatsApp, Instagram DMs, Discord or a caption to show you're upset, or pretending to be.",
        "Pick the tone: (T_T) is light and jokey, while (ಥ﹏ಥ) and (╥﹏╥) read as genuinely heartbroken.",
      ],
      tip: "The tear-filled eyes ಥ come from the Kannada script, and ╥ is a box-drawing piece that looks like tears running down.",
    },
    unicode: [
      { char: "╥", name: "Box Drawings Down Double and Horizontal Single", use: "Streaming tears" },
      { char: "﹏", name: "Wavy Low Line", use: "Wobbly, upset mouth" },
      { char: "ಥ", name: "Kannada Letter Tha", use: "Teary eyes" },
      { char: "︿", name: "Presentation Form for Vertical Left Angle Bracket", use: "Pouting mouth" },
      { char: "ω", name: "Greek Small Letter Omega", use: "Small trembling mouth", entity: "&omega;" },
    ],
    related: ["shrug", "table-flip", "bear-cat", "lenny-face", "whatsapp-blank-message"],
  },
];
