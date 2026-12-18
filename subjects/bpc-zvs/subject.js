/* Subject metadata – shown on the hub and in the subject header. */
Studovna.defineSubject({
  id: 'bpc-zvs',
  code: 'BPC-ZVS',
  name: 'Zpracování vícerozměrných signálů',
  status: 'empty',
  description: 'Pořízení a číslicové zpracování 1D časových a 2D obrazových signálů, diskrétní obraz, jasové a geometrické transformace, filtrace šumu a detekce hran a rohů. (rozpracováno – obsah zatím není zpracovaný)',
  exam: {
    scope: 'summary',                // 'required' | 'topics' | 'summary'
    format: 'zápočet a zkouška: počítačová cvičení až 40 b (min. 20 b), písemná zkouška až 60 b (min. 30 b)',
    note: 'Ke splnění je nutné získat alespoň polovinu bodů v obou částech.'
  },
  required: false,
  group: 'vision',
  study: { level: 'bc', year: 3, semester: 'summer', kind: 'required', state: true },
  tags: ['zpracování obrazu', 'filtrace', 'detekce hran'],
  colors: {
    acc:    ['#a235e1', '#bd6bed'],
    onAcc:  ['#ffffff', '#10191e'],
    acc2:   ['#147887', '#1cc8e3'],
    onAcc2: ['#ffffff', '#10191e']
  },
  updated: '2026-12'
});
