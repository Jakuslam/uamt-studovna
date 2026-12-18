/* Subject metadata – shown on the hub and in the subject header. */
Studovna.defineSubject({
  id: 'mpc-opr',
  code: 'MPC-OPR',
  name: 'Optimalizace regulátorů',
  status: 'empty',
  description: 'Optimální ladění spojitých a diskrétních regulátorů PID, stavové řízení umístěním pólů, kompenzace dopravního zpoždění, kvadraticky optimální prediktivní řízení a Luenbergerův pozorovatel. (rozpracováno – obsah zatím není zpracovaný)',
  exam: {
    scope: 'summary',                // 'required' | 'topics' | 'summary'
    format: 'zápočet a zkouška: projekt a obhajoba až 30 b, kombinovaná zkouška až 70 b',
    note: 'Podrobnosti hodnocení stanoví vyhláška garanta.'
  },
  required: false,
  group: 'control',
  study: { level: 'mgr', year: 1, semester: 'winter', kind: 'elective-required' },
  tags: ['optimalizace', 'stavový regulátor', 'mpc', 'luenbergerův pozorovatel'],
  colors: {
    acc:    ['#d52050', '#ea6286'],
    onAcc:  ['#ffffff', '#10191e'],
    acc2:   ['#167890', '#1fbae0'],
    onAcc2: ['#ffffff', '#10191e']
  },
  updated: '2026-12'
});
