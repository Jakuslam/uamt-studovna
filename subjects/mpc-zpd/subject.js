/* Subject metadata – shown on the hub and in the subject header. */
Studovna.defineSubject({
  id: 'mpc-zpd',
  code: 'MPC-ZPD',
  name: 'Sběr, analýza a zpracování dat',
  status: 'empty',
  description: 'Analýza digitálních signálů v časové a frekvenční oblasti, korelace a konvoluce, diskrétní Fourierova transformace (DFT), rychlé algoritmy FFT, waveletové transformace a digitální filtry FIR/IIR. (rozpracováno – obsah zatím není zpracovaný)',
  exam: {
    scope: 'summary',                // 'required' | 'topics' | 'summary'
    format: 'zápočet a zkouška: počítačová cvičení až 30 b, písemná zkouška až 70 b',
    note: 'Podrobnosti organizace výuky stanoví vyhláška garanta.'
  },
  required: false,
  group: 'measurement',
  study: { level: 'mgr', year: 1, semester: 'winter', kind: 'required', state: true },
  tags: ['zpracování signálů', 'dft', 'fft', 'digitální filtry'],
  colors: {
    acc:    ['#17798c', '#21bede'],
    onAcc:  ['#ffffff', '#10191e'],
    acc2:   ['#d5233a', '#e86475'],
    onAcc2: ['#ffffff', '#10191e']
  },
  updated: '2026-12'
});
