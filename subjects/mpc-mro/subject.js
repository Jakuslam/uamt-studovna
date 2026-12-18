/* Subject metadata – shown on the hub and in the subject header. */
Studovna.defineSubject({
  id: 'mpc-mro',
  code: 'MPC-MRO',
  name: 'Moderní průmyslová robotika',
  status: 'empty',
  description: 'Kinematické konfigurace stacionárních průmyslových robotů, Denavit-Hartenbergova konvence, přímá a inverzní kinematika, singularity, identifikace DH parametrů, plánování dráhy a řízení v kloubovém i kartézském prostoru. (rozpracováno – obsah zatím není zpracovaný)',
  exam: {
    scope: 'summary',                // 'required' | 'topics' | 'summary'
    format: 'klasifikovaný zápočet: dva projekty (2 × 40 b) a diskuse nad problémem (20 b)',
    note: 'Přednášky i laboratoře jsou nepovinné.'
  },
  required: false,
  group: 'robotics',
  study: { level: 'mgr', year: 2, semester: 'summer', kind: 'elective-required' },
  tags: ['průmyslové roboty', 'inverzní kinematika', 'dh konvence', 'plánování dráhy'],
  colors: {
    acc:    ['#1d7f1a', '#2cd926'],
    onAcc:  ['#ffffff', '#10191e'],
    acc2:   ['#cd2a66', '#e46594'],
    onAcc2: ['#ffffff', '#10191e']
  },
  updated: '2026-12'
});
