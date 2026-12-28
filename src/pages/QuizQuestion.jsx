import { useParams } from 'react-router-dom';
import Box from '@mui/material/Box';
import MuiLink from '@mui/material/Link';
import Typography from '@mui/material/Typography';
import { ExamLink, QuizRunner } from '../components';
import { findById } from '../data/exams';
import { useExam } from '../hooks/useExam';
import { useProgress } from '../hooks/useProgress';
import { questionRef, seenKey } from '../utils/mockExam';

export default function QuizQuestion() {
  const { sectionId } = useParams();
  const section = findById(useExam().quizSections, sectionId);
  const { getStatus, setStatus } = useProgress();

  if (!section) {
    return (
      <Box sx={{ p: 4, textAlign: 'center' }}>
        <Typography variant="h2">Section not found</Typography>
        <MuiLink component={ExamLink} to="/practice-quiz">
          Back to Practice Quiz
        </MuiLink>
      </Box>
    );
  }

  const saveBest = (result) => {
    const best = getStatus(`quiz:${sectionId}:best`, null);
    // Compare the share, because a section can get new questions after the best score was saved.
    if (!best || result.score / result.total > best.score / best.total) {
      setStatus(`quiz:${sectionId}:best`, result);
    }
  };

  return (
    <QuizRunner
      key={sectionId}
      section={section}
      backTo="/practice-quiz"
      backLabel="Back to Sections"
      onAnswer={(question) => setStatus(seenKey(questionRef(section, question)), true)}
      onFinish={saveBest}
    />
  );
}
