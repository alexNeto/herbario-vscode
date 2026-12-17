export const light = {
  type: 'light',
  name: 'Herbário Light',

  paper: '#dcd6c7',
  paperOld: '#d3cbba',
  paperLight: '#e3ddcf',
  paperDeep: '#c9c0ad',

  ink: '#2b2620',
  sepia: '#5e5445',
  faded: '#857a68',
  rule: '#2b262033',
  ruleStrong: '#2b262099',

  forest: '#3e4f3a',
  leaf: '#7a5c33',
  error: '#8f2f1f',

  syntax: {
    comment: '#625b53',
    keyword: '#65483b',
    string: '#46553f',
    number: '#604c30',
    function: '#415263',
    type: '#535137',
    property: '#2b2620',
    tag: '#65483b',
    attribute: '#604c30',
    punctuation: '#62594f',
    regexp: '#594a5c',
    escape: '#664837',
  },

  ansi: {
    black: '#2b2620',
    red: '#734841',
    green: '#475d3b',
    yellow: '#67522d',
    blue: '#3b5876',
    magenta: '#684965',
    cyan: '#255f62',
    white: '#c9c0ad',
    brightBlack: '#5e5445',
    brightRed: '#8b5f57',
    brightGreen: '#5d7451',
    brightYellow: '#7e6843',
    brightBlue: '#516f8e',
    brightMagenta: '#805f7c',
    brightCyan: '#3e7679',
    brightWhite: '#e3ddcf',
  },
};

export const dark = {
  type: 'dark',
  name: 'Herbário Dark',

  paper: '#2b2722',
  paperOld: '#24211c',
  paperLight: '#332e28',
  paperDeep: '#3c362f',

  ink: '#e3dccb',
  sepia: '#b0a28a',
  faded: '#867c6c',
  rule: '#e3dccb26',
  ruleStrong: '#e3dccb80',

  forest: '#9db592',
  leaf: '#c9a36c',
  error: '#e08a73',

  syntax: {
    comment: '#989189',
    keyword: '#d1afa0',
    string: '#adbea4',
    number: '#cbb394',
    function: '#a7bacd',
    type: '#bbb99c',
    property: '#e3dccb',
    tag: '#d1afa0',
    attribute: '#cbb394',
    punctuation: '#a79d91',
    regexp: '#c2b1c6',
    escape: '#d3af9b',
  },

  ansi: {
    black: '#24211c',
    red: '#ce9d95',
    green: '#9bb48e',
    yellow: '#bfa780',
    blue: '#8faed0',
    magenta: '#c19ebd',
    cyan: '#7db7ba',
    white: '#e3dccb',
    brightBlack: '#867c6c',
    brightRed: '#efbdb4',
    brightGreen: '#bad4ad',
    brightYellow: '#dfc79f',
    brightBlue: '#aecef1',
    brightMagenta: '#e2bddd',
    brightCyan: '#9cd7da',
    brightWhite: '#f3eee2',
  },
};

export const lighter = {
  ...light,
  name: 'Herbário Lighter',
  paper: '#ece7db',
  paperOld: '#e4dfd2',
  paperLight: '#f2eee3',
  paperDeep: '#d8d2c3',
};

export const darker = {
  ...dark,
  name: 'Herbário Darker',
  paper: '#1d1b17',
  paperOld: '#181612',
  paperLight: '#25221d',
  paperDeep: '#2e2a24',
  ansi: { ...dark.ansi, black: '#181612' },
};
