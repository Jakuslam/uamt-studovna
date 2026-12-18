/* Subject metadata – shown on the hub and in the subject header. */
Studovna.defineSubject({
  id: 'bpc-neo',
  code: 'BPC-NEO',
  name: 'Návrh elektronických obvodů',
  status: 'wip',
  description: 'Pasivní součástky, diody, tranzistory BJT a FET, operační zesilovače, stabilizátory, oscilátory, filtry, optoelektronika a speciální součástky – jak fungují a jak s nimi navrhnout obvod. (rozpracováno – další kapitoly přibudou)',
  exam: {
    scope: 'topics',                 // 'required' | 'topics' | 'summary'
    format: 'písemná, 70 b, 120 min: 3 příklady (15 + 15 + 10 b) a 6 ze 7 teoretických otázek po 5 b',
    note: 'Zápočet min. 15 z 30 b z testů ve cvičeních. Smí se oficiální výpočetní pomůcky VP-diody, VP-BJT, VP-FET.'
  },
  required: { name: 'Zkouškové okruhy', tag: 'okruh', dotTitle: 'téma ze zkouškových okruhů' },
  study: { level: 'bc', year: 2, semester: 'winter', kind: 'required' },
  tags: ['elektronika', 'tranzistory', 'operační zesilovače', 'napájecí zdroje'],
  colors: {
    acc:  ['#1f4fc4', '#6f9bff'],   // subject cobalt blue
    onAcc: ['#ffffff', '#10191e'],
    acc2: ['#be185d', '#f472b6'],   // rose
    onAcc2: ['#ffffff', '#10191e']
  },
  updated: '2026-12'
});