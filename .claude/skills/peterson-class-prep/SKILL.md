---
name: peterson-class-prep
description: Prepare or edit an English lesson page for Peterson, Felipe's beginner student, whose material lives in Peterson/ in the EnglishClasses repo. Use this when the user names Peterson, or points at a file under Peterson/ — including openers like "let's do Peterson's next class" or "what should Peterson cover next". Covers his level, the English-only rule, who says each item out loud, the page template and house style. Do NOT use this for Raffa (Raffaele), who is upper-intermediate on a separate track with its own skill (raffa-class-prep), and do NOT use it for an unnamed student — if the request does not say which student, ask before loading either skill.
---

# Peterson's class prep

## This skill is for Peterson only

Felipe teaches two students, on deliberately different tracks:

| | Peterson | Raffa (Raffaele) |
|---|---|---|
| Level | False beginner — solid basics, thin vocabulary | Upper-intermediate, B2+ |
| Folder | `Peterson/` | `Raffa/` |
| Skill | this one | `raffa-class-prep` |
| The job | the core — grammar and high-frequency language | range — vocabulary he would not reach for |
| Portuguese on the page | forbidden | not needed |

**Do not apply the Raffa skill's content rules here.** Its 60–80 item target, its
vocabulary-over-grammar rule and its "could he already do this in Portuguese?
then cut it" test are calibrated for a fluent adult. On this track they are
actively wrong: Peterson needs fewer items drilled far harder, and grammar *is*
the lesson. That holds even though his own gap is vocabulary — the difference is
that here vocabulary rides in **on the back of a structure** (false-friend fix
cards, sequencing words, collocations hung off the grammar being taught) rather
than arriving as a list.

What the tracks genuinely share is the page template, the design tokens, the
brand, and the shared-screen rules. Copy those across freely.

If a request does not name the student, **ask which one** before building
anything.

## The student

Peterson. Brazilian, first language Portuguese. Classes are one-to-one, 60
minutes, roughly weekly. He wants English for work and for everyday life; not
for an exam, not primarily for travel.

**A false beginner — diagnosed 15 September 2026.** Felipe's read: *"he can
speak the basics well, but doesn't have a very sophisticated vocabulary."* The
core grammar is there and it comes out. The gap is range. So pitch at one level
rather than hedging across three, and do not spend a block re-drilling something
he already says correctly. He gets through about five toolkit blocks an hour —
but a toolkit that fills the hour leaves no time to talk, so do not plan to that
pace. See *Keep the toolkit small* below.

Lesson material lives in `Peterson/lesson_plan_N.html`, one self-contained HTML
page per class, listed on the class library at `Peterson/index.html`.

**Check `references/lesson-log.md` before proposing anything** — it holds what
has been taught, what carried over, and what was cut from each page and why.

## The rules that govern the content

### English-only pages

Felipe's choice: **no Portuguese anywhere on the page.** He translates out loud
when it is needed. This has two consequences worth planning for.

First, Portuguese-speaker errors get taught as **struck-through wrong / right
pairs** (`.fix-card`) rather than translation columns — the error form is shown
and crossed out, so the trap is named without naming the language:

> ✗ I have thirty-four years. → ✓ I'm thirty-four.

Second, an English-only class with a beginner only works if *Sorry, I don't
understand* · *Can you say that again?* · *How do you spell that?* come out
automatically instead of silence. They were taught as a full block in lesson 0
and that is enough — **do not re-teach them as a block on later pages.** Felipe
cut exactly that from lesson 1. Lessons 1–15 kept them as an *If you get
stuck* group in the activity sidebar; on 8 December 2026 Felipe cut that group
from lesson 16 and **all future pages** — do not put it back, anywhere.

### Who speaks every single item — run out loud, not written on the page

A beginner cannot decode English spelling, so anything he reads cold comes out
in Portuguese phonetics — and that pronunciation is what sticks. The conventions
are fixed, and Felipe runs them in class:

| | |
|---|---|
| **Boxed words** (chips) | Felipe says it first, Peterson says it back — twice. The box is to look at while speaking, not to read cold. |
| **Italic sentences** (vocab table column 3, the ladder) | Peterson reads them, after Felipe has read the first one in the table. |
| **Green ✓ lines** (`.fix-card`) | Peterson, twice each. |

**Do not write who-speaks cues on the page.** Lessons 1–3 ended every toolkit
`.panel-note` with one (*I read the first row … green lines are yours, twice
each*). Felipe deleted all four from lesson 4, and on 8 October 2026 confirmed
that new pages leave them out. A toolkit `.panel-note` explains the grammar
only. The page-top legend from lessons 0 and 1 stays cut too.

The one exception is pronunciation that must not be read cold: irregular verbs,
the three `-ed` endings (`worked`/`talked` → /t/, `called` → /d/, `wanted` →
/ɪd/), weak forms like *gonna* or the short *can*. Those are listen-and-repeat
*only*, and the explanation says so in passing (*Listen and repeat only. In the
middle of a sentence, can …*). That is a warning about the sound, not a cue.

### No pacing labels

Level and difficulty badges were built into lesson 0 and Felipe cut all of them:
*"I'll manage the time."* Do not reintroduce Start here / Next step / Stretch
tags, time estimates, or anything that paces the hour for him. A genuine
difficulty warning belongs in prose — a `.panel-note` — not a badge.

### No timers

A countdown on a beginner is cruel and it does not teach anything. Use scarcity
instead: a deck that does not repeat until it is exhausted does the same work
without the pressure.

### He can see the screen

Felipe shares his screen during class, so **nothing on the page may refer to
Peterson in the third person.** Address him directly — "You get a minute to
prepare", "Say your name, and spell it". For instructions genuinely aimed at
Felipe, use a neutral passive. `he`/`she` inside grammar examples is fine —
*"He's my manager"* is a sentence, not a reference to the student.

No live assessment widgets. Nothing that reads as a score.

## How a lesson gets made

**1. Check the log, then propose.** Read `references/lesson-log.md` for what has
been taught and what carried over. Blocks carried from the last lesson count
toward this one's limit — see *Keep the toolkit small*. Propose the shape before
building.

**2. Build the page.** Copy the most recent `lesson_plan_N.html` — it carries the
fullest CSS, and the house style is deliberately copy-forwarded rather than
shared between files. See `references/page-anatomy.md`.

**3. Register it** in the `LESSONS` array in `Peterson/lessons.js` (not in `index.html`).

**4. Verify it in a browser** before saying it is done. See the checklist below.

## What a lesson page contains

Four stages. The nav sidebar, progress bar and Previous/Next buttons are driven
by a small script — `references/page-anatomy.md` has the contract.

1. **Warm-up** — opens with a **quick review of the last class** (see below),
   then a `.ladder` of five sentences, easiest first, each one a block
   from the toolkit below it, plus a phrase bank for the conversation the lesson
   exists to make possible. Not discussion questions: a beginner cannot hold a
   discussion yet.
2. **The toolkit** — the lesson. Numbered blocks, easiest first, each with a
   short `.panel-note` explaining the grammar, **closing with the Language
   Tip**.
3. **The activity** — a machine that forces production. The question deck and
   the transformation deck both work; see the anatomy file.
4. **Wrap-up** — recall with the page closed, then homework. **Not the ladder
   again.** Felipe cut that bookend from lesson 1 — *"too repetitive and doesn't
   add anything."* The five sentences appear once, in the warm-up.

### Every lesson opens with a review of the last class

Felipe asked for this on 29 October 2026 and made it standing for every new
lesson from lesson 10 on. **Do not add it to lessons 0–9.**

It is the first thing in the warm-up, before the ladder: a `.section-label`
(*Last class — a quick review*), a one-line `.panel-note`, and an
`.idiom-grid` of **four** `.idiom-card`s — one question per part of the last
lesson, usually one per toolkit block plus one on its Language Tip.

- `.idiom-term` holds the question — real and about his life, ideally
  two-part, so the answer has to use the old structure.
- `.idiom-meaning` holds the words to answer with (*I've been …ing for … ·
  since …*), not a sentence.
- **No `.idiom-example`, no example answer.** He produces; he does not read.

Take the questions from what was *actually taught*, which the log records —
including anything cut before class, which must not be reviewed. It is quick:
four questions, not a block, and it does not count toward the toolkit limit.

### Keep the toolkit small — the talking is the point

Lessons 0–2 were built with more toolkit than an hour could reach, on purpose,
so blocks would carry over. Lesson 2 had seven blocks and 28 fix cards; the
class reached five, and Felipe called it: *"there was too much on the second
page … let's do less on that so I have time to talk more."*

So from lesson 3 on:

- **Four blocks at most**, plus the Language Tip. Fewer is fine.
- **Lean blocks** — one table or one chip set at the core, and two or three fix
  cards, not four.
- **Blocks carried from the last lesson count toward the four.** They are not
  extra.
- **Build it to be finished**, with time left over for the activity stage — the
  deck, the roleplay, the conversation. That time is the point of the class,
  not what is left when the toolkit runs out. When a good block does not fit,
  park it in the log rather than shipping it as a planned carry-over.

### Every lesson closes its toolkit with a Language Tip

Felipe asked for this on every lesson going forward. It is `.rule-box`, the
recurring stage-2 closer from Raffa's pages — same component, same markup, so
copy it from the most recent lesson on either track. It goes **last in the
toolkit stage, after a `.divider`**.

One tip per lesson, holding **the single most important rule of that class** —
not a summary of the page. Lesson 1's is *was / were vs. did / didn't*, the rule
that blocks 1, 4 and 5 all depend on. Pick the thing that, got wrong, makes
everything else on the page come out wrong too.

The shape is fixed and each part does a job:

| Part | What goes in it |
|---|---|
| `.rule-title` | the two things being told apart, as a pair |
| `.rule-lead` | why the choice exists, and what it turns on |
| `.rule-split` | two `.rule-card`s, one per side, each with a `.rule-formula` (the shape, not a sentence) and three example lines |
| `.rule-trap` | the ✗ → ✓ pair he will actually get wrong, then *why* in prose |
| `.rule-say` | four sentences to say out loud, covering both sides |

**Raffa's version names the Portuguese** that causes the confusion — *"Portuguese
covers both directions with emprestar."* That is forbidden here. State the
English rule; Felipe says the Portuguese half out loud.

### A widget has to make him change something

The sentence builder generated a grammatical sentence for Peterson to read out
loud. Felipe cut it from lesson 1: *"too fancy for something that is just for
reading sentences."* However sound the grammar behind it, a machine that hands
him a finished sentence buys one reading rep and costs a screenful. If a widget
is not making him **change** something — a tense, a form, a direction — it is
not earning its place. Its replacement shows a finished sentence plus the job to
do to it, and **states that job on its face**: an instruction styled as a label
gets read as a heading and looked straight past, which is exactly what happened.

### Homework is one item

Felipe cut a three-item list down to one. Keep it to a single thing, with a
**verified** link — check the URL resolves before shipping it, because a
plausible-looking deep link is often a 404.

### Activities carry their own difficulty

An added-on rule strip ("now use a time word") was built and cut. Make the
prompt demanding on its own instead — two-part questions like *"What do you
like about your job, and what do you not like?"* do the same work without a
second mechanism.

### No roleplays — he talks about his real life

Roleplays have been cut three times: lesson 4's *The visitor* (*"takes too
much time"*), round 2 of lesson 5's *Four favors*, and lesson 8's *Dinner with
Ana*. On 20 October 2026 Felipe made it general: *"I don't want to have a role
because usually there's no time for it."*

So the last part of the activity stage is a talk about something real — a
`.scenario-intro` saying what to talk about, then a `.reflection-grid` of three
or four prompts, each pulling in a toolkit block, with Felipe asking questions
as it goes. Lesson 4's *Describe your workplace* and lesson 8's *Your favorite
place to eat* are the model. Nothing to read first: no menus, no briefs, no
hidden halves. When the task becomes the whole activity, swap out any deck
question that asks the same thing.

## Before you finish

Open the page in a browser and check:

- All four stages navigate; progress bar, step counter and "Last stage" work.
- Every widget does what it claims: decks draw without repeating until
  exhausted, resets clear state, toggles toggle both ways.
- Drill output is not just well-formed but *checked* — read every card, in every
  mode. Hand-written decks beat generated ones for exactly this reason.
- No console errors.
- At 375px: grids collapse to one column, tables stack, no horizontal scroll.
  **A new grid needs its own mobile rule, and it must not be overridden by a
  later top-level declaration** — this bug has already happened once.
- Grep for `\bhe\b`, `\bhim\b`, `\bhis\b` and confirm every hit is a grammar
  example.
- No who-speaks cues in the toolkit notes; pronunciation-only items still say
  listen-and-repeat.
- The warm-up opens with four review questions on the last class, with no
  example answers.
- The toolkit has four blocks or fewer, counting anything carried over.
- The toolkit closes with a Language Tip, and it is about one rule, not the page.
- No Portuguese anywhere on the page.

## References

- `references/page-anatomy.md` — the HTML template, component class names, the
  navigation script, the widgets, registration, and mobile behaviour.
- `references/lesson-log.md` — what has been taught, what carried over, and what
  was cut from each page and why. Read before proposing a topic.
