import type { TypewriterLine } from '../types';

export const heroSnippets: TypewriterLine[] = [
  [
    { text: 'new ', cls: 'kw' },
    { text: 'PaymentGateway', cls: 'mth' },
    { text: '(', cls: 'pnc' },
    { text: ').', cls: 'pnc' },
    { text: 'onAws', cls: 'mth' },
    { text: '()', cls: 'pnc' },
  ],
  [
    { text: 'kms' },
    { text: '.', cls: 'pnc' },
    { text: 'encrypt', cls: 'mth' },
    { text: '(', cls: 'pnc' },
    { text: 'pciData' },
    { text: ')', cls: 'pnc' },
  ],
  [
    { text: '@', cls: 'ann' },
    { text: 'EventListener', cls: 'ann' },
    { text: '(', cls: 'pnc' },
    { text: 'PixReceived', cls: 'mth' },
    { text: '.', cls: 'pnc' },
    { text: 'class', cls: 'kw' },
    { text: ')', cls: 'pnc' },
  ],
  [
    { text: 'legacy' },
    { text: '.', cls: 'pnc' },
    { text: 'refactor', cls: 'mth' },
    { text: '(', cls: 'pnc' },
    { text: '"', cls: 'str' },
    { text: 'safely', cls: 'str' },
    { text: '"', cls: 'str' },
    { text: ')', cls: 'pnc' },
  ],
  [
    { text: 'observability' },
    { text: '.', cls: 'pnc' },
    { text: 'apm' },
    { text: '.', cls: 'pnc' },
    { text: 'enable', cls: 'mth' },
    { text: '()', cls: 'pnc' },
  ],
];
