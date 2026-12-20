# Greek step by step

A personal app for learning Modern Greek, built and improved one step at a time. It teaches the alphabet and how to read it aloud, then basic conversations. Grammar and verbs come next. Everything is explained in **English and Arabic**.

**Open the app:** https://firassh31.github.io/greek/

## Install it on your phone

The app is a Progressive Web App: once installed, it opens full screen with its own icon and works offline.

| Phone | Steps |
|---|---|
| iPhone (Safari) | Open the link → tap **Share** → **Add to Home Screen** |
| Android (Chrome) | Open the link → tap **⋮** → **Install app** (or **Add to Home screen**) |

Audio uses the Greek voice installed on the phone. If it sounds wrong or is silent, add a Greek voice in the phone's language or speech settings. For the Arabic read-aloud option, add an Arabic voice the same way.

## How it teaches

Every day follows the same cycle:

1. **Warm-up review:** up to 10 questions on earlier lessons and past mistakes.
2. **Study the lesson:** cards with a speaker button beside every letter, word and sentence.
3. **Session test:** 10–15 questions covering the whole lesson. Passing needs **90%**.
4. **If the test is failed:** study each wrong answer → drill the mistakes until all are right → retake the test with new questions.

A wrong answer stays in the mistake bank until it is answered correctly **twice**. Until then it keeps coming back in warm-ups and in Practice → My mistakes.

A day unlocks only when the day before it is passed. Grammar unlocks only after the Day 30 final test (18/20) **and** after all 24 letters are mastered. A letter is mastered after 3 correct answers, and a wrong answer takes a point away.

## The first month

| Days | Content |
|---|---|
| 1–7 | The 24 letters in small groups (Β = ڤ, Δ = ذ, Θ = ث, Γ = غ, Χ = خ) |
| 8 | Whole alphabet review |
| 9 | Stress mark, reading whole words, the Greek question mark `;` |
| 10–15 | Letter pairs: αι ει οι υι ου · αυ ευ · μπ ντ · γκ γγ γχ · τσ τζ · soft γ and σ |
| 16 | Words that join (τον πατέρα = “tom batéra”) and the two dots ¨ |
| 17 | All letter pairs review |
| 18–23 | Conversations: hello, meeting someone, polite words, numbers 1–10, café, market |
| 24 | All dialogues review |
| 25–26 | Every sound of each letter, depending on the letters around it |
| 27–29 | Reading long words, listening, mixed review |
| 30 | Final test: 20 questions, 18 to pass |

## What's in the app

- **Today:** the daily lesson with its warm-up, study cards and session test.
- **Session timer:** pick 15 or 30 minutes (default in Settings). It starts with the warm-up or test, shows in the top bar, pauses with one tap and pauses by itself when you leave the app. When time is up you can add 5 minutes or stop and keep your place.
- **Saved place:** tap “I got here” under any lesson card to flag where you stopped; the app also remembers the furthest card you scrolled to. A half-done warm-up or test is saved after every answer, and “Continue where you left off” takes you back to the same question.
- **Letters:** all 24 letters. Each one shows every way it can sound next to other letters, with examples you can hear. Γ, for example, has gh, y, g, ng and n.
- **Ways-to-read game:** for each letter, “All the ways to read” is a game. You see one way first: the sound, the rule in English and Arabic, and words with the letters that make the sound marked. Then you try: find which letters make that sound in a word. A miss shows it again and goes into your mistakes. Dots show which ways you have learned; “See all” lists them at once.
- **Tap to reveal:** tap any Greek word (in lessons, dialogues and tables) to see its Latin spelling and its meaning in English and Arabic; in a dialogue you also get the whole line. Tap a big letter for its name and sound in English and Arabic, a letter pair for its sound and rule, and a sound badge for its rule. The pages stay short: the Latin and meanings are no longer written under every word (turn “Also write the Latin and meanings under words” on in Settings to bring them back).
- **Advanced exam:** every letter and letter-pair day has an optional extra exam of 20 tricky questions of 9 kinds: which letters make a sound in a word (γ is the “n” in έλεγχος), spellings that sound the same (αι = ε), odd one out, listen and spell, fix the spelling, μπ/ντ/γκ at the start or in the middle, letters said together or apart (και / τσάι / καΐκι), where the stress is, and words that join (τον πατέρα = “tom batéra”). 18 of 20 to pass; a passed day gets a ★. Practice has an “Advanced: tricky sounds” mode with all of them.
- **Pairs:** the letter pairs and reading rules.
- **Talk:** six dialogues with “Play whole dialogue” and key-word tables.
- **Practice:** endless quizzes in 8 modes:
  - letter → sound
  - letter → name
  - listen → letter
  - every sound of a letter
  - letter pairs
  - read the word
  - meanings
  - my mistakes
- **Settings:**
  - slow voice
  - read the meaning aloud in English or Arabic after the Greek
  - hide the Latin spelling, the English or the Arabic to test yourself (tap a line to show it again)

Progress is saved on the device, in the browser's local storage.

## Progress so far

| Step | What was added |
|---|---|
| 1 | Letters with sounds and example words, letter pairs, reading rules, six basic dialogues, practice quiz |
| 2 | Arabic alongside English everywhere; every sound of each letter depending on its neighbours; speaker button on everything; 30-day plan with locked days; grammar locked until the basics are mastered |
| 3 | Warm-up review of earlier lessons at the start of each day; 90% session test; study → drill → retake loop for wrong answers; mistake bank |
| 4 | Phone app layout (bottom tab bar, settings sheet, full-screen tests), installable with an icon, works offline |
| 5 | Code split into separate files; welcome screen; day streak, daily goal and stats card; quiz progress bar and feedback bar with Continue; keys 1–4 and Enter on a keyboard; letter details in a bottom sheet; backup and restore of progress; “new version” notice |
| 6 | Session timer (15 or 30 min) with pause, +5 min when time is up; “I got here” flags on lesson cards; half-done warm-up or test saved after every answer and resumable |
| 7 | “All the ways to read” is now a show-then-try game with marked letters; optional ★ Advanced exam on every letter and letter-pair day; Advanced practice mode |
| 8 | Tap any word, letter, pair or sound badge for its Latin, English and Arabic; explanations moved off the page into those taps; Advanced exam now 20 questions of 9 kinds |

## Next steps

- **Grammar unit 1** (after the month): the articles ο / η / το, the verbs είμαι “to be” and έχω “to have”, then present-tense verbs. It will use the same warm-up → lesson → test → fix-mistakes cycle.
- Ideas to consider:
  - daily streak and reminder
  - spaced-repetition timing for reviews
  - typing answers on a Greek keyboard
  - letter-matching game
  - recording your own voice to compare with the Greek voice

## How the code is organised

No build step and no framework: plain HTML, CSS and JavaScript files that GitHub Pages serves as they are. The scripts load in order with `defer` and share one global scope.

```
index.html              App shell: top bar, tab bar, sheets, empty sections
manifest.webmanifest    Name, icon and colours for installing on a phone
sw.js                   Offline support (network first, cached copy offline)
icon-192.png, icon-512.png
css/app.css             All styles (light and dark)
js/core.js              Helpers: $, escaping, icons, storage, random
js/sheets.js            Bottom sheets: open, close, Escape key, focus
js/content/             Course content: edit these to change or add lessons
  letters.js            24 letters + every sound of each letter
  pairs-rules.js        Letter pairs and reading rules
  spell.js              Which letters make each sound; tricky same-sound pairs
  dialogues.js          Conversations and key words
  days.js               The 30-day plan
js/speech.js            Greek voice + optional English or Arabic meaning
js/progress.js          Letters mastered, days passed, streak, daily goal
js/timer.js             15/30-minute session timer, pause, time-up notice
js/place.js             Flags, last card seen, saved half-done quizzes
js/ui.js                Card renderers (letter, pair, rule, dialogue)
js/quiz.js              Question types, mistake bank, quiz engine
js/vgame.js             The “All the ways to read” game
js/tips.js              Tap to reveal: Latin, meanings, letter and pair notes
js/adv.js               Advanced exam questions and screen
js/views/               One file per tab: today, letters, talk, practice, grammar
js/backup.js            Save / restore progress (file or code)
js/onboarding.js        First-run welcome screen
js/app.js               Settings, routing, start-up
```

**Adding a new unit** (for example grammar) means adding a content file in `js/content/`, its view in `js/views/`, a `<script>` line in `index.html`, and the new files in the `A` list in `sw.js` (then bump the cache name `C`).

**Saved data** lives in the browser's local storage under keys that start with `gk_`. `gk_ver` holds the format version, so a later change can convert old progress instead of losing it.

## Useful references

- [web.dev: Learn PWA](https://web.dev/learn/pwa/): installable, offline web apps
- [Apple Human Interface Guidelines](https://developer.apple.com/design/human-interface-guidelines/) · [Material Design 3](https://m3.material.io/): native-feeling phone UI
- [Laws of UX](https://lawsofux.com/) · [NN/g usability heuristics](https://www.nngroup.com/articles/ten-usability-heuristics/)
- [Mobbin](https://mobbin.com/): screens from real apps (Duolingo, Babbel, Busuu)
- [How to Remember Anything Forever-ish](https://ncase.me/remember/): interactive explainer of spaced repetition
