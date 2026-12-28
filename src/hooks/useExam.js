import { createContext, useContext } from 'react';

/** The exam of the current URL. Null on pages outside an exam. */
export const ExamContext = createContext(null);

export function useExam() {
  const exam = useContext(ExamContext);
  if (!exam) {
    throw new Error('useExam must be used inside ExamLayout');
  }
  return exam;
}
