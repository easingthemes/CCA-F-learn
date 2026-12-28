import Typography from '@mui/material/Typography';

/** ScenarioContext — the scenario of a question. Some questions already start with it, then it is not repeated. */
export default function ScenarioContext({ section, question }) {
  if (!section.context || question.text.startsWith(section.context.slice(0, 60))) return null;
  return (
    <Typography
      variant="body2"
      sx={{ mb: 2.5, pl: 2, borderLeft: `3px solid ${section.color}`, color: 'text.secondary', lineHeight: 1.6 }}
    >
      {section.context}
    </Typography>
  );
}
