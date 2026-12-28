import { d1 } from './d1';
import { d2 } from './d2';
import { d3 } from './d3';
import { d4 } from './d4';

// The guide has named skills without numbers. The task ids (1.1, 1.2, ...) are our own, in guide order.
// Domains 5-8 have no study content yet (docs/plan, step 8).
export const domains = [
  d1,
  d2,
  d3,
  d4,
  { id: 'd5', name: 'Model Selection and Optimization', weight: 12 },
  { id: 'd6', name: 'Prompt and Context Engineering', weight: 15 },
  { id: 'd7', name: 'Security and Safety', weight: 8 },
  { id: 'd8', name: 'Tools and MCP', weight: 10 },
];
