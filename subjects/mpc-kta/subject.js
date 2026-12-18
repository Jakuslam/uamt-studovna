/* Subject metadata – shown on the hub and in the subject header. */
Studovna.defineSubject({
  id: 'mpc-kta',
  code: 'MPC-KTA',
  name: 'Komunikační technologie v automatizaci',
  status: 'empty',
  description: 'Otevřená komunikace a vrstvy ISO/OSI v distribuovaných řídicích systémech: vedení a zakončení sběrnic, rozhraní RS-232 a RS-485, sběrnice CAN, CAN FD a LIN, průmyslový Ethernet a bezdrátové sítě. (rozpracováno – obsah zatím není zpracovaný)',
  exam: {
    scope: 'summary',                // 'required' | 'topics' | 'summary'
    format: 'zápočet a zkouška: laboratoře až 30 b, písemná část až 50 b (min. 24 b), ústní až 20 b (min. 10 b)',
    note: 'Laboratoře jsou povinné; žádné dvě otázky v písemné části nesmí být za 0 b.'
  },
  required: false,
  group: 'industrial-automation',
  study: { level: 'mgr', year: 1, semester: 'summer', kind: 'elective-required' },
  tags: ['průmyslové sítě', 'rs-485', 'can', 'ethernet'],
  colors: {
    acc:    ['#167c71', '#21decb'],
    onAcc:  ['#ffffff', '#10191e'],
    acc2:   ['#a55c1d', '#de7921'],
    onAcc2: ['#ffffff', '#10191e']
  },
  updated: '2026-12'
});
