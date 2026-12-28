import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import ExamLink from './ExamLink';
import { getTask } from '../data/exams';
import { useExam } from '../hooks/useExam';

/**
 * QuizExplanation — why the right option is right and why the others are not, with a link to the task.
 * showOptions repeats the option texts, for places where the options are not on screen.
 */
export default function QuizExplanation({ question, selected, showOptions = false }) {
  const task = getTask(useExam(), question.task);
  const wrong = question.options.filter((o) => o.letter !== question.correct);
  // The option that the user picked comes first.
  wrong.sort((a, b) => (b.letter === selected) - (a.letter === selected));
  const optionText = (letter) =>
    showOptions ? ` ${question.options.find((o) => o.letter === letter).text}` : '';

  return (
    <Box>
      <Typography sx={{ mb: 2 }}>
        <strong>
          Correct answer {question.correct}:{optionText(question.correct)}
        </strong>
        {showOptions && <br />} {question.explanation}
      </Typography>

      <Typography variant="body2" sx={{ fontWeight: 700, mb: 0.5 }}>
        Why the other options are wrong
      </Typography>
      {wrong.map(({ letter }) => (
        <Typography key={letter} variant="body2" sx={{ mb: 1, color: 'text.secondary' }}>
          <strong>
            {letter}
            {letter === selected ? ' (your answer)' : ''}:{optionText(letter)}
          </strong>
          {showOptions && <br />} {question.wrongExplanations[letter]}
        </Typography>
      ))}

      {task && (
        <Typography
          component={ExamLink}
          to={`/domains/${question.domain}#task-${task.id}`}
          sx={{ mt: 1, display: 'block', fontSize: '0.875rem', color: 'primary.main' }}
        >
          Study area: Task {task.id} — {task.title}
        </Typography>
      )}
    </Box>
  );
}
