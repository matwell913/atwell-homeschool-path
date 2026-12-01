// Kids in the app. Only Joshua has data so far; Hallie and Parks are "coming soon".
export const KIDS = [
  { id: 'joshua', name: 'Joshua', grade: 5, classOf: 2034, ready: true },
  { id: 'hallie', name: 'Hallie', grade: 3, classOf: 2036, ready: false },
  { id: 'parks', name: 'Parks', grade: 1, classOf: 2038, ready: false },
];

export const ROUTES = [
  { id: 'assoc', label: 'Associate degree', end: ['Associate degree', '~60 college hours by graduation'] },
  { id: 'some', label: 'A few college classes', end: ['Head start', 'A few college credits banked'] },
  { id: 'hs', label: 'High school only', end: ['Graduate', 'Ready for college or career'] },
];

// First grade in each kid's plan is their current grade. Joshua's plan runs 5th to 12th.
export const GRADES = [5, 6, 7, 8, 9, 10, 11, 12];

const bibleHS = ['Apologetics', 'Church history', 'Bible & ethics', 'Capstone'];

// Writing depends on the open writing decision (null = still deciding).
const WRITING = {
  undecided: {
    early: ['Fix It! + Bldg Writers', 'Deciding', 'Deciding', 'Deciding'],
    late: { assoc: ['Essay Writing', 'DC Comp I', 'DC Comp II', 'DC elective'], some: ['Essay Writing', 'Research writing', 'TSI + comp prep', 'DC Comp I'], hs: ['Essay Writing', 'Research writing', 'Rhetoric', 'Senior thesis'] },
  },
  eiw: {
    early: ['EIW 5 from Jan', 'EIW 6', 'EIW 7', 'EIW 8'],
    late: { assoc: ['EIW 9', 'DC Comp I', 'DC Comp II', 'DC elective'], some: ['EIW 9', 'EIW 10', 'EIW 11', 'DC Comp I'], hs: ['EIW 9', 'EIW 10', 'EIW 11', 'EIW 12'] },
  },
  hake: {
    early: ['Fix It! + Bldg Writers', 'Hake G&W 6', 'Hake G&W 7', 'Hake G&W 8'],
    late: { assoc: ['New program', 'DC Comp I', 'DC Comp II', 'DC elective'], some: ['New program', 'Choose', 'Choose', 'DC Comp I'], hs: ['New program', 'Choose', 'Choose', 'Choose'] },
  },
};

export const SUBJECT_COLORS = {
  dark: { math: '#0A84FF', writing: '#FF9F0A', literature: '#BF5AF2', science: '#30D158', history: '#FFD60A', bible: '#8E8E93', stem: '#64D2FF' },
  light: { math: '#0071E3', writing: '#C25E00', literature: '#8944AB', science: '#248A3D', history: '#9A7400', bible: '#6E6E73', stem: '#0071A4' },
};

const JOSHUA_SUBJECTS = [
  { id: 'math', name: 'Math', now: 'Saxon Math 6/5', status: 'Strong',
    note: 'Strong in geometry and number sense. Algebraic thinking (216) is the next area to grow on the way to Algebra 1.',
    early: ['Saxon 6/5', 'Saxon 7/6', 'Saxon 8/7', 'Algebra 1'],
    late: { assoc: ['Geometry', 'Algebra 2', 'DC College Algebra', 'DC Precalculus'], some: ['Geometry', 'Algebra 2', 'Precalculus', 'DC College Algebra'], hs: ['Geometry', 'Algebra 2', 'Precalculus', 'Calculus'] } },
  { id: 'writing', name: 'Writing & grammar', now: 'Fix It! Grammar 2 · Building Writers · spelling lists', status: 'Growing',
    note: 'Needs basic, systematic lessons he can do on his own. The program choice is in Open decisions.', writing: true },
  { id: 'literature', name: 'Literature', now: 'TTC Literature & Writing class', status: 'Strong',
    note: 'Reading at the 87th percentile; literary text is his strongest area.',
    early: ['TTC Lit & Writing', 'TTC Lit & Writing', 'Jr. High Lit', 'Lit analysis'],
    late: { assoc: ['Intro to Lit', 'British Lit', 'DC Lit survey', 'DC Lit survey II'], some: ['Intro to Lit', 'British Lit', 'American Lit', 'Lit analysis'], hs: ['Intro to Lit', 'British Lit', 'American Lit', 'World Lit'] } },
  { id: 'science', name: 'Science', now: 'TTC science class · Apologia', status: 'Steady',
    note: 'His engineering interest could steer later electives.',
    early: ['TTC + Apologia', 'TTC Anatomy', 'Explore Science', 'Physical Science'],
    late: { assoc: ['Biology', 'Chemistry', 'DC Biology', 'DC Physics'], some: ['Biology', 'Chemistry', 'Physics', 'Engineering sci'], hs: ['Biology', 'Chemistry', 'Physics', 'Engineering sci'] } },
  { id: 'history', name: 'History & geography', now: 'TGTB Founders · 50 states', status: 'Steady',
    note: 'TTC rotates its high school history courses by year.',
    early: ['Founders + 50 states', 'TTC History', 'Texas History', 'World History'],
    late: { assoc: ['World History', 'DC US History I', 'DC US History II', 'DC Government'], some: ['World History', 'US History', 'Gov & Econ', 'DC US History I'], hs: ['World History', 'US History', 'Government', 'Economics'] } },
  { id: 'bible', name: 'Bible', now: 'More Than a Story – Old Testament', status: 'Steady',
    note: 'Later years are open.',
    early: ['More Than a Story', 'Choose', 'Choose', 'Choose'],
    late: { assoc: bibleHS, some: bibleHS, hs: bibleHS } },
  { id: 'stem', name: 'Tech & STEM', now: 'Minecraft Education · TypingClub · piano', status: 'Strong',
    note: 'Loves Minecraft Education, a natural on-ramp to engineering.',
    early: ['Minecraft Ed + typing', 'Coding basics', 'Robotics', 'CAD + design'],
    late: { assoc: ['Coding / CAD', 'DC Intro computing', 'DC Eng. elective', 'DC elective'], some: ['Coding / CAD', 'Robotics', 'Engineering design', 'Capstone build'], hs: ['Coding / CAD', 'Robotics', 'Engineering design', 'Capstone build'] } },
];

// A subject's eight steps (grades 5–12) for a route and writing choice.
export function subjectSteps(subject, route, writingChoice) {
  if (subject.writing) {
    const w = WRITING[writingChoice || 'undecided'];
    return w.early.concat(w.late[route]);
  }
  return subject.early.concat(subject.late[route]);
}

export const JOSHUA = {
  id: 'joshua',
  name: 'Joshua',
  meta: '5th grade · Class of 2034',
  defaultRoute: 'assoc',
  quarter: 'Winter · Q2 2026',
  map: [
    { subject: 'Reading', rit: 222, pct: 87, tone: 'green', bars: [['Literary', 229], ['Vocabulary', 221], ['Informational', 219]] },
    { subject: 'Math', rit: 225, pct: 80, tone: 'accent', bars: [['Geometry', 235], ['Number', 233], ['Measurement', 222], ['Algebraic', 216, 'grow']] },
  ],
  mapDate: 'MAP spring 2026 (4th grade)',
  subjects: JOSHUA_SUBJECTS,
  decisions: [{ id: 'writing', title: 'Writing program', text: 'Essentials in Writing in January, or Hake Grammar & Writing 6 next fall.' }],
  focus: ['Settle the writing program', 'Algebraic-thinking practice alongside Saxon', 'Note what he loved this quarter'],
  milestones: (route) => [
    { grade: 5, label: 'MAP every spring' },
    { grade: 8, label: 'PSAT 8/9' },
    { grade: route === 'assoc' ? 9 : 11, label: route === 'hs' ? 'SAT / ACT' : 'TSI test' },
    { grade: 12, label: 'Graduate 2034' },
  ],
};
