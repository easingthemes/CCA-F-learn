import { findById, getStudyDomains } from '../data/exams';

function percent(done, total) {
  return total > 0 ? Math.round((done / total) * 100) : 0;
}

export function domainCompletion(domain, getStatus) {
  const total = domain.taskStatements.length;
  const reviewed = domain.taskStatements.filter((ts) =>
    getStatus(`task:${domain.id}:${ts.id}`, false)
  ).length;
  return { pct: percent(reviewed, total), total, reviewed };
}

export function scenarioCompletion(scenario, getStatus) {
  const total = scenario.checklist?.length ?? 0;
  const checked = (scenario.checklist ?? []).filter((_, i) =>
    getStatus(`scenario:${scenario.id}:${i}`, false)
  ).length;
  return { pct: percent(checked, total), total, checked };
}

/** Reviewed task statements of the whole exam. */
export function taskCompletion(exam, getStatus) {
  const all = getStudyDomains(exam).map((d) => domainCompletion(d, getStatus));
  const total = all.reduce((sum, d) => sum + d.total, 0);
  const reviewed = all.reduce((sum, d) => sum + d.reviewed, 0);
  return { pct: percent(reviewed, total), total, reviewed };
}

/** A plan item is done when it is ticked, or when its linked domain or scenario is complete. */
export function isPlanItemDone(exam, item, getStatus) {
  if (getStatus(`plan:${item.id}`, false)) return true;
  const [, type, id] = item.link?.match(/^\/(domains|scenarios)\/(\w+)$/) ?? [];
  const target = type && findById(exam[type], id);
  if (!target) return false;
  const { pct } =
    type === 'domains' ? domainCompletion(target, getStatus) : scenarioCompletion(target, getStatus);
  return pct === 100;
}

export function phaseCompletion(exam, phase, getStatus) {
  const items = phase.steps.flatMap((step) => step.items);
  const doneCount = items.filter((item) => isPlanItemDone(exam, item, getStatus)).length;
  const total = items.length;
  let status = 'pending';
  if (doneCount === total) status = 'completed';
  else if (doneCount > 0) status = 'in_progress';
  return { status, pct: percent(doneCount, total), doneCount, total };
}

export function planCompletion(exam, getStatus) {
  const phases = (exam.studyPlan?.phases ?? []).map((p) => phaseCompletion(exam, p, getStatus));
  const total = phases.reduce((sum, p) => sum + p.total, 0);
  const done = phases.reduce((sum, p) => sum + p.doneCount, 0);
  return { pct: percent(done, total), total, done, phases };
}

export function quizStats(exam, getStatus) {
  const sections = exam.quizSections ?? [];
  const stats = {
    totalScore: 0,
    totalQuestions: 0,
    sectionsCompleted: 0,
    totalSections: sections.length,
  };
  sections.forEach((s) => {
    const best = getStatus(`quiz:${s.id}:best`, null);
    if (best) {
      stats.totalScore += best.score;
      stats.totalQuestions += best.total;
      stats.sectionsCompleted++;
    } else {
      stats.totalQuestions += s.questions.length;
    }
  });
  return stats;
}
