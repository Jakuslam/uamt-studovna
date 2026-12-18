/* Subject metadata – shown on the hub and in the subject header. */
Studovna.defineSubject({
  id: 'mpc-rbt',
  code: 'MPC-RBT',
  name: 'Robotika',
  status: 'empty',
  description: 'Vývoj a softwarová koncepce mobilních robotů v ROS 2 a simulátorech, algoritmy pro lokalizaci, mapování, navigaci, řízení pohonů do žádané pózy a moderní přístupy v robotice. (rozpracováno – obsah zatím není zpracovaný)',
  exam: {
    scope: 'summary',                // 'required' | 'topics' | 'summary'
    format: 'zápočet a zkouška: laboratoře až 40 b, písemná zkouška až 60 b (min. 25 b)',
    note: 'Povinná účast na všech laboratořích a min. polovina bodů z každého cvičení.'
  },
  required: false,
  group: 'robotics',
  study: { level: 'mgr', year: 1, semester: 'summer', kind: 'elective-required' },
  tags: ['mobilní robotika', 'ros 2', 'lokalizace', 'navigace'],
  colors: {
    acc:    ['#527919', '#91d926'],
    onAcc:  ['#ffffff', '#10191e'],
    acc2:   ['#5541d8', '#9183e9'],
    onAcc2: ['#ffffff', '#10191e']
  },
  updated: '2026-12'
});
