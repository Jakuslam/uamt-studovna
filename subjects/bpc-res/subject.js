/* Subject metadata – shown on the hub and in the subject header. */
Studovna.defineSubject({
  id: 'bpc-res',
  code: 'BPC-RES',
  name: 'Resilientní systémy',
  status: 'empty',
  description: 'Spolehlivost, robustnost a odolnost systémů, kvalitativní a kvantitativní analýza rizik, funkční bezpečnost, Safety II, lidský faktor a základy kybernetické bezpečnosti. (rozpracováno – obsah zatím není zpracovaný)',
  exam: {
    scope: 'summary',                // 'required' | 'topics' | 'summary'
    format: 'zápočet: průběžné a závěrečný písemný test, potřeba získat více než 50 b',
    note: 'Každý test má opravný termín.'
  },
  required: false,
  group: 'industrial-automation',
  study: { level: 'bc', year: 3, semester: 'winter', kind: 'required' },
  tags: ['resilience', 'analýza rizik', 'funkční bezpečnost', 'kyberbezpečnost'],
  colors: {
    acc:    ['#d31a70', '#e95d9f'],
    onAcc:  ['#ffffff', '#10191e'],
    acc2:   ['#0f7d58', '#1fe0a0'],
    onAcc2: ['#ffffff', '#10191e']
  },
  updated: '2026-12'
});
