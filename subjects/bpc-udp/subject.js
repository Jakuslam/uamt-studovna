/* Subject metadata – shown on the hub and in the subject header. */
Studovna.defineSubject({
  id: 'bpc-udp',
  code: 'BPC-UDP',
  name: 'Úvod do programování',
  status: 'empty',
  description: 'Reprezentace čísel a znaků v počítači, Von Neumannova architektura a základy programování v jazyce C – datové typy, operátory, větvení, cykly, funkce, pole, struktury a preprocesor. (rozpracováno – obsah zatím není zpracovaný)',
  exam: {
    scope: 'summary',                // 'required' | 'topics' | 'summary'
    format: 'zápočet a zkouška: cvičení až 50 b (min. 20 b), závěrečná zkouška až 50 b (min. 20 b)',
    note: 'Počítačová cvičení jsou povinná.'
  },
  required: false,
  group: 'informatics',
  study: { level: 'bc', year: 1, semester: 'winter', kind: 'required' },
  tags: ['jazyk c', 'číselné soustavy', 'datové typy'],
  colors: {
    acc:    ['#166fc8', '#3a93eb'],
    onAcc:  ['#ffffff', '#10191e'],
    acc2:   ['#0e7c60', '#17e8b4'],
    onAcc2: ['#ffffff', '#10191e']
  },
  updated: '2026-12'
});
