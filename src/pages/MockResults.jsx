import { Navigate, useParams } from 'react-router-dom';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import MuiLink from '@mui/material/Link';
import Typography from '@mui/material/Typography';
import { ExamLink, PageHero, ProgressBar, QuestionReview, Section } from '../components';
import { findById } from '../data/exams';
import { useExam } from '../hooks/useExam';
import { useProgress } from '../hooks/useProgress';
import { examPath } from '../utils/examPath';
import {
  domainLabel,
  estimateScore,
  findQuestions,
  formatDuration,
  HISTORY_KEY,
  percentCorrect,
  weakDomains,
} from '../utils/mockExam';

const FEW_QUESTIONS = 5;

function DomainResults({ exam, attempt }) {
  const weak = weakDomains(attempt);

  return (
    <Box sx={{ mb: 6 }}>
      <Typography variant="h2" sx={{ fontSize: '1.25rem', mb: 2 }}>Results by domain</Typography>
      {Object.entries(attempt.domains).map(([id, result]) => (
        <Box key={id} sx={{ mb: 2.5 }}>
          <ProgressBar
            value={percentCorrect(result)}
            label={domainLabel(exam, id)}
            color={weak.includes(id) ? '#e88c30' : '#4caf50'}
          />
          <Typography variant="caption" color="text.secondary">
            {result.correct} of {result.total} correct
            {result.total < FEW_QUESTIONS && ' · too few questions to judge'}
            {' · '}
            <MuiLink component={ExamLink} to={`/mock/drill?domains=${id}`}>Drill</MuiLink>
            {findById(exam.domains, id)?.taskStatements && (
              <>
                {' · '}
                <MuiLink component={ExamLink} to={`/domains/${id}`}>Study</MuiLink>
              </>
            )}
          </Typography>
        </Box>
      ))}
      {weak.length > 0 && (
        <Button variant="contained" component={ExamLink} to={`/mock/drill?domains=${weak.join(',')}`}>
          Drill weak areas ({weak.map((id) => id.toUpperCase()).join(', ')})
        </Button>
      )}
    </Box>
  );
}

export default function MockResults() {
  const exam = useExam();
  const { attemptId } = useParams();
  const { getStatus } = useProgress();
  const attempt = findById(getStatus(HISTORY_KEY, []), attemptId);

  if (!attempt) return <Navigate to={examPath(exam.id, '/mock')} replace />;

  const { answers, correct, firstTime, repeated, total } = attempt;
  const again = { correct: correct - firstTime.correct, total: total - firstTime.total };
  const entries = findQuestions(exam, attempt.refs).map(({ ref, section, question }) => ({
    question,
    selected: answers[ref],
    chips: [
      exam.scenarios && section.shortTitle,
      domainLabel(exam, question.domain),
      repeated.includes(ref) && 'Repeated question',
    ].filter(Boolean),
  }));

  return (
    <>
      <PageHero
        title={`${percentCorrect(attempt)}% correct`}
        subtitle={`${exam.code} Mock Exam · ${new Date(attempt.startedAt).toLocaleDateString([], { dateStyle: 'medium' })}`}
      />
      <Section maxWidth="md" sx={{ py: { xs: 4, md: 6 } }}>
        <Box sx={{ bgcolor: 'background.alt', borderRadius: 2, p: 3, mb: 5 }}>
          <Typography sx={{ mb: 1 }}>
            <strong>{correct} of {total}</strong> correct in {formatDuration(attempt.finishedAt - attempt.startedAt)}
            {attempt.timedOut && ' (time was over)'}
          </Typography>
          <Typography sx={{ mb: 1 }}>
            {firstTime.total > 0 && `First-time questions: ${firstTime.correct} of ${firstTime.total} (${percentCorrect(firstTime)}%)`}
            {firstTime.total > 0 && again.total > 0 && ' · '}
            {again.total > 0 && `Repeated questions: ${again.correct} of ${again.total} (${percentCorrect(again)}%)`}
          </Typography>
          <Typography sx={{ mb: 1 }}>
            Estimated score: <strong>about {estimateScore(correct, total)}</strong> ({exam.facts.pass} to pass)
          </Typography>
          <Typography variant="body2" color="text.secondary">
            The score is only an estimate. Anthropic does not publish how correct answers become a score.
            {again.total > 0 && ' Repeated questions make it look better than it is.'}
          </Typography>
        </Box>

        <DomainResults exam={exam} attempt={attempt} />

        <Typography variant="h2" sx={{ fontSize: '1.25rem', mb: 2 }}>Question review</Typography>
        <QuestionReview entries={entries} />

        <Button variant="outlined" component={ExamLink} to="/mock">Back to Mock Exam</Button>
      </Section>
    </>
  );
}
