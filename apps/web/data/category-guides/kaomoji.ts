import type { PageGuide } from "@/data/seo-pages/types";

/** Guides for /kaomoji/[category]. "shrug" is served by its landing page, so it has no entry here. */
export const kaomojiCategoryGuides: Record<string, PageGuide> = {
  happy: {
    overview: [
      "Happy kaomoji are Japanese text faces built to be read upright, unlike Western emoticons such as :-) that you tilt your head to see. Joy usually shows in the eyes: ^ ^ for a beaming smile, ≧ ≦ for eyes squeezed shut with laughter, ✧ ✧ for sparkling excitement. Mouths range from ω (a Greek omega) to ▽, an open triangle that reads as a wide grin.",
      "Many happy faces add gestures and sounds. ＼(＾▽＾)／ uses full-width slashes as raised arms, (^_^)v flashes a peace sign, and (*’ω’ﾉﾉﾞ☆ﾊﾟﾁﾊﾟﾁ ends with ﾊﾟﾁﾊﾟﾁ, half-width katakana for pachi pachi, the sound of clapping. Music notes ♪ turn a face into a little dance. Kaomoji took off on Japanese computer networks in the late 1980s and spread worldwide through chat rooms and anime fandoms. Their strength is nuance: (´ ∀ ` *) feels contented, while ヽ(>∀<☆)ノ is over the moon.",
    ],
    oneClick: [
      "Tap a happy face to copy it; the tile pulses and a Copied message appears.",
      "Scroll the grid for the mood you want, from calm (⌒▽⌒)☆ to wild ヽ(>∀<☆)ノ.",
      "Paste it into your chat, comment or caption.",
    ],
    manual: [
      "Paste the face into the Test paste box under the grid to see how your font draws it.",
      "Add your own words, for example Passed my exam ＼(＾▽＾)／, and check the spacing.",
      "Select the line, copy it and send it.",
    ],
    tip: "Full-width characters like ＼ and ＾ are wider than normal ones, which keeps a face's proportions in Japanese-style fonts. Leave them as they are when editing.",
    uses: [
      { title: "Good news", text: "Celebrate results, promotions and birthdays in group chats." },
      { title: "Thank-you replies", text: "Respond warmly to a favour with (≧◡≦)." },
      { title: "Stream chat", text: "Cheer a streamer's win without spamming emotes." },
      { title: "Captions", text: "Add a cheerful face to holiday or party photos." },
      { title: "Friendly emails", text: "Lighten casual emails to friends or close colleagues." },
      { title: "Birthday wishes", text: "Pair a cheering face with happy birthday in a family group." },
    ],
    faqs: [
      { q: "What is the difference between kaomoji and emoticons?", a: "Western emoticons like :-) are read sideways. Kaomoji are read upright and usually focus on expressive eyes." },
      { q: "Why does ﾊﾟﾁﾊﾟﾁ appear at the end of a face?", a: "It is Japanese for pachi pachi, the sound of clapping, written in half-width katakana." },
      { q: "Will happy kaomoji display on my phone?", a: "Yes. Their characters are included in the standard fonts of Android and iOS." },
      { q: "Why does a face look stretched on my computer?", a: "Desktop fonts give full-width characters extra room. The copied text has not changed." },
      { q: "Can I copy more than one face?", a: "Yes. Tap one, paste it in the test box, then tap the next and paste again. You can then send the whole set as one message." },
    ],
  },

  love: {
    overview: [
      "Love kaomoji express affection with a few clever substitutions. Heart eyes appear as ♥‿♥ or ♡-_-♡, the ‿ undertie forming a gentle smile. In (づ￣ ³￣)づ, the superscript three ³ becomes puckered lips blowing a kiss, and the Japanese hiragana づ and つ become arms reaching out for a hug.",
      "Blushing is shown with the fraction slash ⁄, as in (⁄ ⁄•⁄ω⁄•⁄ ⁄), where the slanted lines look like rosy cheeks. Faces like (っ´▽｀)っ)) add motion marks to show someone running in for a hug. These small details let a single line of text say I miss you or you're sweet more softly than an emoji. Many love faces mix Japanese kana, Greek letters and Latin punctuation in one line, which is why they look slightly different in each app's font. The copied characters never change, so the recipient gets exactly what you chose.",
    ],
    oneClick: [
      "Tap a love, hug or kiss face to copy it.",
      "Choose a tone: shy (⁄ ⁄•⁄ω⁄•⁄ ⁄), sweet (´｡• ᵕ •｡`) ♡ or playful (づ￣ ³￣)づ.",
      "Paste it into your message.",
    ],
    manual: [
      "Paste the face into the Test paste box to check the hearts and blush marks appear.",
      "Write your message around it, such as goodnight (｡♥‿♥｡).",
      "Copy the message by hand and send it.",
    ],
    tip: "A hug face such as (っ´▽｀)っ works for friends as well as partners; save heart-eyed faces for messages where romance is clearly welcome.",
    uses: [
      { title: "Couples' chats", text: "Send goodnight and good morning messages with a hug." },
      { title: "Valentine's posts", text: "Add a kissing face to cards and captions." },
      { title: "Comforting friends", text: "A virtual hug when someone has had a bad day." },
      { title: "Fan comments", text: "Show love for an artist or creator in comments." },
      { title: "Anniversaries", text: "Decorate celebration messages to partners or parents." },
      { title: "Pet photos", text: "Caption a cuddly pet picture with (✿ ♥‿♥)." },
    ],
    faqs: [
      { q: "What makes the kiss in (づ￣ ³￣)づ?", a: "The superscript three ³ is used as puckered lips, and づ forms the reaching arms." },
      { q: "Why do some love faces show boxes?", a: "Rare characters, such as ᵕ, may be missing from older fonts. Try a simpler face like (｡♥‿♥｡)." },
      { q: "Can I use love kaomoji in Instagram DMs?", a: "Yes. Instagram supports them in DMs, comments, captions and bios. They also work in WhatsApp, Telegram, Snapchat and Discord." },
      { q: "Are text hearts different from emoji hearts?", a: "Yes. ♥ and ♡ inside a kaomoji follow your text color, while emoji hearts like 💕 are always colored. Inside a face, text hearts keep the whole face in one consistent style." },
      { q: "How do I show blushing in text?", a: "Use a face with fraction slashes such as (⁄ ⁄•⁄ω⁄•⁄ ⁄); the slanted lines read as blushing cheeks. You can also add ⁄ ⁄ to the sides of another face to make it blush." },
    ],
  },

  cute: {
    overview: [
      "Cute kaomoji draw on Japan's kawaii culture, which favours round shapes, small mouths and big shining eyes. The eyes in (◕‿◕✿) are ◕, a circle with one quarter filled, which gives a glossy highlight; ✿ adds a flower behind the ear. ( ˙꒳˙ ) uses a character from the Yi script as a tiny mouth, a favourite in recent online slang.",
      "This group also covers gentle everyday actions: |ω･)ﾉ peeking around a corner, (∪｡∪)｡｡zZZ falling asleep, ( -_-)旦~ sipping tea, where the character 旦 looks like a steaming cup, and m(_ _)m bowing deeply, with the m's as hands on the floor. They are ideal when you want to sound soft rather than excited. Small details carry the mood: closed eyes ˘◡˘ look peaceful, ✪ eyes look starry, and marks like zZZ tell the reader what the character is doing without any words.",
    ],
    oneClick: [
      "Tap a cute face to copy it straight away.",
      "Pick an action such as sleeping, waving or bowing.",
      "Paste it into your chat or bio.",
    ],
    manual: [
      "Paste the face into the Test paste box and look at it in your device's font.",
      "Pair it with a word, for example sleepy (∪｡∪)｡｡zZZ, and adjust spacing.",
      "Select the result, copy it and paste it where you like.",
    ],
    tip: "m(_ _)m is a polite bow, used to say thank you or sorry in a humble way. It fits apologies better than a crying face does.",
    uses: [
      { title: "Goodnight messages", text: "End the day with (∪｡∪)｡｡zZZ." },
      { title: "Polite apologies", text: "Say sorry gently with m(_ _)m." },
      { title: "Shy hellos", text: "Greet a new group with |ω･)ﾉ." },
      { title: "Cosy captions", text: "Tea-time or rainy-day posts with ( -_-)旦~." },
      { title: "Cute bios", text: "A sweet face like (◕‿◕✿) in a TikTok or Instagram bio." },
      { title: "Study breaks", text: "Share a tea-sipping or sleepy face during exam season." },
    ],
    faqs: [
      { q: "What does m(_ _)m mean?", a: "It shows a deep bow, with the head down and hands on the floor. It expresses thanks or apology." },
      { q: "What is the 旦 in ( -_-)旦~?", a: "It is a Chinese character that looks like a cup with steam, so the face reads as someone drinking tea." },
      { q: "Why does ( ˙꒳˙ ) show a box on my phone?", a: "꒳ comes from the Yi script, which some older fonts lack. Updating your phone usually adds it." },
      { q: "Is kawaii the same as cute?", a: "Kawaii is the Japanese word for cute, and also describes a wider culture of adorable design. It covers fashion, characters and stationery as well as text faces." },
      { q: "Can I use cute kaomoji at work?", a: "Gentle ones like m(_ _)m can be fine in friendly team chats. Avoid them in formal emails. Match your team's tone: if colleagues already use emoji, a soft face is usually welcome." },
    ],
  },

  sad: {
    overview: [
      "The sad category covers quiet disappointment as well as full tears. (;﹏;) and ( ´;ω;` ) use semicolons as tears, (ノ_<。) shows someone wiping an eye, and (っ˘̩╭╮˘̩)っ reaches out for comfort with a wobbling frown. These subtler faces suit moments when a dramatic crying face would feel too much.",
      "One entry is not a face at all: orz. Read it as a tiny person kneeling on the ground in despair, with o as the head, r as the arms and back, and z as the folded legs. It spread from Japanese forums in the early 2000s and is still used for moments of total defeat. A variation, OTL, uses capital letters for a bigger, more dramatic version of the same pose. Small differences matter in sad moments: a gentle face shows sympathy, while an exaggerated one tells friends you are joking.",
    ],
    oneClick: [
      "Tap a sad face to copy it to your clipboard.",
      "Choose a level of sadness, from (︶︹︺) to ( ´;ω;` ).",
      "Paste it into your message or post.",
    ],
    manual: [
      "Paste the face into the Test paste box to check the tear marks show.",
      "Type a few words with it, for example I failed the test orz.",
      "Copy the sentence from the box and send it.",
    ],
    tip: "When someone else is sad, a comfort face such as (っ˘̩╭╮˘̩)っ often lands better than copying their crying face back to them.",
    uses: [
      { title: "Comforting replies", text: "Send support with a reaching, hugging face." },
      { title: "Self-deprecating jokes", text: "Use orz after a small failure, like missing a bus." },
      { title: "Goodbye posts", text: "Mark the end of a trip or a show with a teary face." },
      { title: "Missing someone", text: "Add (ノ_<。) to a message to a friend far away." },
      { title: "Gaming losses", text: "React to a close defeat with ( ´;ω;` )." },
      { title: "Rainy-day posts", text: "Caption a gloomy weather photo with (︶︹︺)." },
    ],
    faqs: [
      { q: "What does orz mean?", a: "It is a person on their knees in despair, seen from the side, used to express defeat or frustration." },
      { q: "Do sad kaomoji work on Android and iPhone?", a: "Yes. Their characters are in standard fonts on both, so they display correctly. They also display on Windows and Mac." },
      { q: "Why does ˘̩ look slightly off in my app?", a: "It uses a combining mark beneath the eye. Fonts position it differently, but the text is unchanged." },
      { q: "Which sad face is gentlest?", a: "(︶︹︺) and (;﹏;) feel mild and sympathetic, compared with louder crying faces. They suit messages where you want to show you understand rather than make a joke." },
      { q: "Is there a page with more crying faces?", a: "Yes. Our Crying & Sad Kaomoji page collects tearful and heartbroken faces in one place." },
    ],
  },

  angry: {
    overview: [
      "Angry kaomoji borrow manga conventions. In (╬`益´) the box-drawing ╬ is the throbbing vein that appears on an angry character's forehead, and 益, a Chinese character meaning benefit, is used purely for its look as gritted teeth. (#`Д´) uses # as another vein and the Cyrillic letter Д as a shouting mouth.",
      "Not every face shouts. (ಠ_ಠ), the look of disapproval, uses the Kannada letter ಠ for flat, unimpressed eyes, (¬_¬) gives a suspicious side-eye, and (ง •̀_•́)ง raises fists using the Thai letter ง. The group also includes the famous table flip and its calm reversal, so you can go from annoyed to forgiving. Many of these characters come from scripts that have nothing to do with anger, which is part of the charm: a Kannada letter, a Chinese character and a Cyrillic letter each take on a new meaning inside a face, chosen purely for their shape.",
    ],
    oneClick: [
      "Tap an angry, annoyed or disapproving face to copy it.",
      "Pick the strength: (¬_¬) for mild suspicion, (╬`益´) for real fury.",
      "Paste it where you want to vent.",
    ],
    manual: [
      "Paste the face into the Test paste box to check the eyes and mouth display.",
      "Add context, for example Who ate my lunch (#`Д´).",
      "Copy the line manually and send it.",
    ],
    tip: "(ಠ_ಠ) works well as a deadpan reply to a bad joke; it signals disapproval without real anger. Add a word like seriously to make the tone clear.",
    uses: [
      { title: "Playful annoyance", text: "React to a friend's terrible pun." },
      { title: "Gaming frustration", text: "Post (ง •̀_•́)ง before a rematch." },
      { title: "Suspicion", text: "Use (¬_¬) when someone claims they did their homework." },
      { title: "Work venting", text: "A light (っ•̀-•́)っ✎ when taking notes on a frustrating bug." },
      { title: "Forum replies", text: "Express disapproval in Reddit or Discord threads." },
      { title: "Meme captions", text: "Add a furious face to a meme for comic effect." },
    ],
    faqs: [
      { q: "What is the ಠ_ಠ face called?", a: "It is known as the look of disapproval. The eyes are the Kannada letter ttha. It became a popular reaction on forums and Reddit." },
      { q: "Why is 益 used as a mouth?", a: "The Chinese character 益 looks like clenched teeth, so it reads as a snarling mouth." },
      { q: "Do angry kaomoji display on phones?", a: "Yes. Cyrillic, Kannada, Thai and box-drawing characters are in standard mobile fonts." },
      { q: "Is the table flip angry or funny?", a: "Usually funny. It exaggerates frustration, and many people follow it by putting the table back. Our Table Flip Kaomoji page has many more versions." },
      { q: "Can these faces offend people?", a: "They are generally playful, but in serious conversations a calm message works better than an angry face. Keep them for friends who know you are joking." },
    ],
  },

  animals: {
    overview: [
      "Animal kaomoji turn letters and symbols into creatures. Dogs like ∪･ω･∪ use the set-theory union sign ∪ for floppy ears, pigs ( ´(00)`) get a snout made of zeros, monkeys @(o･ｪ･)@ use @ for round ears, and （・⊝・） is a little bird with a circled dash for a beak. <コ:彡 is a squid: the katakana コ forms the body and 彡 the trailing tentacles.",
      "Some animals take more than one line. The bunny holding a heart is three lines of text, and it only keeps its shape where line breaks are allowed. Others, like the spider /╲/\\╭( ͡° ͡° ͜ʖ ͡° ͡°)╮/\\╱\\, combine an animal with a Lenny face for a meme effect. Half-width katakana such as ･ and ｪ are popular in animal faces because they are small, so a nose or mouth never overpowers the eyes. Some computer fonts draw them wider, which is why the same face can look neater on a phone.",
    ],
    oneClick: [
      "Tap a dog, cat, bear, bunny or other animal to copy it.",
      "Look for multi-line animals if you want a bigger picture.",
      "Paste it into a chat that keeps line breaks.",
    ],
    manual: [
      "Paste multi-line animals into the Test paste box to confirm each line stayed in place.",
      "Add a message on a new line beneath the animal if you like.",
      "Copy everything from the box and paste it into your chat or post.",
    ],
    tip: "Multi-line kaomoji only work where line breaks are kept, such as WhatsApp messages and Discord. In single-line fields, like usernames, pick a one-line animal.",
    uses: [
      { title: "Pet lovers' chats", text: "Share a dog or cat face with your pet photo." },
      { title: "Discord art", text: "Post the three-line bunny in a server." },
      { title: "Kids' messages", text: "Send friendly animals to younger family members." },
      { title: "Seasonal posts", text: "A bunny at Easter or a squid in beach captions." },
      { title: "Funny replies", text: "Answer a strange question with the Lenny spider." },
      { title: "Zoo and farm posts", text: "Caption animal visits with a pig or monkey face." },
    ],
    faqs: [
      { q: "Why did my bunny break into one line?", a: "The app removed the line breaks. Paste it into a field that supports multiple lines, such as a chat message." },
      { q: "What animal is <コ:彡?", a: "It is a squid, with コ as the body and 彡 as the tentacles. In Japanese, a squid is called ika." },
      { q: "Do animal kaomoji show on iPhone and Android?", a: "Yes. Their characters are in standard mobile fonts, though the spacing can vary slightly." },
      { q: "Is there a page just for bears and cats?", a: "Yes. Our Bear & Cat Kaomoji page has more bear and cat faces." },
      { q: "Can I use animal kaomoji in my bio?", a: "One-line animals work well in bios. Multi-line ones may be flattened." },
    ],
  },

  action: {
    overview: [
      "Action kaomoji tell a short story in a single line. (⌐■_■) puts on sunglasses, using ⌐ as the frame and ■ as dark lenses, and ( •_•) ( •_•)>⌐■-■ (⌐■_■) shows the whole move in three frames, the classic deal-with-it meme. ε=ε=ε=┌(;*´Д`)ﾉ runs away in a cloud of dust, with the ε marks trailing behind.",
      "Other faces add gestures: (☞ﾟヮﾟ)☞ fires finger guns with the pointing hand ☞, (｀･ω･´)ゞ salutes with ゞ, and (ﾉ◕ヮ◕)ﾉ*:･ﾟ✧ throws sparkles like magic. Reactions such as Σ(°△°|||) borrow manga's shock lines, where Σ is a jolt of surprise and ||| are lines of gloom. Many of these faces mimic anime and manga, where speed lines, dust clouds and sparkles show motion. Because kaomoji are written in a line, those effects go before or after the face, so reading left to right plays the scene like a tiny animation.",
    ],
    oneClick: [
      "Tap an action face to copy the whole scene.",
      "Choose cool, running, saluting or shocked faces.",
      "Paste it into your chat or post.",
    ],
    manual: [
      "Paste the face into the Test paste box to check every part of the scene came through.",
      "Combine it with text, for example Deploying on Friday (⌐■_■).",
      "Copy the line by hand and send it.",
    ],
    tip: "Save the three-frame sunglasses sequence for punchlines. Its extra length makes it land harder than the single (⌐■_■).",
    uses: [
      { title: "Confident replies", text: "Answer a challenge with (⌐■_■)." },
      { title: "Escaping chores", text: "Use the running face when leaving a group task." },
      { title: "Showing approval", text: "Finger guns (☞ﾟヮﾟ)☞ for a great idea." },
      { title: "Team chats", text: "Salute a teammate with (｀･ω･´)ゞ after a job well done." },
      { title: "Surprise reactions", text: "Σ(°△°|||) when you hear shocking news." },
      { title: "Product launches", text: "Throw sparkles (ﾉ◕ヮ◕)ﾉ*:･ﾟ✧ when announcing something new." },
    ],
    faqs: [
      { q: "What does (⌐■_■) mean?", a: "It is a face putting on sunglasses, used to look cool or say deal with it. The three-frame version shows the glasses going on step by step." },
      { q: "Why is Σ used in Σ(°△°|||)?", a: "In manga-style text, Σ looks like a jolt of surprise next to the face. The vertical bars ||| add lines of gloom, as if the color drained from the face." },
      { q: "Do action kaomoji work on all apps?", a: "Most do. A few long faces may wrap onto two lines in narrow chat windows. Short faces such as (⌐■_■) fit almost anywhere, including display names." },
      { q: "Why does the running face look jumbled?", a: "Mixed full-width and half-width characters can look uneven in some fonts. The copy is still correct. Try it in the test box first to see how your device renders it." },
      { q: "Where are the Lenny faces?", a: "The classic ( ͡° ͜ʖ ͡°) is here, and our Lenny Face page has many more variations. They pair well with the sunglasses face for extra attitude." },
    ],
  },
};
