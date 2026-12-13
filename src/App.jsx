import Layout from './components/Layout.jsx'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import HomePage from './pages/HomePage.jsx'
import AboutPage from './pages/AboutPage.jsx'
import PhrasesPage from './pages/PhrasesPage.jsx'
import ContactsPage from './pages/ContactsPage.jsx'
import ProjectsPage from './pages/ProjectsPage.jsx'
import ProjectPage from './pages/ProjectPage.jsx'
import AchievementsPage from './pages/AchievementsPage.jsx'
import StatsPage from './pages/StatsPage.jsx'
import StudentsPage from './pages/StudentsPage.jsx'
import TeamPage from './pages/TeamPage.jsx'
import PartnersPage from './pages/PartnersPage.jsx'
import JoinPage from './pages/JoinPage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'
import { LanguageProvider } from './context/LanguageContext.jsx'

export default function App() {
  return (
    <LanguageProvider><BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/about/phrases" element={<PhrasesPage />} />
          <Route path="/about/contacts" element={<ContactsPage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/projects/:id" element={<ProjectPage />} />
          <Route path="/achievements" element={<AchievementsPage />} />
          <Route path="/achievements/stats" element={<StatsPage />} />
          <Route path="/students" element={<StudentsPage />} />
          <Route path="/team" element={<TeamPage />} />
          <Route path="/partners" element={<PartnersPage />} />
          <Route path="/join" element={<JoinPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter></LanguageProvider>
  )
}
