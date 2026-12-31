import { Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { ProgressProvider } from './state/progress';
import Home from './pages/Home';
import Track from './pages/Track';
import Lesson from './pages/Lesson';
import Quiz from './pages/Quiz';
import Flashcards from './pages/Flashcards';
import Glossary from './pages/Glossary';
import Tools from './pages/Tools';
import Lab from './pages/Lab';
import Downloads from './pages/Downloads';
import ProgressPage from './pages/Progress';
import About from './pages/About';
import Advanced from './pages/Advanced';
import NotFound from './pages/NotFound';
import { TimelineTool } from './tools/Timeline';
import { BiaTool } from './tools/Bia';
import { CostTool } from './tools/Cost';
import { BackupTool } from './tools/Backup';
import { SeverityTool } from './tools/Severity';
import { TabletopTool } from './tools/Tabletop';
import { ReadinessTool } from './tools/Readiness';
import { DeadlinesTool } from './tools/Deadlines';

export default function App() {
  return (
    <ProgressProvider>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/school/resilience" element={<Track track="resilience" />} />
          <Route path="/school/dfir" element={<Track track="dfir" />} />
          <Route path="/learn/:track/*" element={<Lesson />} />
          <Route path="/tools" element={<Tools />} />
          <Route path="/tools/timeline" element={<TimelineTool />} />
          <Route path="/tools/bia-tool" element={<BiaTool />} />
          <Route path="/tools/cost" element={<CostTool />} />
          <Route path="/tools/backup" element={<BackupTool />} />
          <Route path="/tools/severity" element={<SeverityTool />} />
          <Route path="/tools/tabletop" element={<TabletopTool />} />
          <Route path="/tools/readiness" element={<ReadinessTool />} />
          <Route path="/tools/deadlines" element={<DeadlinesTool />} />
          <Route path="/advanced" element={<Advanced />} />
          {/* Legacy routes from the pre-merge site keep working. */}
          <Route path="/timeline" element={<TimelineTool />} />
          <Route path="/bia-tool" element={<BiaTool />} />
          <Route path="/cost" element={<CostTool />} />
          <Route path="/tabletop" element={<TabletopTool />} />
          <Route path="/readiness" element={<ReadinessTool />} />
          <Route path="/quiz" element={<Quiz />} />
          <Route path="/flashcards" element={<Flashcards />} />
          <Route path="/glossary" element={<Glossary />} />
          <Route path="/lab" element={<Lab />} />
          <Route path="/downloads" element={<Downloads />} />
          <Route path="/progress" element={<ProgressPage />} />
          <Route path="/about" element={<About />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Layout>
    </ProgressProvider>
  );
}
