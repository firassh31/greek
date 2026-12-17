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
- **Letters:** all 24 letters. Each one shows every way it can sound next to other letters, with examples you can hear. Γ, for example, has gh, y, g, ng and n.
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

## Next steps

- **Grammar unit 1** (after the month): the articles ο / η / το, the verbs είμαι “to be” and έχω “to have”, then present-tense verbs. It will use the same warm-up → lesson → test → fix-mistakes cycle.
- Ideas to consider:
  - daily streak and reminder
  - spaced-repetition timing for reviews
  - typing answers on a Greek keyboard
  - letter-matching game
  - recording your own voice to compare with the Greek voice

## Files

| File | Purpose |
|---|---|
| `index.html` | The whole app: content, design and logic in one file |
| `manifest.webmanifest` | App name, icon and colours for installing on a phone |
| `sw.js` | Service worker that keeps the app working offline |
| `icon-192.png`, `icon-512.png` | App icons |

No build step is needed: GitHub Pages serves the files as they are.
