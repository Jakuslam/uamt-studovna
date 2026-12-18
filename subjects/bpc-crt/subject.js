/* Subject metadata – shown on the hub and in the subject header. */
Studovna.defineSubject({
  id: 'bpc-crt',
  code: 'BPC-CRT',
  name: 'Číslicová řídicí technika',
  status: 'empty',
  description: 'Identifikace systémů (metoda nejmenších čtverců), realizace a optimalizace spojitých i diskrétních PID/PSD regulátorů, řízení technologických procesů, RTOS, filtrace a styk s prostředím. (rozpracováno – obsah zatím není zpracovaný)',
  exam: {
    scope: 'summary',                // 'required' | 'topics' | 'summary'
    format: 'zápočet a zkouška: laboratoře až 5 b, projekty až 35 b, kombinovaná zkouška až 60 b',
    note: 'Laboratorní cvičení jsou povinná.'
  },
  required: false,
  group: 'control',
  study: { level: 'bc', year: 3, semester: 'summer', kind: 'elective-required' },
  tags: ['číslicové řízení', 'psd regulátor', 'identifikace', 'rtos'],
  colors: {
    acc:    ['#cc3517', '#e9684e'],
    onAcc:  ['#ffffff', '#10191e'],
    acc2:   ['#0e7c6d', '#1ce3c8'],
    onAcc2: ['#ffffff', '#10191e']
  },
  updated: '2026-12'
});
