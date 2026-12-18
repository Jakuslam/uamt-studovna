/* Subject metadata – shown on the hub and in the subject header. */
Studovna.defineSubject({
  id: 'mpc-stu',
  code: 'MPC-STU',
  name: 'Strojové učení',
  status: 'empty',
  description: 'Paradigmata strojového učení, teorie informace a statistika, klasifikace a předzpracování dat, rozhodovací stromy, odhad chyby modelu a evoluční algoritmy (genetické, diferenciální evoluce, ACO). (rozpracováno – obsah zatím není zpracovaný)',
  exam: {
    scope: 'summary',                // 'required' | 'topics' | 'summary'
    format: 'zápočet a zkouška: skupinový projekt až 40 b (min. 20 b), písemná zkouška až 60 b (min. 30 b)',
    note: 'Registrace a odevzdání skupinového projektu jsou povinné.'
  },
  required: false,
  group: 'vision',
  study: { level: 'mgr', year: 1, semester: 'summer', kind: 'required', state: true },
  tags: ['strojové učení', 'klasifikace', 'rozhodovací stromy', 'evoluční algoritmy'],
  colors: {
    acc:    ['#be1bc3', '#e54aeb'],
    onAcc:  ['#ffffff', '#10191e'],
    acc2:   ['#117b6a', '#19e6c4'],
    onAcc2: ['#ffffff', '#10191e']
  },
  updated: '2026-12'
});
