import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { ExamContext } from '../hooks/useExam';
import { examPath } from '../utils/examPath';

/**
 * ExamLink — link that adds the exam prefix, so data can use short paths like `/domains/d3`.
 * Global paths stay as they are, http links open in a new tab.
 *
 * @param {string} to
 * @param {string} examId — default: the exam of the current page
 */
export default function ExamLink({ to, examId, ...props }) {
  const exam = useContext(ExamContext);
  if (/^https?:/.test(to)) {
    return <a href={to} target="_blank" rel="noopener noreferrer" {...props} />;
  }
  const id = examId ?? exam?.id;
  return <Link to={id ? examPath(id, to) : to} {...props} />;
}
