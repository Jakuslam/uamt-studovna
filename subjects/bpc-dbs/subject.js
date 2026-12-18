/* Subject metadata – shown on the hub and in the subject header. */
Studovna.defineSubject({
  id: 'bpc-dbs',
  code: 'BPC-DBS',
  name: 'Databázové systémy',
  status: 'empty',
  description: 'Architektura databázových systémů, relační algebra a relační model, funkční závislosti a normalizace, datové modely ERD a toky dat, jazyk SQL a správa práv a rolí. (rozpracováno – obsah zatím není zpracovaný)',
  exam: {
    scope: 'summary',                // 'required' | 'topics' | 'summary'
    format: 'zápočet a zkouška: projekt až 30 b, ústní zkouška až 70 b',
    note: 'Projekt musí splňovat integritu dat, řízení rolí a výstupní sestavy.'
  },
  required: false,
  group: 'informatics',
  study: { level: 'bc', year: 3, semester: 'summer', kind: 'elective-required' },
  tags: ['databáze', 'sql', 'relační model', 'normalizace'],
  colors: {
    acc:    ['#0f7d63', '#1ce3b5'],
    onAcc:  ['#ffffff', '#10191e'],
    acc2:   ['#4233e6', '#8b82f0'],
    onAcc2: ['#ffffff', '#10191e']
  },
  updated: '2026-12'
});
