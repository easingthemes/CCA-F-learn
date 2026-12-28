// Exams without study content yet. Facts and weights: docs/plan/research.md.
// When an exam gets content, move it to its own folder like ccar-f/.

export const ccarP = {
  id: 'ccar-p',
  code: 'CCAR-P',
  role: 'Architect',
  level: 'Professional',
  name: 'Claude Certified Architect – Professional',
  status: 'overview',
  guide: {
    version: '1.1',
    checked: '2026-12-27',
    url: 'https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1798161304/Claude_Certified_Architect_-_Professional_Exam_Guide_Updated_Dec_7.pdf',
  },
  facts: { items: 70, scored: 60, minutes: 120, pass: 720, price: 175 },
  domains: [
    { id: 'd1', name: 'Solution Design and Architecture', weight: 18 },
    { id: 'd2', name: 'Claude Models, Prompting, and Context Engineering', weight: 13 },
    { id: 'd3', name: 'Integration', weight: 21 },
    { id: 'd4', name: 'Evaluation, Testing, and Optimization', weight: 17 },
    { id: 'd5', name: 'Governance, Safety, and Risk Management', weight: 16 },
    { id: 'd6', name: 'Stakeholder Communication and Lifecycle Management', weight: 7 },
    { id: 'd7', name: 'Developer Productivity and Operational Enablement', weight: 8 },
  ],
};

export const ccdvF = {
  id: 'ccdv-f',
  code: 'CCDV-F',
  role: 'Developer',
  level: 'Foundations',
  name: 'Claude Certified Developer – Foundations',
  status: 'overview',
  guide: {
    version: '1.1',
    checked: '2026-12-27',
    url: 'https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1798161303/Claude_Certified_Developer_-_Foundations_Exam_Guide_Updated_Dec_7.pdf',
  },
  facts: { items: 70, scored: 60, minutes: 120, pass: 720, price: 125 },
  domains: [
    { id: 'd1', name: 'Agents and Workflows', weight: 17 },
    { id: 'd2', name: 'Applications and Integration', weight: 20 },
    { id: 'd3', name: 'Claude Code', weight: 8 },
    { id: 'd4', name: 'Eval, Testing, and Debugging', weight: 10 },
    { id: 'd5', name: 'Model Selection and Optimization', weight: 12 },
    { id: 'd6', name: 'Prompt and Context Engineering', weight: 15 },
    { id: 'd7', name: 'Security and Safety', weight: 8 },
    { id: 'd8', name: 'Tools and MCP', weight: 10 },
  ],
};

export const ccdvP = {
  id: 'ccdv-p',
  code: 'CCDV-P',
  role: 'Developer',
  level: 'Professional',
  name: 'Claude Certified Developer – Professional',
  status: 'overview',
  guide: {
    version: '1.0',
    checked: '2026-12-27',
    url: 'https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1798161300/Claude_Certified_Developer-Professional_Exam_Guide.pdf',
  },
  facts: { items: 70, scored: 60, minutes: 120, pass: 720, price: 175 },
  domains: [
    { id: 'd1', name: 'Advanced Agent Architecture and Orchestration', weight: 17 },
    { id: 'd2', name: 'Production Integration, Reliability, and Knowledge Grounding', weight: 20 },
    { id: 'd3', name: 'Observability and Production Monitoring', weight: 12 },
    { id: 'd4', name: 'Advanced Debugging and Incident Response', weight: 10 },
    { id: 'd5', name: 'Evaluation Engineering and Quality Assurance', weight: 12 },
    { id: 'd6', name: 'Cost and Latency Optimization at Scale', weight: 8 },
    { id: 'd7', name: 'Runtime Guardrails and Production Security', weight: 11 },
    { id: 'd8', name: 'Agent Fleet Operations for Software Delivery', weight: 10 },
  ],
};

export const ccaoF = {
  id: 'ccao-f',
  code: 'CCAO-F',
  role: 'Associate',
  level: 'Foundations',
  name: 'Claude Certified Associate – Foundations',
  status: 'overview',
  guide: {
    version: '1.1',
    checked: '2026-12-27',
    url: 'https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1798161305/Claude_Certified_Associate_-_Foundations_Exam_Guide_Updated_Dec_7.pdf',
  },
  facts: { items: 70, scored: 60, minutes: 120, pass: 720, price: 99 },
  domains: [
    { id: 'd1', name: 'Task Definition and Prompting', weight: 15 },
    { id: 'd2', name: 'Output Evaluation and Quality Control', weight: 20 },
    { id: 'd3', name: 'Capability, Model, and Context Selection', weight: 15 },
    { id: 'd4', name: 'Workflow Design and Integration', weight: 18 },
    { id: 'd5', name: 'Configuration and Knowledge Management', weight: 15 },
    { id: 'd6', name: 'Responsible Use, Data Protection, and Governance', weight: 17 },
  ],
};
