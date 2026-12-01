// One shared catalog of descriptions for every subject, curriculum and course
// label in the app. describe(label, grade) returns what the info modal shows.
const DC_DETAIL = {
  'Comp I': 'Usually ENGL 1301, first-semester college writing: essays and the writing process.',
  'Comp II': 'Usually ENGL 1302: argument and research writing.',
  'College Algebra': 'Usually MATH 1314, the most common first college math course.',
  Precalc: 'Usually MATH 2412, preparation for calculus.',
  'US History': 'Usually HIST 1301 and 1302, the two-semester US history survey.',
  Government: 'Usually GOVT 2305, federal government.',
};

const teach = (v) => ({ k: 'Parent teaching', v });
const format = (v) => ({ k: 'Format', v });

const ENTRIES = [
  ['Saxon', (L) => ({
    kind: 'Math curriculum',
    title: 'Saxon Math ' + L.replace('Saxon', '').replace('Math', '').trim(),
    body: 'Saxon teaches a little new each day and keeps reviewing everything learned before (incremental development and continual review). Each lesson is a short teaching section plus a mixed practice set, with regular cumulative tests. 6/5 is usually 5th grade, 7/6 is 6th, and 8/7 is 7th.',
    meta: [teach('Low to medium'), format('Textbook + daily problem set')],
  })],
  ['EIW', (L) => ({
    kind: 'Writing curriculum',
    title: 'Essentials in Writing ' + L.replace('EIW', '').replace('from Jan', '').trim(),
    body: 'Video-based writing program. Each day he watches a short lesson, then completes a workbook page. Each level starts by reviewing grammar, then moves into paragraphs and compositions. Levels run through 12th grade, and the high school levels cover essays and a research paper.',
    meta: [teach('Low'), format('Video + workbook'), { k: 'Grading help', v: 'Optional scoring service (Level 6+)' }],
  })],
  ['Hake', (L) => ({
    kind: 'Grammar & writing curriculum',
    title: 'Hake Grammar & Writing ' + L.replace('Hake', '').replace('G&W', '').trim(),
    body: 'Grammar, writing, spelling and vocabulary taught the Saxon way: a new concept each day plus continual review. A separate writing workbook has about 35 lessons a year, building up to the complete essay. The series covers grades 3 to 8.',
    meta: [teach('Low'), format('Textbook + writing workbook')],
  })],
  ['Fix It', () => ({
    kind: 'Grammar & writing',
    title: 'Fix It! Grammar + Building Writers',
    body: 'Fix It! Grammar (from IEW): he edits one sentence a day from an ongoing story, learning grammar and punctuation in context. Building Writers is a Handwriting Without Tears writing workbook. Both are used this year, along with 5th grade spelling lists.',
    meta: [teach('Low to medium'), format('Workbook')],
  })],
  ['Apologia', () => ({
    kind: 'Science',
    title: 'TTC science class + Apologia',
    body: 'Onsite science class at the Training Center (TTC), with Apologia as a curriculum resource. Apologia is a Christian science curriculum written in a conversational style, with experiments and notebooking.',
    meta: [teach('TTC teacher leads'), format('Weekly class + home work')],
  })],
  ['TTC', (L) => ({
    kind: 'Training Center class',
    title: L.replace('TTC', 'TTC ').replace('  ', ' ').trim(),
    body: "An onsite class at the Training Center (TTC). A TTC teacher leads the class each week, and work continues at home. Check TTC's class list each spring, since some courses rotate by year.",
    meta: [teach('TTC teacher leads'), format('Weekly class')],
  })],
  ['More Than a Story', () => ({
    kind: 'Bible curriculum',
    title: 'More Than a Story: Old Testament',
    body: 'Bible curriculum by Sally Michael that walks through the Old Testament as one connected story pointing to Christ.',
    meta: [format('Read-aloud lessons')],
  })],
  ['Founders', () => ({
    kind: 'History & geography',
    title: 'Constitution & Founding Fathers',
    body: 'A The Good and the Beautiful history unit on the Constitution and the Founding Fathers, alongside an ongoing 50-states geography study.',
    meta: [format('Open-and-go unit')],
  })],
  ['Minecraft', () => ({
    kind: 'Tech & STEM',
    title: 'Minecraft Education + TypingClub',
    body: 'Minecraft Education is the classroom edition of Minecraft, with lessons in coding, engineering and design. Paired with TypingClub (15 minutes a day) and weekly piano lessons.',
    meta: [format('Self-paced')],
  })],
];

export function describe(label, grade, currentGrade = 5) {
  const L = String(label || '').trim();
  const g = grade ? 'Grade ' + grade : '';
  const has = (x) => L.includes(x);

  if (L.startsWith('DC ')) {
    const key = Object.keys(DC_DETAIL).find(has) || (has('US Hist') ? 'US History' : null);
    return {
      kind: 'Dual credit · Lone Star College', title: L.slice(3), tag: 'Dual credit',
      body: (key ? DC_DETAIL[key] + ' ' : '') + 'One course earns both high school and college credit. Tuition is waived; fees and books are not. He needs a C or better to stay eligible.',
      meta: [{ k: 'Status', v: 'Placeholder, confirm with an LSC advisor' }, { k: 'Year', v: g }],
    };
  }
  if (L === 'Choose' || L === 'New program') {
    return { kind: 'Open slot', title: L === 'New program' ? 'New writing program' : 'Not chosen yet', tag: 'Open',
      body: L === 'New program' ? 'Hake ends at 8th grade, so this year needs a new writing program.' : 'Pick a curriculum for this year during a review, and its description will show here.',
      meta: [{ k: 'Year', v: g }] };
  }
  if (L === 'Deciding') {
    return { kind: 'Open decision', title: 'Writing program', tag: 'Deciding',
      body: 'This year depends on the writing decision: Essentials in Writing starting in January, or Hake Grammar & Writing in the fall. Compare them from Open decisions on the home screen.',
      meta: [{ k: 'Year', v: g }] };
  }
  const hit = ENTRIES.find(([k]) => has(k));
  const isNow = grade === currentGrade;
  if (hit) return { tag: isNow ? 'Using now' : 'Planned', ...hit[1](L), metaYear: g };
  return { kind: 'Planned course', title: L, tag: 'Planned',
    body: 'A placeholder for this year. When you choose a curriculum for it during a review, its description will show here.',
    meta: [{ k: 'Year', v: g }] };
}
