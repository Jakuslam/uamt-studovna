/* Subject metadata – shown on the hub and in the subject header. */
Studovna.defineSubject({
  id: 'bpc-pga',
  code: 'BPC-PGA',
  name: 'Programovatelné automaty',
  status: 'empty',
  description: 'Hardwarová konfigurace a programování PLC, adresace a zpracování analogových signálů, sekvenční programování, SCADA a OPC, standardy IEC 61512, IEC 62264 a safety PLC. (rozpracováno – obsah zatím není zpracovaný)',
  exam: {
    scope: 'summary',                // 'required' | 'topics' | 'summary'
    format: 'zápočet a zkouška: laboratoře až 30 b (min. 15 b), písemná zkouška až 40 b (min. 20 b), ústní až 30 b (min. 15 b)',
    note: 'Pro postup k ústní části je potřeba alespoň 20 b z písemné části.'
  },
  required: false,
  group: 'industrial-automation',
  study: { level: 'bc', year: 3, semester: 'summer', kind: 'elective-required' },
  tags: ['plc', 'scada', 'opc', 'isa-88'],
  colors: {
    acc:    ['#0f73ae', '#179be8'],
    onAcc:  ['#ffffff', '#10191e'],
    acc2:   ['#a75b0e', '#e88017'],
    onAcc2: ['#ffffff', '#10191e']
  },
  updated: '2026-12'
});
