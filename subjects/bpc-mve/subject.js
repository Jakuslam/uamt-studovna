/* Subject metadata – shown on the hub and in the subject header. */
Studovna.defineSubject({
  id: 'bpc-mve',
  code: 'BPC-MVE',
  name: 'Měření v elektrotechnice',
  status: 'done',
  description: 'Chyby a nejistoty měření, A/D převodníky, analogové a digitální voltmetry, osciloskopy, spektrální analyzátory a měření proudu, výkonu, frekvence, fáze i pasivních veličin.',
  exam: {
    scope: 'summary',                // 'required' | 'topics' | 'summary'
    format: 'zápočet a zkouška: laboratoře až 40 b (min. 15 b), písemná zkouška až 60 b (min. 20 b, 90 min)',
    note: 'Laboratorní výuka je povinná.'
  },
  required: { name: 'Státnicové okruhy', tag: 'státnice', dotTitle: 'téma ze státnicových okruhů' },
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
