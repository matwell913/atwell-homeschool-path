// Decision helper content. Each decision compares options side by side and
// says how each one plays out on the kid's route.
export const DECISIONS = {
  writing: {
    id: 'writing',
    title: 'Writing program',
    eyebrow: 'Open decision · from Amanda · before January',
    summary: "Needs basic, systematic lessons he can do on his own. IEW wasn't a fit.",
    subjectId: 'writing',
    options: [
      { id: 'eiw', name: 'Essentials in Writing', when: 'Start Level 5 in January. Replaces Fix It! and Building Writers.' },
      { id: 'hake', name: 'Hake Grammar & Writing', when: 'Finish this year as planned. Start Hake 6 in the fall.' },
    ],
    rows: [
      ['Program switches', ['None', 'One program from now through 12th'], ['One more, in 9th grade', 'Hake ends at 8th grade']],
      ['Starts', ['January 2027', 'About 9 more months of writing before high school'], ['August 2027', 'No mid-year change']],
      ['Emphasis', ['Writing-first', 'Grammar up front, then paragraphs and essays'], ['Grammar-first', 'Very thorough grammar, ~35 writing lessons a year']],
      ["Amanda's time", ['Low', 'Short video, then a workbook page'], ['Low', 'Student reads the lesson, works a problem set']],
      ['Fit for Joshua', ['A fresh format', 'Video-led, nothing like IEW'], ['Familiar format', 'Works like Saxon, which he already uses']],
      ['Grading help', ['Optional scoring service', 'For compositions, from 6th grade on'], ['Answer key', 'Essays graded at home']],
      ['Cost', ['Check current price', 'Per level, video access included'], ['Check current price', 'Per grade kit']],
    ],
    lean: {
      assoc: ['Leans: Essentials in Writing', 'One program all the way to Comp I, and more writing practice before the TSI test.'],
      some: ['About even', "There's time either way. Pick whichever Joshua enjoys more after a sample lesson."],
      hs: ['About even', "Hake's grammar depth is a real plus with no college deadline."],
    },
    tip: 'Both publishers post sample lessons. Have him try one of each before you decide.',
  },
};
