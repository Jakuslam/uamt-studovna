/* Subject metadata – shown on the hub and in the subject header. */
Studovna.defineSubject({
  id: 'bpc-i40',
  code: 'BPC-I40',
  name: 'Průmysl 4.0 - Virtuální výroba',
  status: 'empty',
  description: 'Koncept Průmyslu 4.0, digitální výroba, PLM, návrh layoutu robotických linek, jejich simulace a virtuální zprovoznění pomocí reálného PLC. (rozpracováno – obsah zatím není zpracovaný)',
  exam: {
    scope: 'summary',                // 'required' | 'topics' | 'summary'
    format: 'zápočet: odevzdání všech protokolů z laboratoří a vypracování s obhajobou projektu',
    note: 'Laboratorní cvičení jsou zaměřená na virtuální zprovoznění.'
  },
  required: false,
  group: 'industrial-automation',
  study: { level: 'bc', year: 3, semester: 'winter', kind: 'elective-required' },
  tags: ['průmysl 4.0', 'virtuální výroba', 'plm', 'digitální dvojče'],
  colors: {
    acc:    ['#0c7b77', '#1ce3dc'],
    onAcc:  ['#ffffff', '#10191e'],
    acc2:   ['#da1626', '#ec626e'],
    onAcc2: ['#ffffff', '#10191e']
  },
  updated: '2026-12'
});
