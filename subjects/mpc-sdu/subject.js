/* Subject metadata – shown on the hub and in the subject header. */
Studovna.defineSubject({
  id: 'mpc-sdu',
  code: 'MPC-SDU',
  name: 'Systémy diskrétních událostí',
  status: 'empty',
  description: 'Modelování a řízení systémů diskrétních událostí: konečné automaty a formální jazyky, autonomní, časované a barevné Petriho sítě, hybridní systémy, Markovovy řetězce a systémy hromadné obsluhy. (rozpracováno – obsah zatím není zpracovaný)',
  exam: {
    scope: 'summary',                // 'required' | 'topics' | 'summary'
    format: 'zápočet a zkouška: projekt a testy ve cvičení až 30 b (min. 10 b), písemná zkouška až 70 b',
    note: 'Účast na povinné části výuky je podmínkou zápočtu.'
  },
  required: false,
  group: 'control',
  study: { level: 'mgr', year: 2, semester: 'winter', kind: 'elective-required' },
  tags: ['diskrétní události', 'petriho sítě', 'automaty', 'markovovy řetězce'],
  colors: {
    acc:    ['#6c3cdd', '#9e7ceb'],
    onAcc:  ['#ffffff', '#10191e'],
    acc2:   ['#17802f', '#21de4d'],
    onAcc2: ['#ffffff', '#10191e']
  },
  updated: '2026-12'
});
