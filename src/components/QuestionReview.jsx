import Accordion from '@mui/material/Accordion';
import AccordionDetails from '@mui/material/AccordionDetails';
import AccordionSummary from '@mui/material/AccordionSummary';
import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Typography from '@mui/material/Typography';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import QuizExplanation from './QuizExplanation';

function ReviewItem({ question, selected, chips = [] }) {
  const isCorrect = selected === question.correct;
  const color = isCorrect ? '#4caf50' : '#f44336';

  return (
    <Accordion
      disableGutters
      elevation={0}
      slotProps={{ transition: { unmountOnExit: true } }}
      sx={{ borderLeft: `3px solid ${color}`, '&:before': { display: 'none' } }}
    >
      <AccordionSummary
        expandIcon={<ExpandMoreIcon />}
        sx={{ px: 2, '& .MuiAccordionSummary-content': { minWidth: 0 } }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', width: '100%', gap: 1, mr: 1 }}>
          <Typography sx={{ color, fontWeight: 700, flexShrink: 0 }}>{isCorrect ? '✓' : '✗'}</Typography>
          <Typography noWrap sx={{ flex: 1, minWidth: 0, fontSize: '0.875rem' }}>
            {question.text}
          </Typography>
          <Typography variant="body2" sx={{ flexShrink: 0, color: 'text.secondary', fontSize: '0.8rem' }}>
            {isCorrect
              ? `Correct: ${question.correct}`
              : `Your: ${selected ?? '–'} | Correct: ${question.correct}`}
          </Typography>
        </Box>
      </AccordionSummary>
      <AccordionDetails sx={{ px: 2, pb: 2 }}>
        {chips.length > 0 && (
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 1.5 }}>
            {chips.map((label) => <Chip key={label} label={label} size="small" variant="outlined" />)}
          </Box>
        )}
        <Typography sx={{ mb: 2, whiteSpace: 'pre-line' }}>{question.text}</Typography>
        <QuizExplanation question={question} selected={selected} showOptions />
      </AccordionDetails>
    </Accordion>
  );
}

/**
 * QuestionReview — answered questions as a list, each one opens its explanation.
 *
 * @param {Array} entries — [{ question, selected, chips }], `chips` are optional labels
 */
export default function QuestionReview({ entries }) {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, mb: 4 }}>
      {entries.map((entry, index) => (
        <ReviewItem key={index} {...entry} />
      ))}
    </Box>
  );
}
