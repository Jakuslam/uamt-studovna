/* Subject metadata – shown on the hub and in the subject header. */
Studovna.defineSubject({
  id: 'bpc-ald',
  code: 'BPC-ALD',
  name: 'Algoritmy a datové struktury',
  status: 'empty',
  description: 'Časová a paměťová složitost, abstraktní datové typy (zásobník, fronta, množina, halda, strom), iterátory, rekurze a algoritmy řazení a vyhledávání. (rozpracováno – obsah zatím není zpracovaný)',
  exam: {
    scope: 'summary',                // 'required' | 'topics' | 'summary'
    format: 'zápočet a zkouška: 2 testy ve cvičeních až 40 b (min. 15 b), písemná zkouška až 60 b (min. 20 b)',
    note: 'Počítačová cvičení jsou povinná.'
  },
  required: false,
  group: 'informatics',
  study: { level: 'bc', year: 1, semester: 'summer', kind: 'required' },
  tags: ['algoritmy', 'datové struktury', 'složitost'],
  colors: {
    acc:    ['#7e3adf', '#a977ee'],
    onAcc:  ['#ffffff', '#10191e'],
    acc2:   ['#187695', '#1cb1e3'],
    onAcc2: ['#ffffff', '#10191e']
  },
  updated: '2026-12'
});
