import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Typography from '@mui/material/Typography';

/**
 * DataTable — small text table with a title. Scrolls sideways on narrow screens.
 *
 * @param {string} title
 * @param {string[]} columns
 * @param {string[][]} rows — one cell per column, the first one is the row header
 */
export default function DataTable({ title, columns, rows }) {
  return (
    <Box sx={{ mt: 3 }}>
      <Typography variant="h3" sx={{ mb: 1, fontSize: '0.95rem', fontWeight: 600 }}>
        {title}
      </Typography>
      <TableContainer component={Paper} variant="outlined">
        <Table size="small" sx={{ minWidth: columns.length * 190 }}>
          <TableHead>
            <TableRow>
              {columns.map((column) => (
                <TableCell key={column} sx={{ fontWeight: 600 }}>{column}</TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {rows.map(([header, ...cells]) => (
              <TableRow key={header}>
                <TableCell component="th" scope="row" sx={{ fontWeight: 600 }}>
                  {header}
                </TableCell>
                {cells.map((cell, i) => (
                  <TableCell key={columns[i + 1]}>{cell}</TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
}
