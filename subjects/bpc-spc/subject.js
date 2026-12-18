/* Subject metadata – shown on the hub and in the subject header. */
Studovna.defineSubject({
  id: 'bpc-spc',
  code: 'BPC-SPC',
  name: 'Subsystémy PC',
  status: 'empty',
  description: 'Architektura PC, sběrnice ISA, PCI a PCI Express, adresové dekodéry, přerušovací subsystém a DMA, fyzická vrstva Ethernetu a propojení FPGA či DSP na sběrnici. (rozpracováno – obsah zatím není zpracovaný)',
  exam: {
    scope: 'summary',                // 'required' | 'topics' | 'summary'
    format: 'zápočet a zkouška: laboratoře a projekt až 50 b, písemná zkouška až 50 b',
    note: 'Podrobnosti ukončení stanoví vyhláška garanta.'
  },
  required: false,
  group: 'digital-systems',
  study: { level: 'bc', year: 3, semester: 'winter', kind: 'elective-required' },
  tags: ['sběrnice', 'pci express', 'dma', 'ethernet'],
  colors: {
    acc:    ['#2167e1', '#5a90ed'],
    onAcc:  ['#ffffff', '#10191e'],
    acc2:   ['#8d6913', '#e6a819'],
    onAcc2: ['#ffffff', '#10191e']
  },
  updated: '2026-12'
});
