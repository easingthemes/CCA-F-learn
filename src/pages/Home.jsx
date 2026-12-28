import { useState } from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardActionArea from '@mui/material/CardActionArea';
import CardContent from '@mui/material/CardContent';
import Chip from '@mui/material/Chip';
import Grid from '@mui/material/Grid';
import MuiLink from '@mui/material/Link';
import Paper from '@mui/material/Paper';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Typography from '@mui/material/Typography';

import { ExamLink, PageHero, ProgressBar, Section, SectionHeading } from '../components';
import ProgressTransfer from '../components/ProgressTransfer';
import { exams, getExam, getStudyDomains } from '../data/exams';
import { useAllProgress, useProgress } from '../hooks/useProgress';
import { getSettings } from '../storage/progressStorage';
import { planCompletion, quizStats, taskCompletion } from '../utils/examProgress';

const roles = [...new Set(exams.map((e) => e.role))];

/** The exam opened last. For progress from before this was stored: the first exam with progress. */
function useLastExam() {
  const { records } = useAllProgress();
  const [lastExam] = useState(() => getExam(getSettings().lastExam));
  return (
    lastExam ??
    exams.find((e) => e.status === 'ready' && Object.keys(records[e.id].items).length > 0)
  );
}

function ExamProgress({ exam }) {
  const { getStatus } = useProgress(exam.id);
  const tasks = taskCompletion(exam, getStatus);
  const plan = planCompletion(exam, getStatus);
  const quiz = quizStats(exam, getStatus);

  return (
    <>
      <ProgressBar value={tasks.pct} label={`${tasks.reviewed}/${tasks.total} tasks reviewed`} />
      {exam.status === 'ready' && (
        <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 0.75 }}>
          Study plan {plan.pct}% · Quiz sections {quiz.sectionsCompleted}/{quiz.totalSections}
        </Typography>
      )}
    </>
  );
}

function ContinueCard({ exam }) {
  return (
    <Card sx={{ borderColor: 'secondary.main', borderWidth: 2, mb: 5 }}>
      <CardContent sx={{ p: 3, '&:last-child': { pb: 3 } }}>
        <Grid container spacing={3} sx={{ alignItems: 'center' }}>
          <Grid size={{ xs: 12, md: 5 }}>
            <Typography variant="overline" color="text.secondary">Continue</Typography>
            <Typography variant="h2" sx={{ fontSize: '1.4rem', mb: 0 }}>{exam.code}</Typography>
            <Typography variant="body2" color="text.secondary">{exam.name}</Typography>
          </Grid>
          <Grid size={{ xs: 12, sm: 8, md: 5 }}>
            <ExamProgress exam={exam} />
          </Grid>
          <Grid size={{ xs: 12, sm: 4, md: 2 }}>
            <Button fullWidth variant="contained" component={ExamLink} examId={exam.id} to="/">
              Continue
            </Button>
          </Grid>
        </Grid>
      </CardContent>
    </Card>
  );
}

function ExamCard({ exam }) {
  const isReady = exam.status === 'ready';
  const hasStudyContent = getStudyDomains(exam).length > 0;
  const { facts } = exam;

  return (
    <Card sx={{ '&:hover': { boxShadow: 4 }, transition: 'box-shadow 0.2s' }}>
      <CardActionArea component={ExamLink} examId={exam.id} to="/">
        <CardContent sx={{ p: 2.5, '&:last-child': { pb: 2.5 } }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 1, mb: 0.5 }}>
            <Typography variant="h3" sx={{ fontWeight: 700, mb: 0 }}>{exam.code}</Typography>
            <Chip
              label={isReady ? 'Study content' : hasStudyContent ? 'In progress' : 'Overview only'}
              size="small"
              color={isReady ? 'primary' : 'default'}
              variant={isReady ? 'filled' : 'outlined'}
            />
          </Box>
          <Typography variant="body2" sx={{ fontWeight: 600 }}>{exam.level}</Typography>
          <Typography variant="body2" color="text.secondary">
            {exam.domains.length} domains · {facts.items} questions · ${facts.price}
          </Typography>
          {hasStudyContent && (
            <Box sx={{ mt: 1.5 }}>
              <ExamProgress exam={exam} />
            </Box>
          )}
        </CardContent>
      </CardActionArea>
    </Card>
  );
}

function ComparisonTable() {
  return (
    <TableContainer component={Paper} variant="outlined">
      <Table size="small" sx={{ minWidth: 720 }}>
        <TableHead>
          <TableRow>
            {['Exam', 'Role', 'Level', 'Questions', 'Time', 'To pass', 'Price', 'Official guide'].map((label) => (
              <TableCell key={label} sx={{ fontWeight: 700 }}>{label}</TableCell>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {exams.map(({ id, code, role, level, facts, guide }) => (
            <TableRow key={id} hover>
              <TableCell sx={{ whiteSpace: 'nowrap' }}>
                <MuiLink component={ExamLink} examId={id} to="/" sx={{ fontWeight: 600 }}>{code}</MuiLink>
              </TableCell>
              <TableCell>{role}</TableCell>
              <TableCell>{level}</TableCell>
              <TableCell>
                {facts.items}
                {facts.scored !== facts.items && ` (${facts.scored} scored)`}
              </TableCell>
              <TableCell>{facts.minutes} min</TableCell>
              <TableCell>{facts.pass}/1000</TableCell>
              <TableCell>${facts.price}</TableCell>
              <TableCell>
                <MuiLink href={guide.url} target="_blank" rel="noopener noreferrer">
                  v{guide.version} (PDF)
                </MuiLink>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}

export default function Home() {
  const lastExam = useLastExam();

  return (
    <>
      <PageHero
        title="Claude Certification Exam Prep"
        subtitle={`${exams.length} exams. Pick one to start.`}
      />

      <Section sx={{ py: { xs: 4, md: 6 } }}>
        {lastExam && <ContinueCard exam={lastExam} />}

        <Grid container spacing={3}>
          {roles.map((role) => (
            <Grid key={role} size={{ xs: 12, md: 4 }}>
              <Typography variant="h2" sx={{ fontSize: '1.25rem' }}>{role}</Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                {exams.filter((e) => e.role === role).map((exam) => (
                  <ExamCard key={exam.id} exam={exam} />
                ))}
              </Box>
            </Grid>
          ))}
        </Grid>
      </Section>

      <SectionHeading title="Compare the Exams" align="left" />
      <Section maxWidth="md" sx={{ py: { xs: 4, md: 5 } }}>
        <ComparisonTable />
      </Section>

      <SectionHeading
        title="Your Progress"
        subtitle="Progress is stored only in this browser. Use a file to back it up or move it to another device."
        align="left"
      />
      <Section maxWidth="md" sx={{ py: { xs: 4, md: 5 } }}>
        <ProgressTransfer />
      </Section>
    </>
  );
}
