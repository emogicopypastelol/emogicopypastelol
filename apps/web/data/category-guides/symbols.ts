import type { PageGuide } from "@/data/seo-pages/types";

/** Guides for /symbols/[category]. Keys are symbol category slugs. */
export const symbolCategoryGuides: Record<string, PageGuide> = {
  hearts: {
    overview: [
      "This collection mixes two kinds of heart. Text hearts such as ♥ (U+2665), ♡ (U+2661), ❤ (U+2764) and ❣ come from the card suits and Dingbats blocks; they take the color of the surrounding text, so they suit any design. Emoji hearts like 💖, 💔 and 💙 bring their own color and artwork, and together they form a palette of more than a dozen shades.",
      "The newest shades, 🩷 Pink, 🩵 Light Blue and 🩶 Grey, arrived in Emoji 15.0 in 2022, joining 🤍 White and 🤎 Brown from Emoji 12.0. Colors carry loose meanings online: 💛 for friendship, 💙 for trust or calm, 🖤 for dark humour or mourning. ❤ without a variation selector may appear black or red depending on the app.",
    ],
    oneClick: [
      "Tap any heart in the grid to copy it; a confirmation shows the heart you copied.",
      "Choose a text heart for plain designs or a colored emoji heart for chats.",
      "Paste it into your message, bio or card.",
    ],
    manual: [
      "Paste hearts into the Test paste box to compare how text and emoji hearts look on your device.",
      "Mix and match a row, for example ♡ 💗 ♡, and edit it in the box.",
      "Select the row, copy it, and paste it into your post; the table below lists each heart's code point if you need it.",
    ],
    tip: "To get a guaranteed red heart, copy ❤️ (with the emoji selector) rather than ❤, which some apps draw as a plain black symbol.",
    uses: [
      { title: "Love messages", text: "Valentine's notes, anniversaries and goodnight texts." },
      { title: "Bios and captions", text: "A soft ♡ between words in an Instagram or TikTok bio." },
      { title: "Fan accounts", text: "Use a team or idol's color heart, like 💜 for purple-themed fandoms." },
      { title: "Greeting cards", text: "Decorate printable cards and invitations with text hearts." },
      { title: "Reactions", text: "Reply with 💔 when a match is lost or a show ends." },
    ],
    faqs: [
      { q: "Why is my heart black instead of red?", a: "You copied a text heart such as ❤ or ♥, which follows the font color. Copy ❤️ or another emoji heart for color." },
      { q: "Why do 🩷 and 🩵 show as boxes?", a: "These colors were added in 2022. Phones running older software do not have them yet." },
      { q: "What does each heart color mean?", a: "There are no official meanings, but common use links red to love, yellow to friendship, blue to calm and black to sadness or dark humour." },
      { q: "Can I use heart symbols in usernames?", a: "Many platforms allow them in display names but not in @usernames, which are usually limited to letters, numbers and a few punctuation marks." },
      { q: "Do hearts work in Word and Google Docs?", a: "Yes. Paste any heart into a document. Text hearts will match your chosen font." },
    ],
  },

  stars: {
    overview: [
      "Star symbols range from simple shapes to sparkles. ★ (U+2605) and ☆ (U+2606) are the solid and outlined stars from the Miscellaneous Symbols block, and together they form the classic text rating ★★★★☆. The Dingbats block adds four-pointed ✦ and ✧, the eight-pointed ✳ and the sparkle ❇, while ✨, 🌟 and 🌠 are full-color emoji.",
      "The six-pointed ✡ is the Star of David, a religious symbol, so it is worth choosing carefully when you just want decoration. ❄ Snowflake is included because its shape works as a star-like ornament in winter designs. All of these are single characters, so they are easy to repeat, align and copy. Their official names can be confusing: Unicode calls the solid star Black Star and the outlined one White Star, because black and white describe filled and empty shapes rather than color.",
    ],
    oneClick: [
      "Tap a star or sparkle to copy it instantly.",
      "Pick an outlined star for subtle styling or ✨ for a colorful accent.",
      "Paste it where you need it, from a review to a bio.",
    ],
    manual: [
      "Paste stars into the Test paste box to build a rating, such as ★★★☆☆.",
      "Mix solid and outlined stars until the rating is right, then select it.",
      "Copy the rating manually and paste it into your review, spreadsheet or post.",
    ],
    tip: "For ratings, stick to ★ and ☆ from the same block. Mixing an emoji star with a text star makes the row uneven in size and color.",
    uses: [
      { title: "Reviews and ratings", text: "Show ★★★★☆ scores in blogs, sheets or product posts." },
      { title: "Aesthetic bios", text: "Frame a line with ✦ or ✧ for a minimal look." },
      { title: "Highlights", text: "Mark key points in notes with ✱ or ✳." },
      { title: "Celebrations", text: "Congratulate someone with ✨ or 🌟." },
      { title: "Winter designs", text: "Use ❄ in holiday cards and seasonal captions." },
      { title: "Loyalty cards", text: "Track stamps or visits as ★★★☆☆ in a shop's digital card." },
    ],
    faqs: [
      { q: "How do I write a five-star rating in text?", a: "Copy ★ for filled stars and ☆ for empty ones, then combine them, for example ★★★★☆ for four out of five." },
      { q: "Is ✡ just a decorative star?", a: "No. ✡ is the Star of David, an important Jewish symbol. Use ✦ or ★ when you only want decoration." },
      { q: "Why do some stars look bigger on my phone?", a: "Some characters, such as ✳, can display as emoji on phones, which makes them larger and colored." },
      { q: "Can I use stars in Excel ratings?", a: "Yes. Paste ★ and ☆ into cells, or use the REPT function to repeat them based on a score. For example, =REPT(\"★\",A1)&REPT(\"☆\",5-A1) turns a score in cell A1 into a five-star bar." },
      { q: "Do these stars work on all devices?", a: "Yes. ★ and ☆ have been in Unicode since version 1.1 and display on every modern system." },
    ],
  },

  arrows: {
    overview: [
      "Arrow symbols point the way in text. Most of them come from the Arrows block (U+2190 to U+21FF): single arrows like → and ←, diagonal ones like ↗, double arrows such as ⇒ and ⇔, and curved ↪ and ↩. ➔ Heavy Right Arrow comes from Dingbats, and the triangle pointers ▶ and ◀ from Geometric Shapes, giving you light, bold and solid styles to choose from.",
      "Double arrows have specific meanings in maths and logic: ⇒ means implies and ⇔ means if and only if. In everyday writing, a simple → makes a neat replacement for to, as in Delhi → Mumbai. Many arrows also have named HTML entities, such as &rarr; for →, which helps when writing web pages. Screen readers announce → as right arrow, so a link that reads Next → stays clear to someone listening. Thin arrows suit body text, while ➔ and ▶ work as bold call-to-action pointers.",
    ],
    oneClick: [
      "Tap any arrow to copy it; the grid confirms with a Copied message.",
      "Choose a direction or style, from thin → to heavy ➔.",
      "Paste it between words, steps or links.",
    ],
    manual: [
      "Paste arrows into the Test paste box to draft a flow, for example Idea → Draft → Publish.",
      "Swap arrows in the box until the weight matches your font.",
      "Copy the line by hand and paste it into your slide, note or post.",
    ],
    tip: "In Microsoft Word, typing --> often turns into → automatically through AutoCorrect, which saves copying for frequent use.",
    uses: [
      { title: "Step-by-step guides", text: "Show sequences like Settings → Privacy → Location." },
      { title: "Slides and diagrams", text: "Connect ideas in quick text-based flowcharts." },
      { title: "Maths and logic", text: "Write ⇒ and ⇔ in proofs and notes." },
      { title: "Social posts", text: "Point to links in a bio with ↓ or ➔." },
      { title: "Travel routes", text: "Write routes like London → Paris → Rome." },
      { title: "Changelogs", text: "Show version upgrades like v1.2 → v1.3 in release notes." },
    ],
    faqs: [
      { q: "What is the difference between → and ⇒?", a: "→ is a general arrow, often used for direction or mapping. ⇒ is a double arrow meaning implies in logic." },
      { q: "How do I type an arrow in HTML?", a: "Use named entities such as &rarr; for →, &larr; for ←, &harr; for ↔ and &rArr; for ⇒. Numeric codes such as &#8594; work for any arrow, even ones without a name." },
      { q: "Why does ▶ sometimes appear as a colored button?", a: "▶ has an emoji style on some phones. The text arrow → never changes into an emoji." },
      { q: "Can I use arrows in Instagram bios?", a: "Yes. Arrows are popular for pointing to the link in your bio, such as ↓ shop here. Pair the arrow with a short call to action so its purpose is obvious." },
      { q: "Do arrows display on Windows and Mac?", a: "Yes. Arrows from the Arrows block are included in the default fonts on both. Dingbat arrows like ➔ are also widely supported, though their thickness varies between fonts." },
    ],
  },

  math: {
    overview: [
      "Math symbols cover the characters you cannot find on a normal keyboard: ∞, √, ±, ≠, ≤, ≥, ≈, ×, ÷, ∑, ∫, ∂ and π, along with set and logic notation like ∅, ∈, ∀, ∃, ∴ and ∝. Most come from the Mathematical Operators block (U+2200 to U+22FF), while ±, ×, ÷, °, µ, the superscripts ² and ³ and the fractions ½, ¼ and ¾ are much older Latin-1 characters.",
      "Using the real symbol matters. × (U+00D7) is a proper multiplication sign, while the letter x is not, and screen readers announce them differently. For full equations, an editor like LaTeX is better, but for quick notes, chat answers and spreadsheet labels these copy-and-paste symbols are much faster. Unicode only has superscripts for digits and a handful of letters, so complex exponents are better written in an equation editor.",
    ],
    oneClick: [
      "Tap an operator, relation or fraction to copy it.",
      "Use the search box if you know the name, for example infinity or integral.",
      "Paste the symbol into your homework, sheet or chat.",
    ],
    manual: [
      "Paste symbols into the Test paste box to write an expression, such as x² + y² ≤ r².",
      "Check that superscripts and fractions display clearly in your font.",
      "Select the expression and copy it into your document or message.",
    ],
    tip: "On Windows, hold Alt and type 0177 on the number pad for ±, 0215 for × and 0247 for ÷; on a Mac, Option+= gives ≠ and Option+5 gives ∞.",
    uses: [
      { title: "Homework and notes", text: "Write formulas in Google Docs, OneNote or a chat with classmates." },
      { title: "Spreadsheets", text: "Label columns with ≥ or ≤ thresholds and ± tolerances." },
      { title: "Science posts", text: "Explain concepts with ∞, ∑ and ∂ on social media." },
      { title: "Recipes and measurements", text: "Use ½ and ¼ for quantities and ° for oven temperatures." },
      { title: "Coding comments", text: "Describe complexity or conditions with ≈, ≠ and ∈." },
      { title: "Statistics summaries", text: "Write averages and margins with ≈ and ± in data reports." },
    ],
    faqs: [
      { q: "Should I use × or the letter x for multiplication?", a: "Use ×. It is the correct symbol, aligns properly with numbers and is read as times by screen readers." },
      { q: "Why is µ different from the Greek μ?", a: "µ (U+00B5) is the micro sign used in units, while μ (U+03BC) is the Greek letter mu. They look alike but have separate codes." },
      { q: "Can I write full equations with these symbols?", a: "For simple expressions, yes. For fractions with bars or matrices, use an equation editor or LaTeX. Google Docs has a built-in equation tool under the Insert menu." },
      { q: "Do math symbols work in Google Sheets formulas?", a: "They work as text labels. Formulas still need standard operators such as * and /. For example, a header can say ≥ 50% while the formula underneath uses >=." },
      { q: "Do these symbols display on phones?", a: "Yes. All of them are included in standard Android and iOS fonts." },
    ],
  },

  currency: {
    overview: [
      "This category gathers the money signs people use most: $, €, £, ¥, ₹, ₩, ₿, ¢, ₽, ₺ and ฿. Their histories differ. $ and ¢ have been on keyboards for decades, € joined Unicode in 1998 for the new euro, ₺ (2012), ₽ (2014) and ₿ (2017) are recent additions, and most newer signs live in the Currency Symbols block starting at U+20A0.",
      "Conventions for placing them vary by country. English writes $20 and £20 with the sign first, while many European languages write 20 € with a space and the sign after. When a symbol is shared by several countries, such as $ or ¥, the three-letter ISO code (USD, CAD, JPY, CNY) removes any doubt. Each sign has its own code point, so ₩ for the Korean won, ฿ for the Thai baht and ₺ for the Turkish lira can sit side by side in one price list without special formatting.",
    ],
    oneClick: [
      "Tap a currency sign to copy it to your clipboard.",
      "Look for the right sign by country or by name in the search box.",
      "Paste it next to your amount.",
    ],
    manual: [
      "Paste a sign into the Test paste box and type a price after it, for example € 1.299,00 or $1,299.00.",
      "Check the format matches the country you are writing for.",
      "Copy the formatted price manually and paste it into your invoice or post.",
    ],
    tip: "If your readers are international, write the code with the amount, for example USD 50 or 50 USD, because $ alone is used by more than twenty countries.",
    uses: [
      { title: "Invoices", text: "Price services in the client's currency." },
      { title: "E-commerce listings", text: "Show prices on social shop posts and catalogues." },
      { title: "Finance notes", text: "Track spending in several currencies while travelling." },
      { title: "Crypto posts", text: "Mention ₿ in Bitcoin discussions and price updates." },
      { title: "Classroom lessons", text: "Teach exchange rates with real currency signs." },
      { title: "Price comparisons", text: "Compare subscription prices across regions in a single table." },
    ],
    faqs: [
      { q: "Does € go before or after the number?", a: "Both are correct depending on the language. English usually writes €20, while French, German and Spanish usually write 20 €." },
      { q: "Is ¥ yen or yuan?", a: "Both. The same sign is used for the Japanese yen and the Chinese yuan, so add JPY or CNY when it matters." },
      { q: "Why does ₿ not display on my old computer?", a: "₿ was added to Unicode in 2017. Older fonts do not include it, but updated systems do." },
      { q: "Can I type currency signs without copying?", a: "Some, yes: $ is on most keyboards, and € and £ have keyboard shortcuts. Rarer signs are easier to copy. On phones, long-press the $ key on the symbols keyboard to reveal other currency signs." },
      { q: "Where can I find the rupee keyboard shortcut?", a: "See our Rupee & Currency Symbols page, which lists Windows and Mac shortcuts for ₹ and other signs." },
    ],
  },

  shapes: {
    overview: [
      "Geometric shapes are the building blocks of text-based layouts. Circles ● ○, squares ■ □, triangles ▲ △ ▼ and diamonds ◆ ◇ come from the Geometric Shapes block (U+25A0 to U+25FF), along with ◎ Bullseye and ◊ Lozenge. The everyday bullet • sits in the General Punctuation block instead. Filled and outlined pairs make it easy to show on and off, done and not done.",
      "Because these are text characters, they inherit your font color and size, which keeps them tidy in documents. They are also lightweight: unlike images, they can be copied, searched and edited like any other letter. The block grew out of older character sets for forms, technical documents and text terminals, which is why it also holds half-filled circles like ◐ and shaded squares like ▤. As plain text, shapes survive in emails, PDFs and plain-text files where images might be stripped.",
    ],
    oneClick: [
      "Tap a circle, square, triangle or diamond to copy it.",
      "Pick filled shapes for emphasis and outlined ones for subtle markers.",
      "Paste it into your list, design or message.",
    ],
    manual: [
      "Paste shapes into the Test paste box to draft a progress bar like ●●●○○.",
      "Adjust the number of filled and empty shapes until it is right.",
      "Copy the result manually and paste it into your profile, sheet or slide.",
    ],
    tip: "Pairs like ● and ○ or ■ and □ make instant progress meters and skill ratings that look clean in résumés and portfolios.",
    uses: [
      { title: "Bullet lists", text: "Use • or ◆ for lists where a normal bullet is not available." },
      { title: "Skill ratings", text: "Show language or software skills as ●●●●○ on a résumé." },
      { title: "Wireframes", text: "Sketch interface ideas with □ boxes and ▲ toggles in plain text." },
      { title: "Map legends", text: "Mark locations with ▲ for peaks or ● for cities." },
      { title: "Social bios", text: "Separate details with ◇ or ▪ for a modern look." },
      { title: "Plain-text checklists", text: "Mark tasks with □ and ■ when an app has no checkbox feature." },
    ],
    faqs: [
      { q: "What is the difference between • and ●?", a: "• is the small bullet used in lists. ● is a larger black circle from the Geometric Shapes block." },
      { q: "Why does ◊ look like a diamond?", a: "◊ is the lozenge, a narrow diamond shape used in some fonts and logic notation." },
      { q: "Do shapes display at the same size on every device?", a: "Mostly, but size depends on the font. Some fonts draw ● slightly larger than ○." },
      { q: "Can I color these shapes?", a: "Yes. Because they are text, you can change their color in any editor that lets you color text. In Google Docs or Word, select the shape and pick a font color as you would for a letter." },
      { q: "Are geometric shapes good for accessibility?", a: "Use them as decoration alongside words. Screen readers may announce their names, so avoid long rows of them." },
    ],
  },

  music: {
    overview: [
      "These seven music symbols come from the Miscellaneous Symbols block (U+2669 to U+266F): the quarter note ♩, eighth note ♪, beamed eighth notes ♫, beamed sixteenth notes ♬, and the accidentals ♭ flat, ♮ natural and ♯ sharp. They cover what most people need for chord names, playlists and song captions.",
      "Note that ♯ is not the same character as the hash sign #. Writing C♯ with the real sharp sign is correct musically and reads better. Unicode also has a full Musical Symbols block with clefs such as 𝄞, but those need special fonts and often appear as boxes, which is why this set focuses on the reliable basics. The beamed notes ♫ and ♬ show notes joined by a bar, as quick notes are grouped in sheet music, and ♮ cancels an earlier sharp or flat. With all three accidentals you can describe any key in plain text, such as a song in B♭ that shifts to B♮.",
    ],
    oneClick: [
      "Tap a note or accidental to copy it.",
      "Choose ♪ or ♫ for decoration, or ♭ and ♯ for chord names.",
      "Paste it into your caption, chord sheet or message.",
    ],
    manual: [
      "Paste symbols into the Test paste box to write chords like F♯m or B♭7.",
      "Check that the sharp and flat signs are readable in your font.",
      "Copy the chord line and paste it into your lyrics or practice notes.",
    ],
    tip: "Write sharps and flats with ♯ and ♭ rather than # and b in printed chord charts; musicians read them faster and they line up better.",
    uses: [
      { title: "Chord sheets", text: "Write keys and chords correctly, such as E♭ major." },
      { title: "Lyrics posts", text: "Frame quoted lyrics with ♪ on Instagram or WhatsApp status." },
      { title: "Playlist names", text: "Add ♫ to Spotify or YouTube playlist titles." },
      { title: "Music lessons", text: "Explain accidentals in teaching notes." },
      { title: "Karaoke nights", text: "Invite friends with a ♬ in the message." },
      { title: "Podcast show notes", text: "Mark music breaks or song credits with ♪." },
    ],
    faqs: [
      { q: "Is ♯ the same as #?", a: "No. ♯ (U+266F) is the music sharp sign, while # is the number sign. They look similar but are different characters." },
      { q: "Can I copy a treble clef?", a: "𝄞 exists in Unicode, but many devices lack a font for it, so it often shows as a box. It is not included here for that reason." },
      { q: "Do music notes display on phones?", a: "Yes. These seven symbols are in standard fonts on Android, iOS, Windows and macOS. They have been in Unicode since version 1.1." },
      { q: "Which symbol should I use in a song caption?", a: "♪ and ♫ are the most recognisable. Place one at the start and end of a quoted lyric." },
      { q: "Can I use these in Spotify playlist names?", a: "Yes. Spotify accepts Unicode symbols in playlist names and descriptions." },
    ],
  },

  weather: {
    overview: [
      "Weather symbols include the sun ☀, cloud ☁, umbrella ☂, snowman ☃ and comet ☄, which have been in the Miscellaneous Symbols block since Unicode 1.1, plus ⛅ Sun Behind Cloud, ⚡ Lightning and the moons ☽ and ☾. They are compact, so a whole forecast fits in a single line.",
      "Several have both a text and an emoji style. ☀ copied on its own often appears as a flat black sun, while ☀️, with the emoji variation selector, appears as a yellow one. This category lists the text versions, which match your font and look consistent in documents and minimal designs. Rainy and snowy cousins live elsewhere in Unicode, such as ☔ Umbrella with Rain Drops and ⛄ Snowman Without Snow, which display as emoji by default. Text weather symbols give tables and calendars a calm, newspaper-style look, while colored emoji suit playful posts.",
    ],
    oneClick: [
      "Tap a weather symbol to copy it.",
      "Choose the condition you need, from ☀ to ☃.",
      "Paste it into your forecast, caption or message.",
    ],
    manual: [
      "Paste symbols into the Test paste box to write a forecast such as Mon ☀ Tue ⛅ Wed ☂.",
      "See whether your device shows them as text or as colored emoji.",
      "Copy the forecast line and share it.",
    ],
    tip: "For a consistent black-and-white look in documents, use these text symbols. For bright color in chats, use the weather emoji in the Travel & Places emoji group.",
    uses: [
      { title: "Forecast updates", text: "Post the week's weather in a family or office group." },
      { title: "Travel plans", text: "Note expected weather beside each day of a trip." },
      { title: "Minimal bios", text: "Use ☾ or ☀ as a calm accent in a profile." },
      { title: "School projects", text: "Label weather charts and diaries." },
      { title: "Event notices", text: "Warn guests to bring an umbrella ☂." },
      { title: "Garden logs", text: "Record sunny ☀ and rainy ☂ days to plan watering." },
    ],
    faqs: [
      { q: "Why is my sun black and white?", a: "You copied the text version ☀. Copy ☀️ from the emoji group for the colored sun." },
      { q: "What is the difference between ☽ and ☾?", a: "☽ is the first quarter moon and ☾ the last quarter moon; they face opposite directions." },
      { q: "Will these symbols display on old phones?", a: "Yes. Most have been in Unicode since its early versions and are widely supported. Because they are text, they also work in plain-text emails and SMS." },
      { q: "Is ⚡ only for weather?", a: "No. It is also used for speed, energy, electricity and excitement. Brands use it to suggest fast delivery or quick charging." },
      { q: "Can I put weather symbols in a spreadsheet?", a: "Yes. Paste them into cells to create a simple visual forecast. Put one symbol per day in a row of cells next to the temperature." },
    ],
  },

  technical: {
    overview: [
      "Technical symbols are the professional punctuation that keyboards leave out: © copyright, ® registered, ™ trademark, … ellipsis, — em dash, – en dash, ¶ pilcrow, § section sign, † dagger, № numero sign and ‽ interrobang, together with check and cross marks. Each has a precise job. ™ marks an unregistered trademark, while ® is reserved for registered ones.",
      "Typographers distinguish the dashes: the en dash – joins ranges like 2020–2024, and the em dash — sets off a thought. The pilcrow ¶ marks paragraphs, § refers to sections of laws, and † marks footnotes or a date of death. The interrobang ‽, combining ? and !, was invented in 1962 by advertising executive Martin Speckter. Getting these right makes writing look professional: a real ellipsis … is a single character that stays together at the end of a line, and № is widely used for numbering documents in Russian and other languages.",
    ],
    oneClick: [
      "Tap a symbol to copy it.",
      "Choose the exact mark you need, for example © for a footer or – for a range.",
      "Paste it into your document, website or post.",
    ],
    manual: [
      "Paste the symbol into the Test paste box with its text, for example © 2026 Your Name.",
      "Check spacing around dashes and marks before you copy.",
      "Copy the finished line manually and paste it into your footer or document.",
    ],
    tip: "On a Mac, Option+G types ©, Option+R types ®, Option+2 types ™ and Option+Shift+Hyphen types an em dash, so you only need to copy the rarer marks.",
    uses: [
      { title: "Website footers", text: "Add © with the year and your name." },
      { title: "Brand names", text: "Mark products with ™ or ® where appropriate." },
      { title: "Legal documents", text: "Reference clauses with § and paragraphs with ¶." },
      { title: "Academic writing", text: "Use † for footnotes and – for page ranges." },
      { title: "Professional writing", text: "Replace double hyphens with a real em dash." },
      { title: "Invoices and forms", text: "Number documents with №, as in Invoice № 1042." },
    ],
    faqs: [
      { q: "When should I use ™ instead of ®?", a: "Use ™ for any brand you claim as a trademark. Use ® only once the trademark is officially registered." },
      { q: "What is the difference between – and —?", a: "The en dash – is used for ranges such as 9–5. The longer em dash — separates a phrase from the rest of a sentence." },
      { q: "How do I type © on Windows?", a: "Hold Alt and type 0169 on the number pad, or copy it from this page. In Word, typing (c) also turns into © automatically through AutoCorrect." },
      { q: "What does ¶ mean?", a: "The pilcrow marks the start of a paragraph. Word processors also use it to show hidden formatting. In Word, the ¶ button on the Home tab shows or hides these marks." },
      { q: "Is ‽ a real punctuation mark?", a: "Yes, though it is rare. It combines a question mark and an exclamation mark for surprised questions. Most fonts include it, though it is mainly used in playful writing." },
    ],
  },

  greek: {
    overview: [
      "Greek letters are used far beyond Greece. This set includes common capital and small forms such as Α α, Β β, Γ γ, Δ δ, Θ θ, Λ λ, Π π, Σ σ, Φ φ and Ω ω, all from the Greek and Coptic block (U+0370 to U+03FF). In science they are everywhere: Δ for change, Σ for a sum, λ for wavelength, θ for an angle and π for the circle constant.",
      "Some lookalikes are separate characters. Ω the letter omega has a twin, the ohm sign, and μ the letter mu has a twin, the micro sign µ. Search engines and screen readers treat them differently, so copy the letter version for Greek words and names, and the dedicated sign for units.",
    ],
    oneClick: [
      "Tap a Greek letter to copy it.",
      "Choose capital or small forms as shown in the table.",
      "Paste the letter into your notes, formula or design.",
    ],
    manual: [
      "Paste letters into the Test paste box to write a term like ΔT or λ = 500 nm.",
      "Confirm you have the right case, since Σ and σ mean different things.",
      "Copy the line and paste it into your document.",
    ],
    tip: "Avoid using Σ as a stylish E or Λ as an A in names. To Greek readers and screen readers, they are different letters and the word becomes hard to read.",
    uses: [
      { title: "Science and maths", text: "Write formulas and units in reports and homework." },
      { title: "Fraternities and sororities", text: "Spell chapter names like ΑΒΓ in posts and merchandise." },
      { title: "Engineering", text: "Label resistance in Ω and angles in θ." },
      { title: "Language learning", text: "Practise the Greek alphabet with real letters." },
      { title: "Design", text: "Use α or Ω as logos or symbols of beginnings and endings." },
    ],
    faqs: [
      { q: "Are these the same letters used in Greece?", a: "Yes. They are the standard Greek alphabet characters used for the Greek language." },
      { q: "Why does this set not include every letter?", a: "It focuses on the letters most used in science and design. Others, such as Ξ or ψ, can be found by searching." },
      { q: "What is the difference between μ and µ?", a: "μ is the Greek letter mu. µ is the micro sign used for units like µm. They look the same but have different codes." },
      { q: "Can I type Greek letters on Windows?", a: "Yes, by adding a Greek keyboard layout in Settings, or by copying them from this page. On a Mac, add the Greek input source in Keyboard settings." },
      { q: "Is π here the same as the math pi?", a: "Yes. The Greek letter π is the standard character for the constant pi. Use it in formulas such as the area of a circle, πr²." },
    ],
  },

  miscellaneous: {
    overview: [
      "Miscellaneous Symbols collects well-known signs that do not fit elsewhere: ☮ peace, ☯ yin yang, ☠ skull and crossbones, ☢ radioactive, ☣ biohazard, ☤ caduceus, ♻ recycling, ⚜ fleur-de-lis and ⚓ anchor, everyday icons like ✂ scissors, ✏ pencil, ☎ telephone and ✉ envelope, and religious symbols such as ✝, ✡ and ☪. Many date back to printers' ornament fonts like Zapf Dingbats.",
      "Some carry history. The peace symbol ☮ was designed in 1958 for the British nuclear disarmament movement. The caduceus ☤, two snakes on a winged staff, is often used for medicine, though the traditional medical symbol is the single-snake Rod of Asclepius ⚕. The recycling sign ♻ is based on the universal recycling logo designed by Gary Anderson in 1970, and the fleur-de-lis ⚜ is a heraldic emblem linked with French royalty, New Orleans and Scouting.",
    ],
    oneClick: [
      "Tap any sign or icon to copy it.",
      "Pick symbols by meaning, from ♻ for recycling to ☢ for warnings.",
      "Paste it into your label, note or post.",
    ],
    manual: [
      "Paste a symbol into the Test paste box with a label, for example ♻ Please recycle.",
      "Check that your device shows it as a text symbol rather than a colored emoji.",
      "Copy the line and use it on your sign, sheet or message.",
    ],
    tip: "Hazard symbols ☢ and ☣ have serious meanings in labs and workplaces. Use them as decoration with care, and never on real safety signage without the official design.",
    uses: [
      { title: "Labels and signs", text: "Recycling bins, storage boxes and printouts." },
      { title: "Contact details", text: "Mark phone ☎ and email ✉ lines in signatures." },
      { title: "Craft and DIY", text: "Show cut lines with ✂ on printable templates." },
      { title: "Nautical themes", text: "Use ⚓ in bios, invitations or boat names." },
      { title: "Peace and causes", text: "Share ☮ or ☯ in posts about harmony." },
      { title: "Scouting and heraldry", text: "Use ⚜ in troop newsletters or family crest designs." },
    ],
    faqs: [
      { q: "Is ☤ the correct medical symbol?", a: "Not strictly. ☤ is the caduceus, linked with commerce. The traditional symbol of medicine is the Rod of Asclepius ⚕. The caduceus still appears on many medical signs in the United States." },
      { q: "Why do ✂ and ✉ look like emoji on my phone?", a: "Some phones display these characters in emoji style. The copied character is the same; only its appearance changes." },
      { q: "Where did these symbols come from?", a: "Many were added to Unicode from older printer fonts, such as Zapf Dingbats, so that documents could exchange them as text." },
      { q: "Can I use ♻ on product packaging?", a: "You can use the character in designs, but official recycling labels follow specific national rules. Check local regulations before printing it on goods for sale." },
      { q: "Do these symbols work on every platform?", a: "Yes. They are part of long-established Unicode blocks supported by all modern systems. A few, such as ☎ and ✉, may appear as emoji on phones." },
    ],
  },
};
