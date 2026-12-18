/* Subject metadata – shown on the hub and in the subject header. */
Studovna.defineSubject({
  id: 'mpc-tds',
  code: 'MPC-TDS',
  name: 'Teorie dynamických systémů',
  status: 'empty',
  description: 'Vstupně-výstupní a stavový popis spojitých i diskrétních dynamických systémů, kanonické formy, řiditelnost a pozorovatelnost, stavová zpětná vazba, stavové rekonstruktory a Kalmanův filtr. (rozpracováno – obsah zatím není zpracovaný)',
  exam: {
    scope: 'summary',                // 'required' | 'topics' | 'summary'
    format: 'zápočet a zkouška: cvičení až 15 b, projekt až 15 b, zkouška až 70 b',
    note: 'Podmínkou zápočtu je účast na cvičeních a zisk alespoň 10 b.'
  },
  required: false,
  group: 'control',
  study: { level: 'mgr', year: 1, semester: 'winter', kind: 'required', state: true },
  tags: ['stavový popis', 'řiditelnost', 'pozorovatelnost', 'kalmanův filtr'],
  colors: {
    acc:    ['#266dc9', '#5291e3'],
    onAcc:  ['#ffffff', '#10191e'],
    acc2:   ['#bf4824', '#e26e4b'],
    onAcc2: ['#ffffff', '#10191e']
  },
  updated: '2026-12'
});
