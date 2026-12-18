/* Subject metadata – shown on the hub and in the subject header. */
Studovna.defineSubject({
  id: 'bpc-via',
  code: 'BPC-VIA',
  name: 'Virtuální instrumentace v automatizaci',
  status: 'empty',
  description: 'Programování měřicích a automatizačních aplikací v grafickém prostředí LabVIEW, návrh virtuálních přístrojů a příprava na certifikaci CLAD. (rozpracováno – obsah zatím není zpracovaný)',
  exam: {
    scope: 'summary',                // 'required' | 'topics' | 'summary'
    format: 'klasifikovaný zápočet: 2 testy (2 × 15 b), úloha (20 b) a závěrečný test (50 b), min. 50 b',
    note: 'Povinná účast na cvičeních (tolerují se dvě omluvené absence).'
  },
  required: false,
  group: 'measurement',
  study: { level: 'bc', year: 2, semester: 'summer', kind: 'required' },
  tags: ['labview', 'virtuální instrumentace', 'měřicí systémy'],
  colors: {
    acc:    ['#896b0b', '#e8b717'],
    onAcc:  ['#ffffff', '#10191e'],
    acc2:   ['#5b2bee', '#9a7df2'],
    onAcc2: ['#ffffff', '#10191e']
  },
  updated: '2026-12'
});
