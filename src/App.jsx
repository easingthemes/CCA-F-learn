import { BrowserRouter, Routes, Route, Navigate, Outlet, useLocation } from 'react-router-dom';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import theme from './theme/theme';
import Layout from './components/Layout';
import ExamLayout from './components/ExamLayout';
import { DEFAULT_EXAM_ID } from './data/exams';
import { useExam } from './hooks/useExam';
import { ProgressProvider } from './hooks/useProgress';
import { examPath } from './utils/examPath';
import { hasMock } from './utils/mockExam';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import DomainPage from './pages/DomainPage';
import ScenarioPage from './pages/ScenarioPage';
import Practice from './pages/Practice';
import MyProjectsOverview from './pages/MyProjectsOverview';
import MyProjectDetail from './pages/MyProjectDetail';
import CheatsheetPage from './pages/CheatsheetPage';
import QuizLanding from './pages/QuizLanding';
import QuizQuestion from './pages/QuizQuestion';
import MockExam from './pages/MockExam';
import MockResults from './pages/MockResults';
import MockDrill from './pages/MockDrill';
import LearningPage from './pages/LearningPage';
import Glossary from './pages/Glossary';

// URLs from before multi-exam support. They all belong to CCAR-F.
const OLD_PATHS = ['/domains/*', '/scenarios/*', '/practice', '/practice-quiz/*', '/cheatsheets/*'];

function OldUrlRedirect() {
  const { pathname, search, hash } = useLocation();
  return <Navigate to={{ pathname: examPath(DEFAULT_EXAM_ID, pathname), search, hash }} replace />;
}

function ToDashboard() {
  return <Navigate to={examPath(useExam().id, '/')} replace />;
}

/** Opens the child routes only if the exam has this content, else goes to its dashboard. */
function RequireContent({ field }) {
  return useExam()[field] ? <Outlet /> : <ToDashboard />;
}

function RequireMock() {
  return hasMock(useExam()) ? <Outlet /> : <ToDashboard />;
}

export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <ProgressProvider>
        <BrowserRouter basename="/CCA-F-learn">
          <Routes>
            <Route element={<Layout><Outlet /></Layout>}>
              <Route path="/" element={<Home />} />
              <Route path="/my-projects" element={<MyProjectsOverview />} />
              <Route path="/my-projects/:id" element={<MyProjectDetail />} />
              <Route path="/my-projects/:projectId/learnings/:learningId" element={<LearningPage />} />
              <Route path="/glossary" element={<Glossary />} />
            </Route>

            <Route path="/exams/:examId" element={<ExamLayout />}>
              <Route index element={<Dashboard />} />
              <Route path="domains/:id" element={<DomainPage />} />
              <Route path="scenarios/:id" element={<ScenarioPage />} />
              <Route element={<RequireContent field="questions" />}>
                <Route path="practice" element={<Practice />} />
              </Route>
              <Route element={<RequireContent field="quizSections" />}>
                <Route path="practice-quiz" element={<QuizLanding />} />
                <Route path="practice-quiz/:sectionId" element={<QuizQuestion />} />
              </Route>
              <Route path="mock" element={<RequireMock />}>
                <Route index element={<MockExam />} />
                <Route path="results/:attemptId" element={<MockResults />} />
                <Route path="drill" element={<MockDrill />} />
              </Route>
              <Route path="cheatsheets/:id" element={<CheatsheetPage />} />
              <Route path="*" element={<ToDashboard />} />
            </Route>

            {OLD_PATHS.map((path) => (
              <Route key={path} path={path} element={<OldUrlRedirect />} />
            ))}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </ProgressProvider>
    </ThemeProvider>
  );
}
