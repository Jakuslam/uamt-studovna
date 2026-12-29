/* Subject metadata – shown on the hub and in the subject header. */
Studovna.defineSubject({
  id: 'mpc-mid',
  code: 'MPC-MID',
  name: 'Modelování a identifikace',
  status: 'done',
  description: 'Jak z naměřených dat udělat model: odezva na skok, korelace a spektra, PRBS, nejmenší čtverce i rekurzivně, pomocné proměnné, modely šumu, ověření modelu, uzavřená smyčka, nelineární modely a neuronové sítě. Vše s ukázkami na datech se šumem.',
  exam: {
    scope: 'summary',                // 'required' | 'topics' | 'summary'
    format: 'zápočet a zkouška: cvičení až 15 b, projekt až 15 b, zkouška až 70 b',
    note: 'Podmínkou zápočtu je účast na cvičeních a min. 10 bodů.'
  },
  required: false,
  group: 'control',
  study: { level: 'mgr', year: 2, semester: 'winter', kind: 'elective-required' },
  tags: ['identifikace systémů', 'arx', 'metoda nejmenších čtverců', 'rekurzivní odhad', 'pomocné proměnné', 'prbs'],
  colors: {
    acc:    ['#1976a4', '#1fa0e0'],
    onAcc:  ['#ffffff', '#10191e'],
    acc2:   ['#ce1f7c', '#e95ba7'],
    onAcc2: ['#ffffff', '#10191e']
  },
  updated: '2026-12'
});
