/* Subject metadata – shown on the hub and in the subject header. */
Studovna.defineSubject({
  id: 'bpc-prp',
  code: 'BPC-PRP',
  name: 'Robotika a zpracování obrazu',
  status: 'empty',
  description: 'Týmový vývoj a programování mobilního robotu s diferenciálním podvozkem, LiDARem, kamerou a IMU v C++ a ROS: jízda po čáře, koridorem a autonomní únik z bludiště. (rozpracováno – obsah zatím není zpracovaný)',
  exam: {
    scope: 'summary',                // 'required' | 'topics' | 'summary'
    format: 'zápočet a zkouška: úlohy ve cvičeních až 50 b (min. 20 b), soutěž a dokumentace až 50 b',
    note: 'Zkouška probíhá formou soutěže autonomních robotů (útěk z bludiště).'
  },
  required: false,
  group: 'robotics',
  study: { level: 'bc', year: 3, semester: 'summer', kind: 'elective-required' },
  tags: ['mobilní robotika', 'ros', 'lidar', 'zpracování obrazu'],
  colors: {
    acc:    ['#137e21', '#1ce337'],
    onAcc:  ['#ffffff', '#10191e'],
    acc2:   ['#d5204d', '#eb6083'],
    onAcc2: ['#ffffff', '#10191e']
  },
  updated: '2026-12'
});
