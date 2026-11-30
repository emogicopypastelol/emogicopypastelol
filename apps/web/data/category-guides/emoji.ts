import type { PageGuide } from "@/data/seo-pages/types";

/** Guides for /emoji/[category] (first page only). Keys are emoji category slugs. */
export const emojiCategoryGuides: Record<string, PageGuide> = {
  "smileys-emotion": {
    overview: [
      "Smileys & Emotion is the group most people reach for first: yellow faces that laugh, cry, wink, blush or roll their eyes, plus cat faces, the three wise monkeys and emotional symbols such as hearts, 💯 and 💢. Unicode files hearts here rather than under Symbols because they express feeling. 😂 Face with Tears of Joy became so common that Oxford Dictionaries named it its Word of the Year in 2015.",
      "Every face is a standard Unicode character, so the emoji you copy is the same everywhere; only the artwork changes between Apple, Google, Samsung and Microsoft. Newer additions such as 🫨 Shaking Face (Emoji 15.0) or 🫡 Saluting Face (Emoji 14.0) need an up-to-date phone, while classics like 😀 work on almost any device.",
    ],
    oneClick: [
      "Tap any face in the grid. It is copied at once, a Copied message appears, and it is saved to Recently copied for next time.",
      "Looking for something specific? Type a feeling such as laugh or tired into the search box at the top.",
      "Paste the emoji into your chat, post, comment or document.",
    ],
    manual: [
      "Paste one or more faces into the Test paste box under the grid to see how your device draws them.",
      "Build a reaction there, for example 😂😂🙈, then select it and copy it in one go.",
      "Click an emoji's name in the table to open its own page, with its code points, HTML code and the year it was added.",
    ],
    tip: "The same face can carry a different tone on different phones. 🙂 looks friendly to some people and passive-aggressive to others, so pick 😊 when you want to sound unmistakably warm.",
    uses: [
      { title: "Everyday chat", text: "React quickly in WhatsApp, Messenger or iMessage without typing a reply." },
      { title: "Social captions", text: "Set the mood of an Instagram or TikTok caption with one well-chosen face." },
      { title: "Work messages", text: "Soften feedback in Slack or Teams with 🙂 or 🙏." },
      { title: "Customer replies", text: "Add warmth to support emails and comment replies." },
      { title: "Digital journals", text: "Log your daily mood in a notes app with a single face." },
    ],
    faqs: [
      { q: "Why does an emoji look different on my friend's phone?", a: "Each company draws its own emoji artwork. The character is identical, but Apple, Google, Samsung and Microsoft designs differ in color and expression." },
      { q: "Why do I see a box or question mark instead of a face?", a: "Your device is missing that emoji's font, usually because it was added after your operating system was released. A system update normally fixes it." },
      { q: "Can I use these faces on a PC?", a: "Yes. Windows and macOS both show color emoji. On Windows you can also press Win + . to open the built-in emoji panel." },
      { q: "Why are hearts in Smileys & Emotion?", a: "Unicode groups emoji by meaning. Hearts express emotion, so they sit alongside the faces rather than in the Symbols group." },
      { q: "Does copying emoji cost anything?", a: "No. Every emoji on this site is free to copy, with no account or app required." },
    ],
  },

  "people-body": {
    overview: [
      "People & Body is the largest emoji group on the site, with 385 characters covering hand gestures, body parts, people of every age, professions, fantasy figures, activities and families. Many of these are not single characters but sequences. 🧑‍⚕️ Health Worker, for example, is a person and a medical symbol glued together by an invisible Zero Width Joiner (U+200D), which tells your device to draw one combined picture.",
      "Most human emoji also accept skin tone modifiers, five shades based on the Fitzpatrick scale used in dermatology. The grid shows the default yellow version; the skin tone selector in the homepage picker applies your preferred tone before copying. Gender-neutral versions, such as 🧑 Person, sit alongside the man and woman forms.",
    ],
    oneClick: [
      "Tap a gesture, person or family in the grid to copy it, and look for the Copied confirmation.",
      "Search for an action or job, such as wave, cook or doctor, to jump straight to it.",
      "Paste it into your message, post or document.",
    ],
    manual: [
      "Paste the copied emoji into the Test paste box to check your device draws it as one picture rather than separate parts.",
      "Use the table below the grid to open an emoji's page and see every code point in its sequence.",
      "Select the emoji in the test box, copy it, and paste it where you need it.",
    ],
    tip: "If 👨‍👩‍👧 shows up as three separate people, your app does not support that combination yet. The recipient may still see a single family emoji.",
    uses: [
      { title: "Gestures in chat", text: "👋 to say hello, 🙏 for thanks and 👍 to agree, faster than typing." },
      { title: "Job and hobby bios", text: "Show what you do with 🧑‍💻, 👩‍🍳 or 🧑‍🎨 in a social profile." },
      { title: "Family announcements", text: "Share news with family and couple emoji in group chats." },
      { title: "Inclusive designs", text: "Choose skin tones and gender-neutral people that represent your audience." },
      { title: "Fitness tracking", text: "Mark workouts in a planner with 🏃, 🧗 or 🏊." },
    ],
    faqs: [
      { q: "How do I change the skin tone of an emoji?", a: "Use the skin tone selector in the homepage emoji picker, or long-press the emoji on your phone keyboard to choose a tone." },
      { q: "Why does a family emoji split into separate people?", a: "Family and profession emoji are sequences joined by invisible characters. If an app does not recognise the combination, it shows each part on its own." },
      { q: "Do people emoji work on Android and iPhone?", a: "Yes. Both support skin tones and joined sequences, though very new combinations need recent software." },
      { q: "What is the difference between 🧑, 👨 and 👩?", a: "🧑 is the gender-neutral Person, while 👨 and 👩 are Man and Woman. Many professions come in all three forms." },
      { q: "Is anything sent to your server when I copy?", a: "No. Copying happens in your browser, and recently copied emoji are stored only on your device." },
    ],
  },

  "animals-nature": {
    overview: [
      "Animals & Nature brings together mammals, birds, reptiles, sea creatures, insects, flowers, trees and plants, 158 characters in all. The group has grown steadily: early sets focused on pets and farm animals, while recent versions added species like 🫏 Donkey (Emoji 15.0) and plants such as 🪷 Lotus (Emoji 14.0), which carries deep meaning in Indian and Buddhist culture.",
      "Some animals are clever combinations. 🐈‍⬛ Black Cat is a cat followed by a black square, joined with a Zero Width Joiner, and 🐕‍🦺 Service Dog joins a dog and a safety vest. On older devices these can appear as two emoji side by side, which is a useful clue that the joined version is not supported yet.",
    ],
    oneClick: [
      "Tap an animal or plant to copy it; a Copied message confirms it.",
      "Use the search box at the top to find a creature quickly, for example owl or cactus.",
      "Paste it into your caption, chat or notes.",
    ],
    manual: [
      "Paste a few animals into the Test paste box to compose a scene such as 🌵🦎☀️.",
      "Check that joined emoji like 🐈‍⬛ display as one picture on your device.",
      "Select your finished line and copy it manually, or open an emoji's page from the table for its Unicode details.",
    ],
    tip: "Pair one animal with a plant or weather emoji to set a scene, such as 🐝🌻 for spring or 🐧❄️ for winter, rather than stacking many animals.",
    uses: [
      { title: "Pet accounts", text: "Give a cat or dog Instagram account a signature emoji." },
      { title: "Nature photography", text: "Tag captions for hikes, gardens and wildlife shots." },
      { title: "School projects", text: "Illustrate biology notes and presentations on habitats." },
      { title: "Gardening logs", text: "Track plants and flowering times with 🌱 🌷 🌻." },
      { title: "Kids' messages", text: "Playful animal emoji keep chats with children fun and simple." },
    ],
    faqs: [
      { q: "Why does the black cat show as a cat and a square?", a: "🐈‍⬛ is a joined sequence. Devices that do not support it yet show the cat and black square separately." },
      { q: "Are new animals available on my phone?", a: "It depends on your software. Recent additions need a recent version of Android or iOS to display." },
      { q: "Do animal emoji look the same on all platforms?", a: "No. Each company draws its own artwork, so the same animal may face a different direction or have a different color." },
      { q: "Can I use animal emoji in a business logo?", a: "The characters are free to use, but each platform's artwork is copyrighted. For logos, commission your own design." },
      { q: "How many animal and nature emoji are there here?", a: "This category lists 158, and you can browse them all on this page and the pages that follow." },
    ],
  },

  "food-drink": {
    overview: [
      "Food & Drink covers 130 emoji, from fruit and vegetables to prepared meals, dishes from around the world, sweets, drinks and tableware. Unicode organises them into subgroups, so 🍇 grapes sit with other fruits and 🍱 bento with Asian food. The collection reflects global cuisine, with 🧆 falafel, 🥮 moon cake and the recent 🫛 pea pod (Emoji 15.0).",
      "Food emoji are among the most practical: they make menus, recipes and grocery lists easier to scan at a glance. Because they are text, they can be searched, copied into spreadsheets and read aloud by screen readers using their official names. Emoji also help across languages: a tourist who cannot read a menu still understands 🐟, 🐔 or 🥩 next to a dish, which is why many cafés use them on chalkboards and delivery apps.",
    ],
    oneClick: [
      "Tap any dish, fruit or drink to copy it to your clipboard.",
      "Search for an ingredient like garlic or a meal like pizza in the box at the top.",
      "Paste it into your recipe, menu or message.",
    ],
    manual: [
      "Paste several items into the Test paste box to build a shopping list such as 🥚🥛🍞.",
      "Edit the list in the box, adding words beside each emoji.",
      "Select the list, copy it manually and paste it into your notes or chat.",
    ],
    tip: "Screen readers announce emoji by name, so a menu that says 🌶️ will be read as hot pepper. Use food emoji as labels next to words, not as replacements for them.",
    uses: [
      { title: "Restaurant menus", text: "Mark spicy 🌶️ or vegetarian 🥗 dishes on social menus." },
      { title: "Recipe blogs", text: "List ingredients with matching emoji for quick scanning." },
      { title: "Grocery lists", text: "Turn a shared WhatsApp list into a visual checklist." },
      { title: "Diet tracking", text: "Log meals in a fitness or nutrition app." },
      { title: "Party invites", text: "Announce a potluck or birthday cake 🎂 in style." },
      { title: "Dietary labels", text: "Flag allergens or diet types, such as 🥜 for nuts or 🌱 for vegan options." },
    ],
    faqs: [
      { q: "Why is my food emoji a different color on another phone?", a: "Food artwork varies by platform. The character is the same, but each company decides how it looks." },
      { q: "Can I use food emoji in Excel or Google Sheets?", a: "Yes. Paste them into any cell. They display in color on most modern systems." },
      { q: "Which food emoji are the newest?", a: "Emoji 15.0 added items like 🫛 pea pod and 🫚 ginger root. They need recent software to display." },
      { q: "Do food emoji have hidden meanings?", a: "Some are used as slang online. When writing for work or customers, stick to the literal meaning. Context matters, so think twice before sending fruit or vegetables to people you do not know well." },
      { q: "Can I copy several food emoji at once?", a: "Yes. Paste them one by one into the test box, then copy the whole line together." },
    ],
  },

  "travel-places": {
    overview: [
      "Travel & Places is a broad group of 218 emoji: globes and maps, mountains and beaches, buildings, transport on land, sea and air, clocks, and sky and weather. It is the group that includes 🛺 Auto Rickshaw, added in Emoji 12.0, alongside trains, ships and rockets. It also holds 24 clock faces, one for every hour and half hour on a 12-hour dial.",
      "Weather and sky emoji such as 🌩️, 🌠 and 🌚 live here too, because Unicode treats the sky as a place. Some of these characters, like ⚡ and ☁️, exist in both text and emoji form; a hidden variation selector decides whether your device draws a plain symbol or a colored picture. Map emoji like 🗺️ and 🧭 open the group, followed by landscapes, then buildings from 🏠 houses to 🕌 places of worship, so browsing in order feels like moving from the map down to the street.",
    ],
    oneClick: [
      "Tap a vehicle, landmark, clock or weather emoji to copy it immediately.",
      "Search for a place type such as beach, train or hotel.",
      "Paste it into your itinerary, post or chat.",
    ],
    manual: [
      "Paste emoji into the Test paste box to sketch a route, for example 🏠 ✈️ 🏝️.",
      "Add times and places as text around them inside the box.",
      "Copy the finished itinerary from the box and share it.",
    ],
    tip: "Clock emoji make quick, language-free time markers: 🕗 for 8 o'clock or 🕣 for 8:30. They are handy in event posts shared with international friends.",
    uses: [
      { title: "Trip itineraries", text: "Lay out flights, stays and day trips in a shared note." },
      { title: "Commute updates", text: "Tell your group you are on the 🚆 or stuck in 🚗 traffic." },
      { title: "Travel captions", text: "Tag mountains, beaches and cities in photo captions." },
      { title: "Event schedules", text: "Mark start times with clock emoji in invitations." },
      { title: "Weather chat", text: "Share the forecast with ☀️, 🌧️ or ⛈️." },
      { title: "Delivery updates", text: "Let customers know an order is on the way with 🛵 or 🚚." },
    ],
    faqs: [
      { q: "Why do some weather symbols appear black and white?", a: "Some characters, such as ☁, have both a text and an emoji style. Copy the version with the emoji style to get color." },
      { q: "Is there a flag in Travel & Places?", a: "No. Flags have their own group. Travel & Places covers transport, buildings, geography, time and sky." },
      { q: "Do these emoji show on Windows?", a: "Yes. Windows 10 and 11 include color versions of these emoji through the Segoe UI Emoji font." },
      { q: "Can I find a specific landmark?", a: "A few famous ones exist, such as 🗽 and 🗼, but most buildings are generic. Search the box at the top to check. Others include 🗻 Mount Fuji, 🏯 Japanese Castle and 🕋 Kaaba." },
      { q: "How many clock emoji are there?", a: "There are 24, covering every hour and half hour from 1:00 to 12:30." },
    ],
  },

  activities: {
    overview: [
      "The Activities group gathers 85 emoji for events, celebrations, awards, sports, games and arts and crafts. It includes festival symbols like 🎃, 🎆 and 🧨, medals 🥇🥈🥉, balls for nearly every major sport, and games from 🎲 dice to ♟️ chess and 🀄 mahjong. Even 🎀 Ribbon and 🎫 Ticket live here, because they relate to events.",
      "The four card suits ♠️ ♥️ ♦️ ♣️ are an interesting case: they existed as text symbols long before emoji, and the emoji versions are the same characters with an added presentation selector. Newer additions such as 🪩 Mirror Ball and 🪁 Kite show how the group keeps up with modern hobbies. The group is arranged into five subgroups (events, award medals, sports, games, and arts and crafts), which is also the order you see in the grid. Sports fans will find dedicated emoji for cricket 🏏, field hockey 🏑, badminton 🏸, table tennis 🏓 and many more.",
    ],
    oneClick: [
      "Tap a sport, game or celebration emoji to copy it.",
      "Search for an event like birthday or a sport like cricket.",
      "Paste it into your invite, score update or post.",
    ],
    manual: [
      "Paste emoji into the Test paste box to build a match update such as 🏏 India 287/6.",
      "Edit the text around the emoji in the box until it reads right.",
      "Select the whole message, copy it and post it.",
    ],
    tip: "Medal emoji make quick leaderboards: list names with 🥇, 🥈 and 🥉 for a competition, quiz or fantasy league result.",
    uses: [
      { title: "Match updates", text: "Share live scores for cricket, football or basketball." },
      { title: "Festival greetings", text: "Diwali 🪔🧨, Halloween 🎃 and New Year 🎆 wishes." },
      { title: "Game nights", text: "Invite friends with 🎲, 🃏 or 🎮." },
      { title: "Leaderboards", text: "Rank winners in group chats or office contests." },
      { title: "Hobby profiles", text: "Show you paint 🎨, knit 🧶 or fish 🎣." },
      { title: "Craft projects", text: "Tag sewing and embroidery posts with 🧵 or 🪡." },
    ],
    faqs: [
      { q: "Why are 🎀 and 🎫 listed under Activities?", a: "Unicode files them with events and celebrations, next to party and festival items, because they relate to outings and occasions." },
      { q: "Do sports emoji work in Instagram bios?", a: "Yes. Instagram supports all standard emoji in bios, captions and comments. A single sport emoji next to your team or club name is a quick way to show your passion." },
      { q: "What is the difference between ♥ and ♥️?", a: "♥ is the text card suit, which follows your font color. ♥️ adds a selector that asks for the red emoji style." },
      { q: "Why does 🪩 show a box?", a: "Mirror Ball was added in Emoji 14.0 in 2021. Older devices lack it until they update." },
      { q: "Can I use these in a sports club newsletter?", a: "Yes. Emoji characters are free to use in any newsletter, poster or website. Pair them with words so readers using screen readers still get the full message." },
    ],
  },

  objects: {
    overview: [
      "Objects is a catch-all for 262 everyday things: clothing, sound and music, phones and computers, lights and film, books and paper, money, mail, office supplies, tools, science and medical gear, and household items. Unicode divides it into tidy subgroups, so 📏 Straight Ruler sits with office items and 🔬 Microscope with science.",
      "Several objects have both text and emoji forms. ⌨️ Keyboard and ✂️ Scissors, for example, began as plain symbols and gained a color style later; the emoji version includes the variation selector U+FE0F. That is why the same object can look flat in one app and colorful in another. Newer entries reflect modern life, such as 🪫 Low Battery and 🪪 Identification Card, and searching by what an object is for, like charge or ID, is often faster than scrolling.",
    ],
    oneClick: [
      "Tap any object to copy it right away.",
      "Search by name, such as laptop, key or pill, to find it quickly.",
      "Paste it into your document, message or to-do list.",
    ],
    manual: [
      "Paste objects into the Test paste box to label a checklist, for example 📚 Revise, 💻 Submit.",
      "Check that each object displays in color; if not, open its page from the table for the full code.",
      "Copy the finished checklist from the box.",
    ],
    tip: "Objects make excellent visual labels in productivity apps. A single icon at the start of each line, like 📅 meetings or 🧾 bills, makes lists easier to scan.",
    uses: [
      { title: "Task lists", text: "Label to-dos in Notion, Todoist or Google Keep." },
      { title: "Product listings", text: "Highlight features like 🔋 battery or 📦 delivery in shop posts." },
      { title: "Study notes", text: "Mark subjects with 📐, 🧪 or 📖." },
      { title: "Email subject lines", text: "Add 📎 for attachments or 📅 for invites, sparingly." },
      { title: "Home organisation", text: "Label pantry or storage inventories in a shared note." },
      { title: "Shop opening hours", text: "Show 🔓 open and 🔒 closed in a social post or pinned message." },
    ],
    faqs: [
      { q: "Why is my scissors emoji black and white?", a: "You may have copied the text version. Copy ✂️ with its emoji selector to get the color style. The table below the grid lists every code point, so you can see which entries include U+FE0F." },
      { q: "Can I use emoji in email subject lines?", a: "Most email apps display them, but use one at most so the subject still reads well and avoids spam filters." },
      { q: "Do object emoji display on older phones?", a: "Classic objects do. Newer ones such as 🪫 Low Battery need more recent software." },
      { q: "Is 💵 the only money emoji?", a: "No. Objects also includes 💴 💶 💷 banknotes, 💰 money bag and 🪙 coin. There is also 💳 for card payments and 🧾 for receipts." },
      { q: "How do I insert an object emoji on a Mac?", a: "Press Ctrl+Cmd+Space to open the Character Viewer, or copy it from this page with one click." },
    ],
  },

  symbols: {
    overview: [
      "The Symbols emoji group is full of signs rather than pictures: transport and warning signs, arrows, religious and zodiac symbols, audio and video controls, gender signs, math operators, punctuation, currency, keycaps, Japanese buttons and colored geometric shapes. 223 of them are listed here. The twelve zodiac signs ♈ to ♓ appear alongside ⛎ Ophiuchus.",
      "Keycaps are a good example of how emoji are built. 1️⃣ is three characters: the digit 1, the variation selector U+FE0F and the combining enclosing keycap U+20E3. The colored circles and squares 🟠🟨, added in Emoji 12.0, are popular for status labels because they look the same size on every platform. Many signs began as text characters long before emoji existed, such as ♻ and ⚠, and gained a color style when they joined the emoji sets.",
    ],
    oneClick: [
      "Tap any sign, arrow, keycap or shape to copy it.",
      "Search for a meaning such as warning, recycle or play.",
      "Paste the symbol into your post, label or message.",
    ],
    manual: [
      "Paste symbols into the Test paste box to build a status line like 🟢 Online 🔴 Busy.",
      "Make sure keycaps and buttons display in color rather than as plain letters.",
      "Copy the line manually and use it in your app or document.",
    ],
    tip: "Colored circles 🟢🟡🔴 are a simple, color-coded status system for project trackers, attendance lists or traffic-light ratings.",
    uses: [
      { title: "Status indicators", text: "Show availability or progress with 🟢 🟡 🔴." },
      { title: "Numbered steps", text: "Use keycaps 1️⃣ 2️⃣ 3️⃣ for instructions in posts." },
      { title: "Horoscope posts", text: "Tag zodiac signs ♈ to ♓ in astrology content." },
      { title: "Warnings", text: "Flag important notes with ⚠️ or ⛔." },
      { title: "Media controls", text: "Write ▶️ and ⏸️ instructions for video tutorials." },
      { title: "Venue information", text: "Point to ♿, 🚻 or 🅿️ in event and venue details." },
    ],
    faqs: [
      { q: "Why does 1️⃣ show as a plain 1 in some apps?", a: "The app does not support the keycap sequence and drops the enclosing keycap. The text still contains all three characters." },
      { q: "What is the difference between this group and the Symbols page?", a: "This group contains emoji, which usually display in color. The Symbols section of the site lists text symbols that follow your font color." },
      { q: "Are zodiac emoji supported everywhere?", a: "Yes. They have been part of emoji since the first sets and work on every current device. They suit astrology apps, horoscope posts and birthday messages alike." },
      { q: "Why do the colored squares look the same size everywhere?", a: "They were designed as emoji from the start, so every platform draws them at full emoji size." },
      { q: "Can I use these symbols in commercial posts?", a: "Yes. The characters are free to use in any personal or business content." },
    ],
  },

  flags: {
    overview: [
      "The Flags group contains 269 emoji: 258 country and region flags, the flags of England, Scotland and Wales, and eight others such as 🏁 Chequered Flag, 🏳️‍🌈 Rainbow Flag and 🏴‍☠️ Pirate Flag. A country flag is not a single character. It is two regional indicator letters matching the country's ISO code, so 🇮🇳 is the letters I and N, which compatible devices draw as the flag.",
      "Windows does not draw flag emoji, so on many PCs those two letters appear instead of a flag. To make sure everyone sees real flags here, this site shows them using open-source Twemoji images, while the character you copy remains the standard Unicode sequence.",
    ],
    oneClick: [
      "Tap a flag to copy its two-letter sequence, which turns into the flag on supported devices.",
      "Type a country name, such as Brazil, into the search box to find it.",
      "Paste the flag into your post, bio or chat.",
    ],
    manual: [
      "Paste the flag into the Test paste box: if you see two letters, your device lacks flag emoji but the copy still worked.",
      "Add the country name beside the flag inside the box so the meaning is clear to Windows users.",
      "Copy the flag and name together and paste them where you need them.",
    ],
    tip: "When writing for a mixed audience, put the country name next to the flag, as in 🇯🇵 Japan, so Windows users who see letters still understand.",
    uses: [
      { title: "Sports fandom", text: "Cheer for national teams during the World Cup or Olympics." },
      { title: "Travel posts", text: "Mark the countries you have visited in captions or bios." },
      { title: "Language labels", text: "Tag language options in a menu or course listing." },
      { title: "Heritage in bios", text: "Show where you are from or where your family comes from." },
      { title: "Pride and causes", text: "Use 🏳️‍🌈 or 🏳️‍⚧️ to show support." },
    ],
    faqs: [
      { q: "Why do flags show as two letters on Windows?", a: "Windows fonts do not include flag designs, so they display the regional indicator letters instead. Other devices still see the flag." },
      { q: "Is every country's flag available?", a: "Yes. The 258 country and region flags cover every country, plus areas such as 🇪🇺 the European Union and 🇺🇳 the United Nations. England, Scotland and Wales have their own flags too." },
      { q: "Why is there no flag for my state or province?", a: "Unicode supports subdivision flags, but platforms only show England, Scotland and Wales. Others appear as a black flag." },
      { q: "Do flags work in Instagram and WhatsApp?", a: "Yes. Both apps support flag emoji on Android, iPhone and the web." },
      { q: "Why does this site show flags as images?", a: "So that visitors on Windows see real flags. The copied text is still the standard flag emoji." },
    ],
  },
};
