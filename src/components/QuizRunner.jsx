import { useState, useEffect } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import ExamLink from './ExamLink';
import QuestionReview from './QuestionReview';
import QuizExplanation from './QuizExplanation';
import ScenarioContext from './ScenarioContext';
import { estimateScore, WEAK_BELOW } from '../utils/mockExam';

/**
 * QuizRunner — quiz flow with feedback after every answer: intro, questions, results.
 *
 * @param {object} section   — { title, shortTitle, context, color, questions }. Questions from different sections
 *                             can bring their own `section`, which is then shown above the question.
 * @param {boolean} showScore — false: percent only, for question sets that say nothing about the exam score
 * @param {string} backTo    — where the button on the result page goes
 * @param {string} backLabel
 * @param {function} onAnswer — called with the question after every answer
 * @param {function} onFinish — called with { score, total, time }
 * @param {function} onRetry  — optional, called when the user starts again
 */
export default function QuizRunner({ section, showScore = true, backTo, backLabel, onAnswer, onFinish, onRetry }) {
  const [phase, setPhase] = useState('intro');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [answers, setAnswers] = useState([]);
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    if (phase !== 'question') return;
    const id = setInterval(() => setElapsed((e) => e + 1), 1000);
    return () => clearInterval(id);
  }, [phase]);

  const questions = section.questions;
  const question = questions[currentIndex];
  const source = question.section ?? section;
  const score = answers.filter((a) => a.isCorrect).length;
  const timerDisplay = `${String(Math.floor(elapsed / 60)).padStart(2, '0')}:${String(elapsed % 60).padStart(2, '0')}`;

  const handleSubmit = () => {
    setSubmitted(true);
    onAnswer?.(question);
    setAnswers((prev) => [
      ...prev,
      {
        selected,
        correct: question.correct,
        isCorrect: selected === question.correct,
      },
    ]);
  };

  const handleNext = () => {
    if (currentIndex === questions.length - 1) {
      onFinish?.({ score, total: questions.length, time: timerDisplay });
      setPhase('results');
    } else {
      setCurrentIndex((i) => i + 1);
      setSelected(null);
      setSubmitted(false);
    }
  };

  const getOptionBorder = (letter) => {
    if (!submitted) {
      if (selected === letter) {
        return { border: '2px solid', borderColor: 'primary.main', bgcolor: 'rgba(45,48,141,0.04)' };
      }
      return { border: '1px solid #e0e0e0' };
    }
    // Post-submit
    if (letter === question.correct) {
      return { border: '2px solid #4caf50', bgcolor: '#f1f8e9' };
    }
    if (letter === selected && selected !== question.correct) {
      return { border: '2px solid #f44336', bgcolor: '#fff5f5' };
    }
    return { border: '1px solid #e0e0e0' };
  };

  // Phase: intro
  if (phase === 'intro') {
    return (
      <Box sx={{ maxWidth: 800, mx: 'auto', p: 4 }}>
        <Typography variant="h2" sx={{ mb: 3 }}>
          {section.title}
        </Typography>
        <Typography sx={{ mb: 4, lineHeight: 1.7, color: 'text.secondary' }}>
          {section.context}
        </Typography>
        <Button
          variant="contained"
          size="large"
          onClick={() => setPhase('question')}
        >
          Begin ({questions.length} questions)
        </Button>
      </Box>
    );
  }

  // Phase: results
  if (phase === 'results') {
    const correctCount = answers.filter((a) => a.isCorrect).length;
    const totalCount = section.questions.length;
    const scaledScore = estimateScore(correctCount, totalCount);
    const accuracy = Math.round((correctCount / totalCount) * 100);
    const passed = showScore ? scaledScore >= 720 : accuracy >= WEAK_BELOW;
    const timeStr = `${String(Math.floor(elapsed / 60)).padStart(2, '0')}:${String(elapsed % 60).padStart(2, '0')}`;

    return (
      <Box sx={{ maxWidth: 800, mx: 'auto', p: 4 }}>
        {/* Assessment Summary */}
        <Box sx={{ textAlign: 'center', maxWidth: 600, mx: 'auto', mb: 6 }}>
          <Typography
            sx={{
              fontSize: '3.5rem',
              fontWeight: 800,
              color: passed ? '#4caf50' : '#f44336',
            }}
          >
            {showScore ? scaledScore : `${accuracy}%`}
          </Typography>
          {showScore && (
            <>
              <Typography variant="body2" sx={{ color: 'text.secondary', mb: 2 }}>
                Estimated score (100-1000 scale). The official conversion is not published.
              </Typography>
              <Typography
                sx={{
                  fontWeight: 600,
                  color: passed ? '#4caf50' : '#f44336',
                  mb: 3,
                }}
              >
                {passed
                  ? 'Above the passing score of 720.'
                  : 'Below the passing score of 720. Review the material and try again.'}
              </Typography>
            </>
          )}
          <Typography sx={{ mb: 0.5 }}>
            Correct answers: {correctCount} / {totalCount}
          </Typography>
          <Typography sx={{ mb: 3 }}>Time: {timeStr}</Typography>

          {/* Strength / Improvement box */}
          {showScore && (
            <Box
              sx={{
                bgcolor: '#f5f5fa',
                borderRadius: 2,
                p: 3,
                textAlign: 'left',
              }}
            >
              {accuracy >= WEAK_BELOW ? (
                <>
                  <Typography
                    sx={{ fontWeight: 700, color: '#4caf50', mb: 1 }}
                  >
                    Strength Areas
                  </Typography>
                  <Typography>
                    {section.title} ({accuracy}%) — solid understanding
                    demonstrated.
                  </Typography>
                </>
              ) : (
                <>
                  <Typography
                    sx={{ fontWeight: 700, color: '#e88c30', mb: 1 }}
                  >
                    Areas for Improvement
                  </Typography>
                  <Typography>
                    {section.title} ({accuracy}%) — see the{' '}
                    <em>{section.title}</em> section of the exam study guide for
                    more information.
                  </Typography>
                </>
              )}
            </Box>
          )}
        </Box>

        {/* Question Review */}
        <Typography variant="h5" sx={{ fontWeight: 700, mb: 0.5 }}>
          Question Review
        </Typography>
        <Typography
          variant="body2"
          sx={{ color: 'text.secondary', mb: 3 }}
        >
          Click any question to see detailed explanations.
        </Typography>

        <QuestionReview
          entries={questions.map((q, i) => ({ question: q, selected: answers[i]?.selected }))}
        />

        {/* Action buttons */}
        <Box sx={{ display: 'flex', gap: 2 }}>
          <Button variant="contained" component={ExamLink} to={backTo}>
            {backLabel}
          </Button>
          <Button
            variant="outlined"
            onClick={() => {
              onRetry?.();
              setPhase('intro');
              setCurrentIndex(0);
              setAnswers([]);
              setSelected(null);
              setSubmitted(false);
              setElapsed(0);
            }}
          >
            Try Again
          </Button>
        </Box>
      </Box>
    );
  }

  // Phase: question
  return (
    <Box>
      {/* Header bar */}
      <Box
        sx={{
          bgcolor: '#1a1a2e',
          color: 'white',
          px: 3,
          py: 1.5,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          position: 'sticky',
          top: 0,
          zIndex: 10,
        }}
      >
        <Typography variant="h6" sx={{ fontWeight: 700 }}>
          Practice Quiz
        </Typography>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Typography variant="body2">
            {score} / {questions.length}
          </Typography>
          <Box
            sx={{
              bgcolor: 'rgba(255,255,255,0.1)',
              px: 1.5,
              py: 0.5,
              borderRadius: 1,
            }}
          >
            <Typography variant="body2" sx={{ fontFamily: 'monospace' }}>
              {timerDisplay}
            </Typography>
          </Box>
        </Box>
      </Box>

      {/* Question area */}
      <Box sx={{ maxWidth: 800, mx: 'auto', p: 4 }}>
        {/* Question number + scenario tag */}
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            mb: 2,
          }}
        >
          <Typography variant="subtitle2" sx={{ color: 'text.secondary' }}>
            Question {currentIndex + 1} of {questions.length}
          </Typography>
          <Chip
            label={source.shortTitle}
            size="small"
            sx={{
              bgcolor: source.color,
              color: 'white',
              fontWeight: 600,
            }}
          />
        </Box>

        {question.section && <ScenarioContext section={source} question={question} />}

        {/* Question text */}
        <Typography sx={{ mb: 4, lineHeight: 1.6, whiteSpace: 'pre-line' }}>
          {question.text}
        </Typography>

        {/* Option cards */}
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mb: 4 }}>
          {question.options.map((option) => (
            <Box
              key={option.letter}
              onClick={() => !submitted && setSelected(option.letter)}
              sx={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: 2,
                p: 2,
                borderRadius: 2,
                cursor: submitted ? 'default' : 'pointer',
                transition: 'border-color 0.15s, background-color 0.15s',
                ...getOptionBorder(option.letter),
              }}
            >
              <Box
                sx={{
                  width: 28,
                  height: 28,
                  borderRadius: '50%',
                  border: '1px solid',
                  borderColor: 'divider',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                  fontSize: 14,
                  fontWeight: 600,
                  mt: 0.25,
                }}
              >
                {option.letter}
              </Box>
              <Typography sx={{ lineHeight: 1.6 }}>{option.text}</Typography>
            </Box>
          ))}
        </Box>

        {/* Submit / Next button */}
        {!submitted ? (
          <Button
            variant="contained"
            size="large"
            disabled={!selected}
            onClick={handleSubmit}
          >
            Submit Answer
          </Button>
        ) : (
          <Button variant="contained" size="large" onClick={handleNext}>
            Next Question &rarr;
          </Button>
        )}

        {/* Feedback panel */}
        {submitted && (
          <Box
            sx={{
              mt: 4,
              p: 3,
              borderRadius: 2,
              borderLeft: `4px solid ${selected === question.correct ? '#4caf50' : '#f44336'}`,
              bgcolor: selected === question.correct ? '#f1f8e9' : '#fff5f5',
            }}
          >
            {selected === question.correct ? (
              <Typography sx={{ fontWeight: 700, color: '#4caf50', mb: 1 }}>
                Correct!
              </Typography>
            ) : (
              <Typography sx={{ fontWeight: 700, color: '#f44336', mb: 1 }}>
                Incorrect
              </Typography>
            )}

            <QuizExplanation question={question} selected={selected} />
          </Box>
        )}
      </Box>
    </Box>
  );
}
