import { useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import MuiLink from '@mui/material/Link';
import Paper from '@mui/material/Paper';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Typography from '@mui/material/Typography';
import { ExamLink, HighlightBox, MockRunner, PageHero, Section } from '../components';
import { useExam } from '../hooks/useExam';
import { useProgress } from '../hooks/useProgress';
import { examPath } from '../utils/examPath';
import {
  createAttempt,
  CURRENT_KEY,
  estimateScore,
  finishAttempt,
  formatDuration,
  getPool,
  HISTORY_KEY,
  isSeen,
  percentCorrect,
} from '../utils/mockExam';

function HistoryTable({ exam, history }) {
  const headers = ['Date', 'Correct', 'First-time questions', 'Estimated score', 'Time'];
  return (
    <TableContainer component={Paper} variant="outlined">
      <Table size="small" sx={{ minWidth: 760 }}>
        <TableHead>
          <TableRow>
            {[...headers, ...exam.domains.map((d) => d.id.toUpperCase())].map((label) => (
              <TableCell key={label} sx={{ fontWeight: 700 }}>{label}</TableCell>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {[...history].reverse().map((attempt) => (
            <TableRow key={attempt.id} hover>
              <TableCell sx={{ whiteSpace: 'nowrap' }}>
                <MuiLink component={ExamLink} to={`/mock/results/${attempt.id}`}>
                  {new Date(attempt.startedAt).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' })}
                </MuiLink>
              </TableCell>
              <TableCell>{percentCorrect(attempt)}%</TableCell>
              <TableCell>
                {attempt.firstTime.total > 0
                  ? `${percentCorrect(attempt.firstTime)}% of ${attempt.firstTime.total}`
                  : 'none'}
              </TableCell>
              <TableCell>~{estimateScore(attempt.correct, attempt.total)}</TableCell>
              <TableCell>{formatDuration(attempt.finishedAt - attempt.startedAt)}</TableCell>
              {exam.domains.map(({ id }) => (
                <TableCell key={id}>
                  {attempt.domains[id] ? `${percentCorrect(attempt.domains[id])}%` : '–'}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}

function MockStart({ exam }) {
  const { getStatus, updateItems } = useProgress();
  const { facts, scenarios } = exam;
  const pool = getPool(exam);
  const unseen = pool.filter((entry) => !isSeen(entry, getStatus)).length;
  const history = getStatus(HISTORY_KEY, []);

  const start = () => {
    const attempt = createAttempt(exam, getStatus, Date.now());
    // Keep an exam that was just started in another tab.
    updateItems((items) => (items[CURRENT_KEY] ? items : { ...items, [CURRENT_KEY]: attempt }));
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  return (
    <>
      <PageHero
        title="Mock Exam"
        subtitle={`${exam.code} · ${facts.items} questions · ${facts.minutes} minutes`}
      />
      <Section maxWidth="md" sx={{ py: { xs: 4, md: 6 } }}>
        <Box component="ul" sx={{ pl: 2.5, mt: 0, mb: 3, '& li': { mb: 1 } }}>
          <li>
            {scenarios
              ? `${facts.scenariosDrawn} of ${scenarios.length} scenarios are drawn, like in the real exam.`
              : 'Questions are drawn by domain weight.'}
          </li>
          <li>You see the right answers only at the end. You can flag questions and go back to them.</li>
          <li>The timer does not stop when you leave or refresh the page. At zero the exam ends.</li>
        </Box>
        <HighlightBox
          severity={unseen < facts.items ? 'warning' : 'info'}
          title={`${unseen} of ${pool.length} questions are new for you`}
        >
          The mock uses the same questions as the Practice Quiz. New ones are drawn first, and the results show
          repeated ones separately, because they make the score look better than it is.
        </HighlightBox>
        <Button variant="contained" size="large" onClick={start} sx={{ mt: 3 }}>
          Start mock exam
        </Button>

        {history.length > 0 && (
          <Box sx={{ mt: 6 }}>
            <Typography variant="h2" sx={{ fontSize: '1.25rem', mb: 2 }}>Your mock exams</Typography>
            <HistoryTable exam={exam} history={history} />
          </Box>
        )}
      </Section>
    </>
  );
}

export default function MockExam() {
  const exam = useExam();
  const navigate = useNavigate();
  const { getStatus, updateItems } = useProgress();
  const attempt = getStatus(CURRENT_KEY, null);
  const attemptId = attempt?.id;

  const finish = useCallback(() => {
    updateItems((items) => finishAttempt(exam, items, attemptId, Date.now()));
    navigate(examPath(exam.id, `/mock/results/${attemptId}`));
  }, [exam, attemptId, navigate, updateItems]);

  if (!attempt) return <MockStart exam={exam} />;
  return <MockRunner key={attemptId} exam={exam} attempt={attempt} onFinish={finish} />;
}
