/* Subject metadata – shown on the hub and in the subject header. */
Studovna.defineSubject({
  id: 'mpc-ems',
  code: 'MPC-EMS',
  name: 'Elektronické měřicí systémy',
  status: 'empty',
  description: 'Automatizace měření a návrh měřicího řetězce: zdroje nejistot, vzorkování a aliasing, sběrnice RS-232/485, USB, GPIB, LAN, jazyk SCPI, drivery DAQmx, EMC a modulární systémy PXI/cDAQ. (rozpracováno – obsah zatím není zpracovaný)',
  exam: {
    scope: 'summary',                // 'required' | 'topics' | 'summary'
    format: 'zápočet a zkouška: testy v laboratoři až 30 b (min. 10 b), písemná zkouška až 70 b',
    note: 'Ze zkoušky (teorie 30 b + příklady 40 b) je nutné min. 50 % z obou částí.'
  },
  required: false,
  group: 'measurement',
  study: { level: 'mgr', year: 1, semester: 'summer', kind: 'required', state: true },
  tags: ['automatizace měření', 'měřicí sběrnice', 'scpi', 'pxi'],
  colors: {
    acc:    ['#916712', '#e0a01f'],
    onAcc:  ['#ffffff', '#10191e'],
    acc2:   ['#196dcc', '#4992e6'],
    onAcc2: ['#ffffff', '#10191e']
  },
  updated: '2026-12'
});
