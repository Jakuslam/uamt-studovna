/* Subject metadata – shown on the hub and in the subject header. */
Studovna.defineSubject({
  id: 'mpc-por',
  code: 'MPC-POR',
  name: 'Vestavné systémy',
  status: 'empty',
  description: 'Programátorský model mikrokontroléru, adresovací módy, mapování periferií, čítače a časovače, přerušení, sériové sběrnice UART a I2C, programování v ISO C a úvod do RTOS a EMC. (rozpracováno – obsah zatím není zpracovaný)',
  exam: {
    scope: 'summary',                // 'required' | 'topics' | 'summary'
    format: 'zápočet a zkouška: testy ve cvičeních až 40 b (min. 20 b), zkouška až 60 b',
    note: 'Zápočet vyžaduje alespoň 20 bodů z laboratorních testů.'
  },
  required: false,
  group: 'industrial-automation',
  study: { level: 'mgr', year: 1, semester: 'summer', kind: 'required', state: true },
  tags: ['mikrokontroléry', 'i2c', 'uart', 'rtos'],
  colors: {
    acc:    ['#c83e1b', '#e96949'],
    onAcc:  ['#ffffff', '#10191e'],
    acc2:   ['#3558e3', '#7089ed'],
    onAcc2: ['#ffffff', '#10191e']
  },
  updated: '2026-12'
});
