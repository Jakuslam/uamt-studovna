/* Subject metadata – shown on the hub and in the subject header. */
Studovna.defineSubject({
  id: 'bpc-rr1',
  code: 'BPC-RR1',
  name: 'Řízení a regulace 1',
  status: 'empty',
  description: 'Zpětnovazební regulační obvody, typy přenosů a odchylek, algebraická a frekvenční kritéria stability (Nyquist), metoda kořenového hodografu, PID a PSD regulátory. (rozpracováno – obsah zatím není zpracovaný)',
  exam: {
    scope: 'summary',                // 'required' | 'topics' | 'summary'
    format: 'zápočet a zkouška: cvičení a laboratoře až 30 b (min. 10 b), písemná zkouška až 70 b',
    note: 'Podmínkou zápočtu je účast na cvičeních a min. 10 bodů.'
  },
  required: false,
  group: 'control',
  study: { level: 'bc', year: 2, semester: 'summer', kind: 'required', state: true },
  tags: ['regulace', 'pid', 'stabilita', 'kořenový hodograf'],
  colors: {
    acc:    ['#d81b3a', '#ed6178'],
    onAcc:  ['#ffffff', '#10191e'],
    acc2:   ['#1673b6', '#2395e7'],
    onAcc2: ['#ffffff', '#10191e']
  },
  updated: '2026-12'
});
