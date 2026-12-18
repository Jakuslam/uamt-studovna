/* Subject metadata – shown on the hub and in the subject header. */
Studovna.defineSubject({
  id: 'mpc-map',
  code: 'MPC-MAP',
  name: 'Pokročilé metody mapování a sebelokalizace v robotice',
  status: 'empty',
  description: 'Pravděpodobnostní modely senzorů a pohybu mobilních robotů, lokalizace pomocí částicového filtru, Kalmanova a rozšířeného Kalmanova filtru (EKF), plánování trajektorie a algoritmy SLAM. (rozpracováno – obsah zatím není zpracovaný)',
  exam: {
    scope: 'summary',                // 'required' | 'topics' | 'summary'
    format: 'klasifikovaný zápočet: laboratoře až 50 b, závěrečný projekt až 50 b (min. 20 b)',
    note: 'Účast na laboratorní výuce je povinná.'
  },
  required: false,
  group: 'robotics',
  study: { level: 'mgr', year: 2, semester: 'summer', kind: 'elective-required' },
  tags: ['slam', 'částicový filtr', 'ekf', 'sebelokalizace'],
  colors: {
    acc:    ['#137b7e', '#1fdae0'],
    onAcc:  ['#ffffff', '#10191e'],
    acc2:   ['#8137e1', '#a976ec'],
    onAcc2: ['#ffffff', '#10191e']
  },
  updated: '2026-12'
});
