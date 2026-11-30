import type { PageGuide } from "../types";

export const invisibleGuides: Record<string, PageGuide> = {
  "invisible-space-free-fire": {
    overview: [
      "An invisible Free Fire name is built from a character that takes up space on screen but draws nothing. Free Fire trims ordinary spaces from nicknames and refuses names that are completely empty, so a normal space bar gap never survives the rename screen. The Hangul Filler (U+3164) gets around this because Unicode classifies it as a letter from the Korean Hangul block, not as whitespace. The game counts it as a real character, yet the font renders it as a blank gap.",
      "That makes it useful for two things: putting a clean gap between words, such as PROㅤKILLER, and creating a nickname that looks entirely empty in the lobby, kill feed and squad list. The Braille Pattern Blank (U+2800) is offered as a backup because a few regions and app versions filter the Hangul Filler.",
    ],
    oneClick: [
      "Pick a size: Small copies one blank, Medium three and Large six. Choose Custom to set any count up to 100.",
      "Press Copy Hangul Filler on the card marked Recommended. A message confirms how many characters were copied.",
      "In Free Fire, open your profile, tap the edit icon beside your nickname and paste. Renaming needs a Name Change Card or diamonds, so test first.",
    ],
    manual: [
      "Paste into the Test paste box under the cards. The counter should show characters with the same number marked invisible.",
      "When you see ✓ Blank text works, tap inside the box, select all (Ctrl+A, or long-press and Select all) and copy it again if you want to add letters around it.",
      "Type your visible letters before or after the blank inside the box, then copy the finished name and paste it into the game.",
    ],
    tip: "If Free Fire says the name is invalid, switch to the Braille Blank or keep one visible letter. Some servers reject nicknames made only of blank characters.",
    uses: [
      { title: "Ghost nickname", text: "Repeat the blank until the name field fills, so your profile appears with no visible name in matches." },
      { title: "Spaced pro names", text: "Separate a tag from your name, like ꧁ㅤSNIPERㅤ꧂, without the game removing the gap." },
      { title: "Guild names", text: "Add breathing room between words in a guild title where the normal space key is ignored." },
      { title: "Centered in-game text", text: "Push a short name toward the middle of the name plate by adding blanks on both sides." },
      { title: "Social captions", text: "The same character keeps empty lines in Instagram and YouTube captions for your Free Fire clips." },
    ],
    faqs: [
      { q: "Does the invisible name work on Android and iPhone?", a: "Yes. Free Fire stores the nickname on its servers, so the Hangul Filler looks blank to everyone, whether they play on Android, iOS or an emulator on PC." },
      { q: "Can I get banned for using an invisible name?", a: "Using a Unicode character in your nickname is not cheating. The game simply rejects characters it does not allow. Avoid copying another player's name exactly, because impersonation can break the game's rules." },
      { q: "Why does the game say my name is invalid?", a: "Some regions block names made only of blanks. Add one visible letter or symbol, or try the Braille Blank instead of the Hangul Filler." },
      { q: "Why do I see a box instead of an empty gap?", a: "Older phones may lack a font for U+3164 and draw a small square. Updating Android or iOS usually fixes it, and other players still see a blank." },
      { q: "Is this tool free?", a: "Yes. Copying blanks is free, needs no login and works directly in your browser." },
    ],
  },

  "invisible-space-bgmi": {
    overview: [
      "BGMI (Battlegrounds Mobile India), the Indian edition of PUBG Mobile by Krafton, validates nicknames on its servers. Plain spaces at the start or end are trimmed, and zero-width characters are often stripped, so many blank tricks fail silently after you have already spent a Rename Card. This page lets you compare the two characters players try most and keep the one that holds.",
      "The Hangul Filler (U+3164) has a real advance width: the font reserves space for it even though no ink is drawn. Because BGMI sees it as a letter, the gap stays in your name. The Zero Width Space (U+200B), by contrast, has no width and is a formatting character, which is exactly why name filters tend to discard it.",
    ],
    oneClick: [
      "Choose Small, Medium or Large to copy one, three or six blanks at once, or Custom for an exact count.",
      "Tap Copy Hangul Filler. The Zero Width Space card is there for comparison only; it rarely survives in BGMI.",
      "In BGMI, open Inventory, find the Rename Card, tap Use, paste into the name field and confirm.",
    ],
    manual: [
      "Before using a card, paste into the Test paste box. A count above zero with nothing visible proves the copy worked.",
      "Add letters or a crew tag around the blank right in the box, keeping an eye on the character counter.",
      "Select everything in the box with a long-press or Ctrl+A, copy it, and paste the final version into the game.",
    ],
    tip: "A Rename Card is not cheap to replace, so always confirm the blank in the test box first. If the counter reads 0, nothing was copied.",
    uses: [
      { title: "Clean BGMI nickname", text: "Put a visible gap between your tag and name, such as TXㅤGODLIKE, which BGMI keeps." },
      { title: "Clan and crew names", text: "Space out words in a clan title where regular spaces collapse." },
      { title: "PUBG Mobile accounts", text: "Players often try the same Hangul Filler in the global PUBG Mobile app; test it there before renaming." },
      { title: "Discord server for your squad", text: "Use the blank in channel names or nicknames to align text in your team server." },
      { title: "Stream titles", text: "Add spacing in YouTube or Loco stream titles without the platform collapsing it." },
    ],
    faqs: [
      { q: "Which invisible character works best in BGMI?", a: "The Hangul Filler (U+3164). It keeps a visible width, so BGMI accepts it, while the Zero Width Space is frequently removed or flagged." },
      { q: "Does it work the same on iOS and Android?", a: "Yes. The name is stored on BGMI's servers, so it looks the same on every device in the match, whether the player is on Android, iOS or a tablet." },
      { q: "Is using a blank name allowed?", a: "BGMI's filter decides what is accepted; a blank character is an ordinary Unicode letter, not a hack. Avoid names that imitate other players or official accounts." },
      { q: "Why did my blank disappear after renaming?", a: "You most likely copied a zero-width or ordinary space. Copy the Hangul Filler again and check the test box counter before confirming." },
      { q: "Why does it show a square on my old phone?", a: "Some older fonts lack U+3164 and draw a placeholder box. The character is still correct, and players on updated phones see a gap." },
    ],
  },

  "whatsapp-blank-message": {
    overview: [
      "WhatsApp will not send a message that contains only spaces or empty lines: it trims whitespace and leaves the send button disabled. A blank message works by using a character that is invisible but is not classed as whitespace. The Braille Pattern Blank (U+2800) is a braille cell with no raised dots, so it draws nothing, yet WhatsApp treats it as real text and delivers it.",
      "Copying it several times with line breaks in between gives you a taller empty bubble. Small sends a single blank, while Medium and Large stack five or twenty blanks, one per line, so the recipient sees a noticeably tall empty message. The Hangul Filler (U+3164) is listed as an alternative that produces the same result.",
    ],
    oneClick: [
      "Pick the bubble size: Small for a tiny message, Medium for five lines or Large for twenty.",
      "Tap Copy Braille Blank. The confirmation shows the count, for example 5 × Braille Blank.",
      "Open a chat, long-press the message box, choose Paste and tap Send.",
    ],
    manual: [
      "Paste into the Test paste box. Line breaks appear as extra height, and the counter shows how many invisible characters you have.",
      "Add or delete lines inside the box to fine-tune the size of the bubble.",
      "Select all text in the box, copy it and paste it into WhatsApp, WhatsApp Web or the Desktop app.",
    ],
    tip: "For a blank WhatsApp About or a group name that looks empty, use Small. Multi-line blanks are only useful in chat messages, since names are a single line.",
    uses: [
      { title: "Fun empty messages", text: "Surprise a friend with a bubble that has nothing in it, or answer a question with silence." },
      { title: "Blank About line", text: "Paste one blank into Settings → Profile → About for an about line that looks empty." },
      { title: "Invisible group name", text: "Group names cannot be empty, but a single Braille Blank usually passes and appears blank." },
      { title: "Spacing in long messages", text: "Insert empty lines between paragraphs of announcements so they do not collapse together." },
      { title: "Testing chat bots", text: "Developers use blank input to check how a WhatsApp bot reacts to empty-looking text." },
    ],
    faqs: [
      { q: "Will the recipient see the message on iPhone and Android?", a: "Yes. Braille Blank is supported on Android, iPhone, WhatsApp Web and the desktop apps, and every one of them shows an empty bubble." },
      { q: "Why does WhatsApp not let me send spaces?", a: "WhatsApp removes leading and trailing whitespace, so a message of spaces becomes empty. U+2800 is not whitespace, so it is kept." },
      { q: "Is it safe to send blank messages?", a: "Yes. It is an ordinary Unicode character with no code or link attached. Avoid sending large numbers of them, which can be treated as spam." },
      { q: "Why does the bubble show a box?", a: "A very old phone may be missing a font for braille patterns. Updating the operating system usually fixes this." },
      { q: "Does this work on Telegram or Messenger too?", a: "Usually, yes. Most chat apps accept U+2800, though some trim it at the start of a message. Test it in the box first." },
    ],
  },

  "invisible-character-instagram": {
    overview: [
      "Instagram collapses empty lines and trims extra spaces in bios and captions, which is why carefully spaced text often arrives as one cramped block. An invisible character fixes this by giving each empty line something to hold on to. When a line contains only a Braille Pattern Blank (U+2800), Instagram sees content, keeps the line and shows nothing.",
      "The Hangul Filler (U+3164) is wider and suits the Name field, where it adds visible gaps between words or pushes a short name toward the center. Your @username is different: Instagram only allows letters, numbers, periods and underscores there, so invisible characters are rejected.",
    ],
    oneClick: [
      "Select a size: Small copies one blank, Medium three and Large eight. Use Custom for a specific number.",
      "Tap Copy Braille Blank for empty lines, or Copy Hangul Filler for wider gaps in your display name.",
      "In Instagram, go to Profile → Edit profile → Bio, start a new line, paste the blank, then press Enter for the next line.",
    ],
    manual: [
      "Paste the copied blank into the Test paste box and confirm the counter shows it as invisible.",
      "Write your whole bio in your phone's notes app, putting one blank on each line you want to keep empty.",
      "Select everything, copy and paste it into Instagram's bio field, then preview the profile before saving.",
    ],
    tip: "Keep the 150-character bio limit in mind: every blank counts as one character, so use a single blank per empty line rather than several.",
    uses: [
      { title: "Bio line breaks", text: "Separate your name, role and link into neat rows instead of a single paragraph." },
      { title: "Clean captions", text: "Space out long captions so hashtags sit below the story rather than squeezed against it." },
      { title: "Centered display name", text: "Add Hangul Fillers before your Name to nudge it toward the center of your profile." },
      { title: "Highlight titles", text: "Make a story highlight label that looks empty, so only the cover image shows." },
      { title: "Comments and Threads", text: "Format multi-line comments, Threads posts and DM notes with visible gaps." },
    ],
    faqs: [
      { q: "Can I use an invisible character in my Instagram username?", a: "No. Usernames only accept letters, numbers, periods and underscores. Use blanks in your Name, bio, captions, highlights and comments instead." },
      { q: "Do the blank lines show on Android, iPhone and desktop?", a: "Yes. Braille Blank is supported in the Instagram apps for Android and iOS and on instagram.com, so your spacing looks the same everywhere." },
      { q: "Why did Instagram still remove my empty line?", a: "The line probably contained a normal space or nothing at all. Paste a Braille Blank on that line by itself and save again." },
      { q: "Will it affect how people find my profile?", a: "No. Search uses your username and Name text. Blanks are ignored for matching, but keep important keywords in your Name." },
      { q: "Why do some followers see small boxes?", a: "Rarely, a very old device lacks the font for U+2800 or U+3164. Updating the phone's software normally fixes the display." },
    ],
  },
};
