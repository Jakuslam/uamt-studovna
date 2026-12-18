/* Subject metadata – shown on the hub and in the subject header. */
Studovna.defineSubject({
  id: 'bpc-mic',
  code: 'BPC-MIC',
  name: 'Vestavné systémy a mikroprocesory',
  status: 'empty',
  description: 'Architektura mikroprocesorů a mikrokontrolérů, instrukční soubory, zásobník, paměťově mapované periferie, přerušení, DMA, časovače, A/D převodníky a programování v assembleru a C. (rozpracováno – obsah zatím není zpracovaný)',
  exam: {
    scope: 'summary',                // 'required' | 'topics' | 'summary'
    format: 'zápočet a zkouška: cvičení až 40 b (min. 20 b), ústní zkouška až 60 b (min. 30 b)',
    note: 'Počítačová cvičení jsou povinná.'
  },
  required: false,
  group: 'digital-systems',
  study: { level: 'bc', year: 2, semester: 'summer', kind: 'required', state: true },
  tags: ['mikrokontroléry', 'vestavné systémy', 'assembler', 'přerušení'],
  colors: {
    acc:    ['#c04511', '#eb6830'],
    onAcc:  ['#ffffff', '#10191e'],
    acc2:   ['#0e74a7', '#17a2e8'],
    onAcc2: ['#ffffff', '#10191e']
  },
  updated: '2026-12'
});
