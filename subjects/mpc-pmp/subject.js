/* Subject metadata – shown on the hub and in the subject header. */
Studovna.defineSubject({
  id: 'mpc-pmp',
  code: 'MPC-PMP',
  name: 'Pokročilé metody programování PLC',
  status: 'empty',
  description: 'Pokročilé programování PLC, mapování procesních a diagnostických dat ze sítí AS-Interface, DeviceNet a Ethernet/IP, bezpečnostní funkce v safety PLC, zabezpečení a automatické generování kódu. (rozpracováno – obsah zatím není zpracovaný)',
  exam: {
    scope: 'summary',                // 'required' | 'topics' | 'summary'
    format: 'zápočet a zkouška: projekt až 15 b (min. 10 b), test až 15 b, písemná až 50 b (min. 25 b), ústní až 20 b',
    note: 'Zkouška se skládá z písemné a ústní části.'
  },
  required: false,
  group: 'industrial-automation',
  study: { level: 'mgr', year: 2, semester: 'winter', kind: 'elective-required' },
  tags: ['plc', 'ethernet/ip', 'safety plc', 'zabezpečení kódu'],
  colors: {
    acc:    ['#a25e10', '#e68619'],
    onAcc:  ['#ffffff', '#10191e'],
    acc2:   ['#0d7a82', '#19d8e6'],
    onAcc2: ['#ffffff', '#10191e']
  },
  updated: '2026-12'
});
