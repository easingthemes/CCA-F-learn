import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate, useNavigationType } from 'react-router-dom';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import Drawer from '@mui/material/Drawer';
import List from '@mui/material/List';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import MenuIcon from '@mui/icons-material/Menu';
import TextField from '@mui/material/TextField';
import ExpandMore from '@mui/icons-material/ExpandMore';
import { exams } from '../data/exams';
import { examPath } from '../utils/examPath';
import { examItems, getNavItems } from './navItems';

// Sub-pages count too, e.g. /practice-quiz/s1 for /practice-quiz. Exact: only the page itself.
function isActivePath(pathname, path, exact) {
  const current = pathname.replace(/\/$/, '') || '/';
  return current === path || (!exact && current.startsWith(`${path}/`));
}

function NavDropdown({ item, location, buttonSx }) {
  const [open, setOpen] = useState(false);
  const isActive = item.children.some((c) => isActivePath(location.pathname, c.path));

  return (
    <Box
      sx={{ position: 'relative' }}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(e) => {
        if (e.key === 'Escape') setOpen(false);
      }}
    >
      <Button
        size="small"
        aria-haspopup="true"
        aria-expanded={open}
        onClick={() => setOpen(true)}
        sx={{
          color: isActive ? 'secondary.main' : 'rgba(255,255,255,0.75)',
          textTransform: 'none',
          fontWeight: 500,
          fontSize: '0.875rem',
          '&:hover': { color: '#ffffff' },
          ...buttonSx,
        }}
        endIcon={<ExpandMore sx={{ fontSize: '1rem !important' }} />}
      >
        {item.label}
      </Button>
      {open && (
        <Box
          sx={{
            position: 'absolute',
            top: '100%',
            left: 0,
            bgcolor: 'primary.main',
            border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: 2,
            minWidth: 180,
            boxShadow: '0 8px 24px rgba(0,0,0,0.2)',
            zIndex: 1001,
            py: 0.5,
          }}
        >
          {item.children.map((child) => (
              <Button
                key={child.path}
                component={Link}
                to={child.path}
                onClick={() => setOpen(false)}
                size="small"
                sx={{
                  display: 'block',
                  width: '100%',
                  textAlign: 'left',
                  whiteSpace: 'nowrap',
                  color: isActivePath(location.pathname, child.path, item.exact) ? 'secondary.main' : 'rgba(255,255,255,0.75)',
                  textTransform: 'none',
                  fontSize: '0.85rem',
                  px: 2,
                  py: 0.75,
                  '&:hover': { color: '#ffffff', bgcolor: 'rgba(255,255,255,0.08)' },
                }}
              >
                {child.label}
              </Button>
          ))}
        </Box>
      )}
    </Box>
  );
}

/** Navigation starts at the top. Back/forward and #anchors keep the position of the browser. */
function useScrollToTop({ pathname, hash }) {
  const navigationType = useNavigationType();
  useEffect(() => {
    if (navigationType !== 'POP' && !hash) window.scrollTo({ top: 0, behavior: 'instant' });
    // eslint-disable-next-line react-hooks/exhaustive-deps -- only when the page changes
  }, [pathname]);
}

/** Page frame: header, footer and side badge. Without `exam`: the pages outside an exam. */
export default function Layout({ exam, children }) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const navItems = getNavItems(exam);
  const title = exam ? `${exam.code} Exam Prep` : 'Claude Certification Exam Prep';

  useEffect(() => {
    document.title = title;
  }, [title]);

  useScrollToTop(location);

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      {/* App Bar */}
      <AppBar position="fixed" elevation={0} sx={{ bgcolor: 'primary.main', borderBottom: 'none' }}>
        <Toolbar sx={{ gap: 1 }}>
          <Box
            component={Link}
            to="/"
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 1,
              textDecoration: 'none',
              mr: exam ? 0 : 3,
            }}
            aria-label="All exams"
          >
            <Box
              sx={{
                width: 36,
                height: 36,
                bgcolor: 'secondary.main',
                borderRadius: 2,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 700,
                fontSize: '1.1rem',
                color: 'primary.main',
              }}
            >
              A
            </Box>
            <Typography
              variant="h6"
              sx={{ fontWeight: 700, color: '#ffffff', display: exam ? { md: 'none' } : 'block' }}
            >
              {exam ? exam.code : 'Claude Exam Prep'}
            </Typography>
          </Box>

          {/* Exam switcher, on mobile it is in the drawer */}
          {exam && (
            <Box sx={{ display: { xs: 'none', md: 'block' }, mr: 1 }}>
              <NavDropdown
                item={{ label: exam.code, children: [...examItems, { label: 'All exams', path: '/' }], exact: true }}
                location={location}
                buttonSx={{ color: '#ffffff', fontWeight: 700, fontSize: '1.1rem', whiteSpace: 'nowrap' }}
              />
            </Box>
          )}

          {/* Desktop nav */}
          <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 0.25, flex: 1 }}>
            {navItems.map((item) =>
              item.children ? (
                <NavDropdown key={item.label} item={item} location={location} />
              ) : (
                <Button
                  key={item.path}
                  component={Link}
                  to={item.path}
                  size="small"
                  sx={{
                    color: isActivePath(location.pathname, item.path, item.path === navItems[0].path) ? 'secondary.main' : 'rgba(255,255,255,0.75)',
                    textTransform: 'none',
                    fontWeight: 500,
                    fontSize: '0.875rem',
                    '&:hover': { color: '#ffffff' },
                  }}
                >
                  {item.label}
                </Button>
              )
            )}
          </Box>

          {/* Mobile hamburger */}
          <IconButton
            aria-label="Open menu"
            sx={{ display: { md: 'none' }, ml: 'auto', color: '#ffffff' }}
            onClick={() => setDrawerOpen(true)}
          >
            <MenuIcon />
          </IconButton>
        </Toolbar>
      </AppBar>

      {/* Mobile drawer */}
      <Drawer anchor="right" open={drawerOpen} onClose={() => setDrawerOpen(false)}>
        <Box sx={{ width: 280, pt: 2 }}>
          <Box sx={{ px: 2, pb: 1 }}>
            <TextField
              select
              fullWidth
              size="small"
              label="Exam"
              value={exam?.id ?? ''}
              onChange={(e) => {
                setDrawerOpen(false);
                navigate(e.target.value ? examPath(e.target.value, '/') : '/');
              }}
              slotProps={{ select: { native: true }, inputLabel: { shrink: true } }}
            >
              <option value="">All exams</option>
              {exams.map((e) => (
                <option key={e.id} value={e.id}>
                  {e.code}: {e.role}
                </option>
              ))}
            </TextField>
          </Box>
          <List>
            {navItems.map((item) =>
              item.children ? (
                <Box key={item.label}>
                  <ListItemButton disabled>
                    <ListItemText primary={item.label} primaryTypographyProps={{ fontWeight: 600, fontSize: '0.9rem' }} />
                  </ListItemButton>
                  {item.children.map((child) => (
                      <ListItemButton
                        key={child.path}
                        component={Link}
                        to={child.path}
                        selected={isActivePath(location.pathname, child.path)}
                        onClick={() => setDrawerOpen(false)}
                        sx={{ pl: 4 }}
                      >
                        <ListItemText primary={child.label} primaryTypographyProps={{ fontSize: '0.875rem' }} />
                      </ListItemButton>
                  ))}
                </Box>
              ) : (
                <ListItemButton
                  key={item.path}
                  component={Link}
                  to={item.path}
                  selected={isActivePath(location.pathname, item.path, item.path === navItems[0].path)}
                  onClick={() => setDrawerOpen(false)}
                >
                  <ListItemText primary={item.label} primaryTypographyProps={{ fontSize: '0.9rem' }} />
                </ListItemButton>
              )
            )}
          </List>
        </Box>
      </Drawer>

      {/* Page content */}
      <Box component="main" sx={{ mt: '64px', flex: 1 }}>
        {children}
      </Box>

      {/* Footer */}
      <Box
        component="footer"
        data-print="hide"
        sx={{
          bgcolor: 'primary.main',
          py: 2.5,
          textAlign: 'center',
          color: 'rgba(255,255,255,0.6)',
          fontSize: '0.875rem',
        }}
      >
        {exam ? `${title} — ${exam.name}` : title}
        <Box sx={{ mt: 0.5, fontSize: '0.7rem', opacity: 0.7 }}>
          Unofficial study aid. Not affiliated with or endorsed by Anthropic, PBC.
        </Box>
      </Box>

      {/* Fixed side badge */}
      <Box
        data-print="hide"
        sx={{
          position: 'fixed',
          right: '-83px',
          top: '50%',
          transform: 'translateY(-50%) rotate(-90deg)',
          zIndex: 9999,
          bgcolor: 'primary.main',
          color: '#ffffff',
          py: 0.5,
          px: 1.5,
          fontSize: '0.75rem',
          fontWeight: 600,
          letterSpacing: '0.08em',
          borderRadius: 1.5,
          boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
          whiteSpace: 'nowrap',
        }}
      >
        {exam ? `${exam.code} Prep` : 'Exam Prep'}
      </Box>
    </Box>
  );
}
