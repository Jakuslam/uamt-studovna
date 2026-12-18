/* Subject metadata – shown on the hub and in the subject header. */
Studovna.defineSubject({
  id: 'mpc-sab',
  code: 'MPC-SAB',
  name: 'Funkční bezpečnost v průmyslové automatizaci',
  status: 'empty',
  description: 'Legislativa strojních zařízení (CE), posouzení rizik podle ČSN EN 12100, metodiky PL (ISO 13849-1) a SIL (IEC 62061), vývoj bezpečnostního softwaru a nástroje SISTEMA. (rozpracováno – obsah zatím není zpracovaný)',
  exam: {
    scope: 'summary',                // 'required' | 'topics' | 'summary'
    format: 'zápočet a zkouška: projekt až 15 b (min. 10 b), test až 15 b, ústní zkouška až 70 b (min. 35 b)',
    note: 'Posuzování rizik a bezpečnost podle ČSN EN ISO 13849-1 a IEC 62061.'
  },
  required: false,
  group: 'industrial-automation',
  study: { level: 'mgr', year: 1, semester: 'winter', kind: 'elective-required' },
  tags: ['funkční bezpečnost', 'sil', 'pl', 'posouzení rizik'],
  colors: {
    acc:    ['#bb4c0c', '#ee6517'],
    onAcc:  ['#ffffff', '#10191e'],
    acc2:   ['#087d65', '#12edc1'],
    onAcc2: ['#ffffff', '#10191e']
  },
  updated: '2026-12'
});
