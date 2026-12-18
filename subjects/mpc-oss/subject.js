/* Subject metadata – shown on the hub and in the subject header. */
Studovna.defineSubject({
  id: 'mpc-oss',
  code: 'MPC-OSS',
  name: 'Operační systémy a sítě',
  status: 'empty',
  description: 'Principy operačních systémů (procesy, vlákna, synchronizace, správa paměti, souborové systémy, virtualizace) a počítačové sítě (Ethernet, VLAN, PoE, TCP/IP, směrování, IPv6). (rozpracováno – obsah zatím není zpracovaný)',
  exam: {
    scope: 'summary',                // 'required' | 'topics' | 'summary'
    format: 'zápočet a zkouška: cvičení a test až 30 b, ústní zkouška až 70 b',
    note: 'Počítačová cvičení jsou povinná.'
  },
  required: false,
  group: 'informatics',
  study: { level: 'mgr', year: 1, semester: 'winter', kind: 'elective-required' },
  tags: ['operační systémy', 'vlákna', 'tcp/ip', 'ethernet'],
  colors: {
    acc:    ['#3e4bda', '#7e87ea'],
    onAcc:  ['#ffffff', '#10191e'],
    acc2:   ['#187e48', '#24db79'],
    onAcc2: ['#ffffff', '#10191e']
  },
  updated: '2026-12'
});
