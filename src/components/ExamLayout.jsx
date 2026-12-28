import { Fragment, useEffect } from 'react';
import { Navigate, Outlet, useParams } from 'react-router-dom';
import { getExam } from '../data/exams';
import { ExamContext } from '../hooks/useExam';
import { updateSettings } from '../storage/progressStorage';
import Layout from './Layout';

/** Layout of all pages under /exams/:examId. */
export default function ExamLayout() {
  const { examId } = useParams();
  const exam = getExam(examId);
  const isReady = exam?.status === 'ready';

  useEffect(() => {
    if (isReady) updateSettings({ lastExam: examId });
  }, [examId, isReady]);

  if (!exam) return <Navigate to="/" replace />;

  return (
    <ExamContext.Provider value={exam}>
      <Layout exam={exam}>
        {/* The key resets page state when the exam changes */}
        <Fragment key={exam.id}>
          <Outlet />
        </Fragment>
      </Layout>
    </ExamContext.Provider>
  );
}
