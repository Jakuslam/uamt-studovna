/* Subject metadata – shown on the hub and in the subject header. */
Studovna.defineSubject({
  id: 'bpc-sni',
  code: 'BPC-SNI',
  name: 'Snímače',
  status: 'empty',
  description: 'Statické a dynamické parametry snímačů, fyzikální principy a konstrukce snímačů polohy, rychlosti, zrychlení, síly, tlaku, průtoku i dotykového a bezkontaktního měření teploty. (rozpracováno – obsah zatím není zpracovaný)',
  exam: {
    scope: 'summary',                // 'required' | 'topics' | 'summary'
    format: 'zápočet a zkouška: laboratoře až 30 b, ústní zkouška až 70 b',
    note: 'Laboratorní výuka je povinná.'
  },
  required: false,
  group: 'measurement',
  study: { level: 'bc', year: 2, semester: 'summer', kind: 'required', state: true },
  tags: ['snímače', 'teplota', 'tlak', 'průtok'],
  colors: {
    acc:    ['#118036', '#1fe05f'],
    onAcc:  ['#ffffff', '#10191e'],
    acc2:   ['#9b35e3', '#b86feb'],
    onAcc2: ['#ffffff', '#10191e']
  },
  updated: '2026-12'
});
