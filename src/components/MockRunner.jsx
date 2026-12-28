import { useCallback, useEffect, useState } from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import ButtonBase from '@mui/material/ButtonBase';
import Chip from '@mui/material/Chip';
import FormControlLabel from '@mui/material/FormControlLabel';
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';
import Typography from '@mui/material/Typography';
import FlagIcon from '@mui/icons-material/Flag';
import OutlinedFlagIcon from '@mui/icons-material/OutlinedFlag';
import ScenarioContext from './ScenarioContext';
import { useProgress } from '../hooks/useProgress';
import { findQuestions, formatDuration, patchAttempt } from '../utils/mockExam';

const LAST_MINUTES_MS = 5 * 60000;

function QuestionGrid({ entries, attempt, onSelect }) {
  return (
    <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(44px, 1fr))', gap: 1 }}>
      {entries.map(({ ref }, index) => {
        const answered = Boolean(attempt.answers[ref]);
        const flagged = Boolean(attempt.flags[ref]);
        return (
          <ButtonBase
            key={ref}
            onClick={() => onSelect(index)}
            aria-label={`Question ${index + 1}, ${answered ? 'answered' : 'not answered'}${flagged ? ', flagged' : ''}`}
            aria-current={attempt.index === index ? 'step' : undefined}
            sx={{
              position: 'relative',
              height: 40,
              borderRadius: 1,
              border: '2px solid',
              borderColor: attempt.index === index ? 'secondary.main' : answered ? 'primary.main' : 'grey.400',
              bgcolor: answered ? 'primary.main' : 'background.default',
              color: answered ? '#ffffff' : 'text.primary',
              fontSize: '0.875rem',
              fontWeight: 600,
              '&:focus-visible': { outline: '2px solid', outlineColor: 'secondary.main', outlineOffset: 2 },
            }}
          >
            {index + 1}
            {flagged && (
              <FlagIcon sx={{ position: 'absolute', top: -7, right: -5, fontSize: 18, color: '#e88c30' }} />
            )}
          </ButtonBase>
        );
      })}
    </Box>
  );
}

/**
 * MockRunner — a running mock exam: timer, questions without feedback, flags, and a review page
 * before the end. Every change is stored, so a refresh continues at the same place.
 *
 * @param {object} exam
 * @param {object} attempt    — the stored attempt, see `createAttempt`
 * @param {function} onFinish — called when the user finishes or the time is over
 */
export default function MockRunner({ exam, attempt, onFinish }) {
  const { updateItems } = useProgress();
  const [now, setNow] = useState(() => Date.now());
  const entries = findQuestions(exam, attempt.refs);
  const remaining = attempt.endsAt - now;
  const isOver = remaining <= 0;

  useEffect(() => {
    const tick = () => setNow(Date.now());
    const id = setInterval(tick, 1000);
    // Browsers slow down timers in background tabs.
    document.addEventListener('visibilitychange', tick);
    return () => {
      clearInterval(id);
      document.removeEventListener('visibilitychange', tick);
    };
  }, []);

  useEffect(() => {
    if (isOver) onFinish();
  }, [isOver, onFinish]);

  const patch = useCallback(
    (change) => updateItems((items) => patchAttempt(items, attempt.id, Date.now(), change)),
    [updateItems, attempt.id]
  );

  if (isOver) return null;

  const goTo = (index) => {
    patch(() => ({ index }));
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const answeredCount = entries.filter(({ ref }) => attempt.answers[ref]).length;
  const flaggedCount = entries.filter(({ ref }) => attempt.flags[ref]).length;
  // One step after the last question is the review page.
  const isReview = attempt.index >= entries.length;
  const { ref, section, question } = entries[attempt.index] ?? {};

  return (
    <Box>
      <Box
        sx={{
          bgcolor: '#1a1a2e',
          color: '#ffffff',
          px: { xs: 2, md: 3 },
          py: 1.5,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 2,
          position: 'sticky',
          top: { xs: 56, sm: 64 },
          zIndex: 10,
        }}
      >
        <Typography sx={{ fontWeight: 700 }}>Mock Exam</Typography>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Typography variant="body2">
            {answeredCount}/{entries.length} answered
          </Typography>
          <Typography
            variant="body2"
            role="timer"
            aria-label="Time left"
            sx={{
              fontFamily: 'monospace',
              fontWeight: 700,
              px: 1.5,
              py: 0.5,
              borderRadius: 1,
              bgcolor: remaining <= LAST_MINUTES_MS ? '#c62828' : 'rgba(255,255,255,0.1)',
            }}
          >
            {formatDuration(remaining)}
          </Typography>
        </Box>
      </Box>

      <Box sx={{ maxWidth: 800, mx: 'auto', px: { xs: 2, sm: 4 }, py: 4 }}>
        {isReview ? (
          <>
            <Typography variant="h2" sx={{ mb: 1 }}>Review your answers</Typography>
            <Typography sx={{ mb: 3, color: 'text.secondary' }}>
              {entries.length - answeredCount} not answered · {flaggedCount} flagged. Select a question to go
              back to it. Unanswered questions count as wrong.
            </Typography>
            <QuestionGrid entries={entries} attempt={attempt} onSelect={goTo} />
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, mt: 4 }}>
              <Button variant="contained" size="large" onClick={onFinish}>
                Finish exam
              </Button>
              <Button variant="outlined" size="large" onClick={() => goTo(entries.length - 1)}>
                Back to questions
              </Button>
            </Box>
          </>
        ) : (
          <>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 1, mb: 2 }}>
              <Typography variant="subtitle2" component="h1" sx={{ color: 'text.secondary' }}>
                Question {attempt.index + 1} of {entries.length}
              </Typography>
              {/* Without scenarios the section would tell the domain, which the real exam does not show. */}
              {exam.scenarios && (
                <Chip
                  label={section.shortTitle}
                  size="small"
                  sx={{ bgcolor: section.color, color: '#ffffff', fontWeight: 600 }}
                />
              )}
            </Box>

            {exam.scenarios && <ScenarioContext section={section} question={question} />}
            <Typography id="mock-question" sx={{ mb: 3, lineHeight: 1.6, whiteSpace: 'pre-line' }}>
              {question.text}
            </Typography>

            <RadioGroup
              key={ref}
              aria-labelledby="mock-question"
              value={attempt.answers[ref] ?? ''}
              onChange={(event) => {
                const letter = event.target.value;
                patch(({ answers }) => ({ answers: { ...answers, [ref]: letter } }));
              }}
              sx={{ gap: 1.5, mb: 3 }}
            >
              {question.options.map(({ letter, text }) => {
                const isSelected = attempt.answers[ref] === letter;
                return (
                  <FormControlLabel
                    key={letter}
                    value={letter}
                    control={<Radio size="small" sx={{ mt: -0.5 }} />}
                    label={<><strong>{letter}.</strong> {text}</>}
                    sx={{
                      alignItems: 'flex-start',
                      m: 0,
                      p: 1.5,
                      borderRadius: 2,
                      border: '1px solid',
                      borderColor: isSelected ? 'primary.main' : '#e0e0e0',
                      bgcolor: isSelected ? 'rgba(45,48,141,0.04)' : 'transparent',
                    }}
                  />
                );
              })}
            </RadioGroup>

            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5, mb: 4 }}>
              <Button variant="outlined" disabled={attempt.index === 0} onClick={() => goTo(attempt.index - 1)}>
                Previous
              </Button>
              <Button variant="contained" onClick={() => goTo(attempt.index + 1)}>
                {attempt.index === entries.length - 1 ? 'Review' : 'Next'}
              </Button>
              <Button
                color="warning"
                aria-pressed={Boolean(attempt.flags[ref])}
                startIcon={attempt.flags[ref] ? <FlagIcon /> : <OutlinedFlagIcon />}
                onClick={() => patch(({ flags }) => ({ flags: { ...flags, [ref]: !flags[ref] } }))}
              >
                {attempt.flags[ref] ? 'Flagged' : 'Flag'}
              </Button>
              <Button sx={{ ml: { sm: 'auto' } }} onClick={() => goTo(entries.length)}>
                Review and finish
              </Button>
            </Box>

            <QuestionGrid entries={entries} attempt={attempt} onSelect={goTo} />
          </>
        )}
      </Box>
    </Box>
  );
}
