/* Subject metadata – shown on the hub and in the subject header. */
Studovna.defineSubject({
  id: 'bpc-rr1',
  code: 'BPC-RR1',
  name: 'Řízení a regulace 1',
  status: 'done',
  description: 'Proč a jak funguje zpětná vazba: přenosy smyčky, ustálené odchylky, stabilita a Nyquistovo kritérium, kořenový hodograf, návrh PID ve frekvenční oblasti, diskrétní regulátory a rozvětvené obvody.',
  exam: {
    scope: 'summary',                // 'required' | 'topics' | 'summary'
    format: 'zápočet a zkouška: cvičení až 30 b (min. 10 b), písemná zkouška až 70 b',
    note: 'Ve zkoušce se hodně kreslí: frekvenční charakteristiky, hodografy, přechodové charakteristiky.'
  },
  required: false,
  group: 'control',
  study: { level: 'bc', year: 2, semester: 'winter', kind: 'required', state: true },
  tags: ['regulace', 'pid', 'nyquist', 'kořenový hodograf', 'psd'],
  colors: {
    acc:    ['#d81b3a', '#ed6178'],
    onAcc:  ['#ffffff', '#10191e'],
    acc2:   ['#1673b6', '#2395e7'],
    onAcc2: ['#ffffff', '#10191e']
  },
  updated: '2026-12'
});
