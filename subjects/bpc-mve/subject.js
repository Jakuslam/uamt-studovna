/* Subject metadata – shown on the hub and in the subject header. */
Studovna.defineSubject({
  id: 'bpc-mve',
  code: 'BPC-MVE',
  name: 'Měření v elektrotechnice',
  status: 'empty',
  description: 'Chyby a nejistoty měření, A/D převodníky, analogové a digitální voltmetry, osciloskopy, spektrální analyzátory a měření proudu, výkonu, frekvence, fáze i pasivních veličin. (rozpracováno – obsah zatím není zpracovaný)',
  exam: {
    scope: 'summary',                // 'required' | 'topics' | 'summary'
    format: 'zápočet a zkouška: laboratoře až 40 b (min. 15 b), písemná zkouška až 60 b (min. 20 b)',
    note: 'Laboratorní výuka je povinná.'
  },
  required: false,
  group: 'measurement',
  study: { level: 'bc', year: 2, semester: 'winter', kind: 'required', state: true },
  tags: ['měření', 'nejistoty', 'osciloskopy', 'multimetry'],
  colors: {
    acc:    ['#0f7799', '#1cb1e3'],
    onAcc:  ['#ffffff', '#10191e'],
    acc2:   ['#d81556', '#eb5e8d'],
    onAcc2: ['#ffffff', '#10191e']
  },
  updated: '2026-12'
});
