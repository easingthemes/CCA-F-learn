import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';

import { ExamLink, HighlightBox, PageHero, ProgressBar, Section } from '../components';
import { getStudyDomains } from '../data/exams';
import { useProgress } from '../hooks/useProgress';
import { domainCompletion } from '../utils/examProgress';

/** Dashboard of an exam without a full study plan: official facts, domains and the guide. */
export default function ExamOverview({ exam }) {
  const { facts, guide } = exam;
  const { getStatus } = useProgress();
  const studyDomains = getStudyDomains(exam);
  const factItems = [
    { label: 'Questions', value: facts.items, note: `${facts.scored} scored` },
    { label: 'Minutes', value: facts.minutes },
    { label: 'To pass', value: facts.pass, note: 'on a 100–1000 scale' },
    { label: 'Price', value: `$${facts.price}` },
  ];

  return (
    <>
      <PageHero title={`${exam.code} Overview`} subtitle={exam.name} />
      <Section sx={{ py: { xs: 4, md: 6 } }} maxWidth="md">
        <Grid container spacing={2}>
          {factItems.map((fact) => (
            <Grid key={fact.label} size={{ xs: 6, sm: 3 }} sx={{ textAlign: 'center' }}>
              <Typography sx={{ fontSize: '1.8rem', fontWeight: 800, color: 'primary.main', lineHeight: 1.2 }}>
                {fact.value}
              </Typography>
              <Typography variant="body2">{fact.label}</Typography>
              {fact.note && (
                <Typography variant="caption" color="text.secondary">{fact.note}</Typography>
              )}
            </Grid>
          ))}
        </Grid>

        {studyDomains.length === exam.domains.length ? (
          <HighlightBox title="Study content is ready, the quiz is missing">
            You can study all {exam.domains.length} domains and the cheatsheets. The study plan, practice quiz and mock exam come next.
            The task numbers are from this app. The guide lists the skills without numbers.
          </HighlightBox>
        ) : studyDomains.length > 0 ? (
          <HighlightBox title="Study content in progress">
            {studyDomains.length} of {exam.domains.length} domains are ready, see the links below.
            The task numbers are from this app. The guide lists the skills without numbers.
          </HighlightBox>
        ) : (
          <HighlightBox title="No study content yet">
            This page has only the official facts. Use the exam guide to prepare for now.
          </HighlightBox>
        )}

        <Button variant="contained" href={guide.url} target="_blank" rel="noopener noreferrer">
          Official exam guide v{guide.version} (PDF)
        </Button>
        <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 1 }}>
          Facts checked on {guide.checked}. Check the guide again before you book.
        </Typography>

        <Typography variant="h2" sx={{ mt: 5, mb: 2, fontSize: '1.25rem' }}>
          Domains and weights
        </Typography>
        {exam.domains.map((d) => {
          const label = `${d.id.toUpperCase()}: ${d.name}`;
          const completion = d.taskStatements && domainCompletion(d, getStatus);
          return (
            <Box key={d.id} sx={{ mb: 2 }}>
              <ProgressBar
                value={d.weight}
                color={d.color ?? 'primary.main'}
                label={d.taskStatements ? <ExamLink to={`/domains/${d.id}`}>{label}</ExamLink> : label}
              />
              {completion && (
                <Typography variant="caption" color="text.secondary">
                  {completion.reviewed}/{completion.total} tasks reviewed
                </Typography>
              )}
            </Box>
          );
        })}
      </Section>
    </>
  );
}
