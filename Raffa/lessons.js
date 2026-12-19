/* ------------------------------------------------------------------
   Raffa's class list. Both Raffa/index.html and the teacher home page
   read it, so it works even when the pages are opened as files.

   TO ADD A NEW CLASS: copy one block below, change the values, done.
   - file:   name of the html file (must sit in the same folder)
   - title:  shown in orange
   - date:   day of the class, e.g. "21 August 2026"
   - desc:   one-line summary
   - soon:   set to true for a class that isn't ready yet (no link)
   - paid:   set to true once the class has been paid for (green corner)
   - free:   set to true for a class that isn't charged (left out of earnings)

   Lessons are numbered from 0 in the order they appear in this list,
   so just append new ones at the bottom.
------------------------------------------------------------------ */
window.LESSONS_BY_STUDENT = window.LESSONS_BY_STUDENT || {};
window.LESSONS_BY_STUDENT.Raffa = [
  {
    file: "lesson_plan_0.html",
    paid: true,
    free: true, // first class is free
    title: "Getting Started",
    date: "6 August 2026",
    desc: "Experimental lesson: talking about your work, upgrading everyday vocabulary, and defending decisions as CEO for a day.",
  },
  {
    file: "lesson_plan_1.html",
    paid: true,
    title: "Negotiation & Workplace Conflict",
    date: "14 August 2026",
    desc: "Diplomatic language for disagreement, pushing back politely, and holding your ground at the negotiation table.",
  },
  {
    file: "lesson_plan_2.html",
    paid: true,
    title: "Travel & Social Small Talk",
    date: "21 August 2026",
    desc: "Sounding natural on the road, opening conversations with strangers, and handling things when the trip goes wrong.",
  },
  {
    file: "lesson_plan_3.html",
    paid: true,
    title: "Presentations & Pitching",
    date: "29 August 2026",
    desc: "Holding the floor, signposting an argument, talking about numbers, and cutting a pitch from three minutes down to ten seconds.",
  },
  {
    file: "lesson_plan_4.html",
    paid: true,
    title: "Storytelling & Anecdotes",
    date: "10 September 2026",
    desc: "Telling a story that lands: setting the scene, switching into the present at the peak, and holding the thread while someone keeps interrupting.",
  },
  {
    file: "lesson_plan_5.html",
    paid: true,
    title: "Opinions & Disagreeing",
    date: "12 September 2026",
    desc: "Five strengths of disagreement, from barely hedged to flatly closed: conceding without losing the point, asking for the grounds, and arguing a side you don't hold.",
  },
  {
    file: "lesson_plan_6.html",
    paid: true,
    title: "Money, Prices & Value",
    date: "3 October 2026",
    desc: "The language of what things cost: five verdicts on a price, saying a figure without committing to it, and two conversations where the money is the problem.",
  },
  {
    file: "lesson_plan_7.html",
    paid: true,
    title: "Health & Feeling Rough",
    date: "8 October 2026",
    desc: "Saying what's wrong when you're ill: symptoms, five degrees of feeling awful, a question deck, and deciding when to ride it out and when to get it looked at.",
  },
  {
    file: "lesson_plan_8.html",
    paid: true,
    title: "People & Personality",
    date: "16 October 2026",
    desc: "Describing the people in your life beyond nice and friendly: five verdicts on a person, getting on and falling out, and deciding who you'd get on with.",
  },
  {
    file: "lesson_plan_9.html",
    paid: true,
    title: "What Would You Do?",
    date: "30 October 2026",
    desc: "Hypotheticals and dilemmas: saying yes, never and I'd be torn the way it's actually said, wish vs. hope, and three rounds of what-would-you-do.",
  },
  {
    file: "lesson_plan_10.html",
    paid: true,
    title: "Year in Review",
    date: "19 December 2026",
    desc: "Looking back on 2026 and ahead to 2027 — a short toolkit, make vs. do, and three rounds of conversation.",
  },
  {
    file: "lesson_plan_11.html",
    soon: true,
    paid: true,
    title: "Topic to be announced",
    date: "25 December 2026",
    desc: "Class booked and paid; the topic and page are still to come.",
  },
  {
    file: "lesson_plan_12.html",
    soon: true,
    paid: true,
    title: "Topic to be announced",
    date: "1 January 2027",
    desc: "Class booked and paid; the topic and page are still to come.",
  },
];
