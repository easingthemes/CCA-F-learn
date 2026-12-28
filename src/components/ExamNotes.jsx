import Box from '@mui/material/Box';
import MuiLink from '@mui/material/Link';
import HighlightBox from './HighlightBox';

/**
 * ExamNotes — points where the exam guide and the current product differ.
 */
export default function ExamNotes({ notes = [] }) {
  if (notes.length === 0) return null;

  return (
    <HighlightBox severity="info" title="Exam vs. Practice">
      {notes.map((note) => (
        <Box key={note.topic} sx={{ '& + &': { mt: 2 } }}>
          <Box sx={{ fontWeight: 700, color: 'text.primary' }}>{note.topic}</Box>
          <Box>
            <strong>On the exam:</strong> {note.exam}
          </Box>
          <Box>
            <strong>Today in practice:</strong> {note.today}{' '}
            <MuiLink href={note.url} target="_blank" rel="noopener noreferrer">
              Docs
            </MuiLink>
          </Box>
        </Box>
      ))}
    </HighlightBox>
  );
}
