import type { PageGuide } from "../types";

export const socialGuides: Record<string, PageGuide> = {
  "aesthetic-instagram-bio": {
    overview: [
      "The aesthetic bio style relies on small, light characters rather than bright emoji. Sparkles such as ✧ and ⋆, the ring ˚ and the tiny plus ₊ come from Unicode blocks meant for mathematics and phonetics, but their airy shapes make a profile look soft and minimal. Because they are text rather than pictures, they take on the color and weight of Instagram's font, which keeps the look calm and consistent.",
      "Some favorites have surprising origins. The popular bow ୨୧ is actually the Odia digits two and one, and the curly brackets ꒰ ꒱ are Yi radicals from a Chinese minority script. This page groups them by mood (sparkles, stars and moons, bows and ready-made dividers) and includes a composer so you can assemble a full bio line before copying.",
    ],
    oneClick: [
      "Leave the toggle on Tap to copy and tap any sparkle, moon or bow; it is copied immediately and the tile flashes to confirm.",
      "Use the filter pills (Sparkles, Stars & Moons, Bows, Dividers) to narrow the grid when you know the style you want.",
      "Open Instagram, go to Edit profile → Bio, paste the symbol where you want it and save.",
    ],
    manual: [
      "Tap inside the Name & bio composer; the toggle switches to Tap to add so each symbol is inserted at your cursor.",
      "Type your words between symbols, for example ⋆｡˚ ☾ dreamer ☽ ˚｡⋆, and watch the character counter.",
      "Press Copy All, or select the composer text manually and copy it, then paste it into Notes first to preview the spacing.",
    ],
    tip: "Pair two or three thin text symbols with a single colored emoji such as 🎀 or ✨. Too many emoji overpower the minimal look.",
    uses: [
      { title: "Instagram bio", text: "Frame each line, e.g. ✧ photographer ✧, within the 150-character bio limit." },
      { title: "Highlight covers and titles", text: "Label story highlights with ☾ or ⋆ for a coordinated profile grid." },
      { title: "Pinterest and Tumblr", text: "Decorate board titles and blog descriptions with matching sparkles." },
      { title: "Notion and journaling", text: "Use ˚₊‧ dividers between sections of a study planner or digital diary." },
      { title: "Captions", text: "End a post with a short sparkle row instead of a long block of hashtags." },
    ],
    faqs: [
      { q: "Do aesthetic symbols show on both Android and iPhone?", a: "Most do. Characters like ✧ ⋆ ˚ and ☾ are in the fonts of every current phone. A few rare ones, such as ᰔ, may appear as a box on older Android versions." },
      { q: "Why do the symbols look different on my friend's phone?", a: "Each platform uses its own font, so shapes and sizes vary slightly. Emoji like 🎀 change the most because Apple, Google and Samsung draw their own artwork." },
      { q: "Do symbols count toward Instagram's character limit?", a: "Yes. Each symbol counts as at least one character, and a few, like some emoji, count as two. Check the counter in the composer." },
      { q: "Are these symbols free to use?", a: "Yes. They are standard Unicode characters that anyone may use in personal or commercial profiles." },
      { q: "Will symbols in my bio hurt my searchability?", a: "Instagram search uses your username and Name field. Keep keywords there, and symbols in the bio will not affect discovery." },
    ],
  },

  "attitude-bio-boys": {
    overview: [
      "An attitude bio uses strong, high-contrast characters to project confidence: crowns, flames, lightning, swords and heavy brackets. Many of these are plain text rather than emoji. The chess king ♚ and the heavy bracket 【 】 follow your font color, while 👑 and 🔥 bring their own color. Mixing the two kinds is what gives an attitude line its punch without looking crowded.",
      "The lightning ϟ is a good example of how Unicode is repurposed: it is the archaic Greek letter koppa, but its jagged shape reads as a bolt. Long line pieces such as ━━━━ come from the Box Drawing block, originally designed for terminal screens. Every set here is grouped (Crowns, Fire & Power, Weapons, Brackets, Lines) so you can build a bold line in seconds.",
    ],
    oneClick: [
      "With Tap to copy selected, tap a crown, flame or bracket; it is copied instantly and the tile confirms.",
      "Filter by Crowns, Fire & Power, Weapons, Brackets or Lines with the pills above the grid.",
      "On Instagram or Facebook, open Edit profile → Bio, paste and save.",
    ],
    manual: [
      "Click into the composer and type a short line such as Born to Rule; the mode switches to Tap to add.",
      "Select your name and tap a bracket pair like 【 】 to wrap it, then add one icon before or after.",
      "Tap Copy All or select and copy the composer text manually, then paste it into a draft post to check the look.",
    ],
    tip: "Restraint looks stronger: one bracket pair around your name plus a single icon reads cleaner than a row of ten emoji.",
    uses: [
      { title: "Instagram bio", text: "Lines like 👑 Born to Rule 👑 or 【 KING 】 at the top of your profile." },
      { title: "Facebook intro", text: "A short, bold intro with ϟ or ⚔ between words." },
      { title: "Free Fire and BGMI names", text: "Text crowns ♚ and brackets 【 】 usually pass game name filters better than emoji." },
      { title: "WhatsApp About", text: "A confident one-liner with a flame or bolt under your profile photo." },
      { title: "Discord profile", text: "Bold About Me sections framed with ━━━ lines." },
    ],
    faqs: [
      { q: "What is the difference between ♚ and 👑?", a: "♚ is a text character that takes your font's color and fits name fields. 👑 is a colored emoji, which looks richer but is blocked in some game names." },
      { q: "Do these symbols work on Android, iPhone and PC?", a: "Yes. Crowns, brackets and box-drawing lines are supported by all current operating systems and browsers." },
      { q: "Why does ϟ look like a different letter on some phones?", a: "Fonts draw the Greek koppa differently. Most show a lightning-like zigzag, but a few render it more like a hook." },
      { q: "Is it free to copy these symbols?", a: "Completely. There is no sign-up, and the characters are part of the open Unicode standard." },
      { q: "Can I use these in my Facebook name?", a: "Facebook restricts symbols in profile names, so use them in your bio, intro and posts instead." },
    ],
  },

  "cute-instagram-bio-girls": {
    overview: [
      "Cute bio symbols are soft, rounded characters: outlined hearts ♡, florettes ❀, butterfly wings ʚ ɞ and gentle wave borders like ︶꒷꒦. Text hearts such as ♡ and ❥ take on the font color of the app, so they blend into your bio, while emoji hearts like 💗 add a spot of color. Using one of each is usually the sweetest balance.",
      "The butterfly ʚ ɞ is two phonetic letters, the closed open e and its mirror, placed around a word. The wave border ︶ is a vertical-form parenthesis from East Asian typography, and ꒷꒦ are Yi syllables whose curls look like lace. This page groups hearts, flowers, butterflies and borders, and the composer lets you wrap a name in a frame like ୨ ♡ name ♡ ୧.",
    ],
    oneClick: [
      "Keep the toggle on Tap to copy and tap any heart, flower or butterfly to copy it right away.",
      "Narrow the grid with the Hearts, Flowers, Butterflies or Borders pills.",
      "Paste the symbol into Instagram's Bio field, a TikTok bio or Snapchat, then save.",
    ],
    manual: [
      "Tap inside the composer to switch into Tap to add mode, then type your name.",
      "Select the name and tap a border pair to wrap it, or add hearts at the cursor; try ʚ name ɞ.",
      "Use Copy All, or highlight the text yourself and copy it, then paste it into a test post to preview.",
    ],
    tip: "Text hearts match your font while emoji hearts stay pink or red. Combine one text heart with one emoji for a balanced, cute line.",
    uses: [
      { title: "Instagram bio", text: "Soft frames such as ୨ ♡ your name ♡ ୧ at the top of your profile." },
      { title: "TikTok and Snapchat", text: "Short cute lines for TikTok's compact bio or a Snapchat display name." },
      { title: "Birthday wishes", text: "Decorate WhatsApp birthday messages with ❀ and 💗 instead of plain text." },
      { title: "Story text", text: "Add butterfly borders around text stickers on Instagram stories." },
      { title: "Digital notes", text: "Headings in study notes and planners with ✿ and ♡ bullets." },
    ],
    faqs: [
      { q: "Will these cute symbols display on every phone?", a: "Nearly all of them do. Hearts, florettes and butterflies are in standard fonts on Android, iPhone and computers. Some lace borders may look thinner on older devices." },
      { q: "Why does my heart look black instead of pink?", a: "Text hearts like ♥ follow the app's text color. For a colored heart, copy an emoji heart such as 💗 instead." },
      { q: "How do I make the butterfly around my name?", a: "Type your name in the composer, select it and tap the ʚ ɞ pair. The left wing goes before the name and the right wing after it." },
      { q: "Is there a limit to how many symbols I can use?", a: "Only the platform's character limit, which is 150 characters for an Instagram bio. Each symbol counts toward it." },
      { q: "Do I need an app to use these?", a: "No. Everything works in your browser, free, without installing anything." },
    ],
  },

  "divider-lines": {
    overview: [
      "A divider line is a short row of characters that separates sections of text, the way a horizontal rule does on a web page. Social apps and chat tools do not offer real rules, so people build them from Unicode: the light ─, heavy ━ and double ═ lines of the Box Drawing block, small stars ⋆, hearts ♡ and florettes ❀. Each divider on this page is copied as one piece, including the spaces inside it.",
      "Box-drawing characters were designed for text-mode terminals, where every character has the same width. In proportional fonts, like those in Instagram or Notion, their length varies slightly with the app. Discord's code blocks use a monospaced font, which is why the box tops and bottoms here line up perfectly there.",
    ],
    oneClick: [
      "Tap any divider card; the whole line, spaces included, is copied and the card shows Copied ✓.",
      "Browse by group: Star dividers, Heart & flower dividers, Simple lines and Discord boxes.",
      "Paste the divider on its own line between sections of your bio, note or post.",
    ],
    manual: [
      "Paste the divider into the Test paste box under the cards to check that every symbol arrived.",
      "Lengthen or shorten it inside the box by deleting or repeating characters until it fits your screen.",
      "Select the edited line, copy it and paste it where you need it.",
    ],
    tip: "To keep a Discord box aligned, put the box top, your title and the box bottom inside a code block with three backticks.",
    uses: [
      { title: "Instagram bios", text: "Separate your intro from links or contact details with a short star line." },
      { title: "Discord channels", text: "Frame rules or announcements between ╔═══╗ and ╚═══╝ box pieces." },
      { title: "Notion and Obsidian", text: "Visually split sections of a personal wiki or reading list." },
      { title: "YouTube descriptions", text: "Separate timestamps, links and credits in long video descriptions." },
      { title: "Email signatures", text: "A thin ┈┈┈ line between your name and your contact details." },
    ],
    faqs: [
      { q: "Why is my divider shorter on desktop than on my phone?", a: "Line width depends on the font and screen size. A divider that fills a phone screen looks shorter on a wide monitor. Use short lines for bios and longer ones for Discord." },
      { q: "Do these dividers work on Android, iPhone and Windows?", a: "Yes. Box-drawing characters and basic stars are included in all major system fonts." },
      { q: "Why are the box corners misaligned in my message?", a: "Most chat fonts are proportional. Wrap the box in a Discord code block or use a monospaced font to align the corners." },
      { q: "Can I create my own divider?", a: "Yes. Paste a divider into the test box and edit it there, swapping in hearts or stars, then copy your version." },
      { q: "Is copying these dividers free?", a: "Yes, every divider is free to copy and use, including in commercial projects." },
    ],
  },

  "blue-tick-checkmark": {
    overview: [
      "Unicode contains several distinct ticks, crosses and boxes, and they behave differently. ✓ (U+2713) and ✔ (U+2714) are text characters that follow your font color, so they are ideal for documents and lists. ✅ (U+2705) is always an emoji with a green square, and ✔️ is the heavy check followed by an emoji variation selector that asks the device to show it in color.",
      "Checkboxes such as ☐, ☑ and ☒ come from the Miscellaneous Symbols block and are handy for plain-text to-do lists. No Unicode character recreates the official verified badge on Instagram, Facebook or X; those badges are images added by the platforms. This page shows each mark with its code point so you can also type it yourself.",
    ],
    oneClick: [
      "Tap a card to copy the tick, box or cross; the card confirms with Copied ✓.",
      "Read the badge on each card for its code point, which you can use in Word or HTML.",
      "Paste the mark into your document, spreadsheet, bio or chat.",
    ],
    manual: [
      "Paste the copied mark into the Test paste box below the grid to see how it renders in your browser's font.",
      "Combine marks with text in the box, for example ☑ Done or ✗ Missing, and copy the result.",
      "In Microsoft Word, skip copying entirely: type 2713 and press Alt+X to turn the code into ✓.",
    ],
    tip: "Use text ticks (✓ ✔) in professional documents because they match the font, and emoji ticks (✅) in chats where color helps.",
    uses: [
      { title: "To-do lists", text: "Plain-text checklists with ☐ and ☑ in Notes, Notion or email." },
      { title: "Excel and Google Sheets", text: "Mark completed rows with ✓ or ✗ in a status column." },
      { title: "Social bios", text: "List achievements or services with ✔ bullets." },
      { title: "Presentations", text: "Compare features in slides with ✓ and ✕ columns." },
      { title: "Forms and surveys", text: "Show sample answers or correct options in printed worksheets." },
    ],
    faqs: [
      { q: "Can I get a real blue verified badge with a symbol?", a: "No. Verified badges are images controlled by each platform. ☑️ and ✔️ are the closest look-alikes, and using them to pretend to be verified can break a platform's rules." },
      { q: "Why is my tick black on one phone and colored on another?", a: "✔ can display as text or emoji depending on the font. Copy ✔️ for the emoji version or ✓ for a consistent text tick." },
      { q: "Do these work in Excel and Google Docs?", a: "Yes. Paste them into any cell or document. They use standard fonts available on Windows, macOS, Android and iOS." },
      { q: "Why does 🗸 show as a box?", a: "U+1F5F8 is missing from some fonts, especially on older Windows versions. Use ✓ instead for maximum compatibility." },
      { q: "Is there a keyboard shortcut for a check mark?", a: "In Word on Windows, type 2713 then Alt+X. On a Mac, open the Character Viewer with Ctrl+Cmd+Space and search for check." },
    ],
  },
};
