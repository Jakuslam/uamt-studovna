/* Subject metadata – shown on the hub and in the subject header. */
Studovna.defineSubject({
  id: 'mpc-sps',
  code: 'MPC-SPS',
  name: 'Speciální snímače',
  status: 'empty',
  description: 'Polovodičové, optoelektrické, MEMS a vláknové snímače (Hallův jev, AMR/GMR, záření, mechanické veličiny, chemické a biosnímače), úprava výstupních signálů a inteligentní snímače. (rozpracováno – obsah zatím není zpracovaný)',
  exam: {
    scope: 'summary',                // 'required' | 'topics' | 'summary'
    format: 'zápočet a zkouška: laboratoře a projekt až 40 b, písemná zkouška až 50 b (min. 25 b), ústní až 10 b',
    note: 'Účast na laboratorních cvičeních a předvedení projektu jsou povinné.'
  },
  required: false,
  group: 'measurement',
  study: { level: 'mgr', year: 1, semester: 'winter', kind: 'elective-required' },
  tags: ['polovodičové snímače', 'optoelektronika', 'vláknové snímače', 'mems'],
  colors: {
    acc:    ['#187e59', '#26d997'],
    onAcc:  ['#ffffff', '#10191e'],
    acc2:   ['#a734d8', '#c16ce5'],
    onAcc2: ['#ffffff', '#10191e']
  },
  updated: '2026-12'
});
