import { useRef, useState } from 'react';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';

import { exams } from '../data/exams';
import { useAllProgress } from '../hooks/useProgress';
import { exportProgress, parseExport } from '../storage/progressStorage';

const EXAM_IDS = exams.map((e) => e.id);

/** ProgressTransfer — save the progress of all exams to a JSON file, or load it from one. */
export default function ProgressTransfer() {
  const { records, replaceRecords } = useAllProgress();
  const [message, setMessage] = useState(null);
  const inputRef = useRef(null);
  const hasProgress = Object.values(records).some(({ items }) => Object.keys(items).length > 0);

  const handleExport = () => {
    const url = URL.createObjectURL(
      new Blob([exportProgress(EXAM_IDS)], { type: 'application/json' })
    );
    const link = document.createElement('a');
    link.href = url;
    link.download = `claude-prep-progress-${new Date().toISOString().slice(0, 10)}.json`;
    link.click();
    // Some browsers read the file only after the click event.
    setTimeout(() => URL.revokeObjectURL(url), 10000);
  };

  const handleImport = async (event) => {
    const [file] = event.target.files;
    event.target.value = ''; // so the same file can be chosen again
    if (!file) return;
    try {
      const imported = parseExport(await file.text(), EXAM_IDS);
      const codes = exams.filter((e) => imported[e.id]).map((e) => e.code).join(', ');
      if (!window.confirm(`Replace your current progress for ${codes}? This cannot be undone.`)) return;
      replaceRecords(imported);
      setMessage({ severity: 'success', text: `Progress imported for ${codes}.` });
    } catch (error) {
      setMessage({ severity: 'error', text: error.message });
    }
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5 }}>
        <Button variant="outlined" onClick={handleExport} disabled={!hasProgress}>
          Export progress
        </Button>
        <Button variant="outlined" onClick={() => inputRef.current.click()}>
          Import progress
        </Button>
        <input
          ref={inputRef}
          type="file"
          accept=".json,application/json"
          aria-label="Progress file"
          hidden
          onChange={handleImport}
        />
      </Box>
      {message && (
        <Alert severity={message.severity} sx={{ mt: 2 }} onClose={() => setMessage(null)}>
          {message.text}
        </Alert>
      )}
    </Box>
  );
}
