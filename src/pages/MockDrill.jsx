import { useState } from 'react';
import { Navigate, useSearchParams } from 'react-router-dom';
import { QuizRunner } from '../components';
import { useExam } from '../hooks/useExam';
import { useProgress } from '../hooks/useProgress';
import { examPath } from '../utils/examPath';
import { domainLabel, drawDrill, questionRef, seenKey } from '../utils/mockExam';

function Drill({ exam, domainIds }) {
  const { getStatus, setStatus } = useProgress();
  // Drawn once, so the questions do not change while the user answers them.
  const [entries, setEntries] = useState(() => drawDrill(exam, domainIds, getStatus));

  if (entries.length === 0) return <Navigate to={examPath(exam.id, '/mock')} replace />;

  return (
    <QuizRunner
      section={{
        title: 'Weak-area drill',
        context: `${domainIds.map((id) => domainLabel(exam, id)).join(' · ')}. Questions that you missed in a mock exam come first, then new ones. You see the explanation after every answer.`,
        questions: entries.map(({ section, question }) => ({ ...question, section })),
      }}
      showScore={false}
      backTo="/mock"
      backLabel="Back to Mock Exam"
      onAnswer={(question) => setStatus(seenKey(questionRef(question.section, question)), true)}
      onRetry={() => setEntries(drawDrill(exam, domainIds, getStatus))}
    />
  );
}

/** Drill for the domains in `?domains=d1,d3`. */
export default function MockDrill() {
  const exam = useExam();
  const [params] = useSearchParams();
  const domains = params.get('domains') ?? '';
  const domainIds = exam.domains.map((d) => d.id).filter((id) => domains.split(',').includes(id));

  return <Drill key={domains} exam={exam} domainIds={domainIds} />;
}
