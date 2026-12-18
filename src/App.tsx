import { BrowserRouter, Route, Routes } from 'react-router-dom'
import SiteLayout from './components/SiteLayout'
import AboutPage from './pages/AboutPage'
import {
  BookingConfirmationPage,
  BookingPage,
  QuoteConfirmationPage,
  QuotePage,
} from './pages/RequestPages'
import {
  AccountSafetyPage,
  ResourcesPage,
} from './pages/ResourcesPage'
import HomePage from './pages/HomePage'
import ProjectsPage from './pages/ProjectsPage'
import ServicesPage from './pages/ServicesPage'
import TrainingPage from './pages/TrainingPage'

function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Routes>
        <Route element={<SiteLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/training" element={<TrainingPage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/resources" element={<ResourcesPage />} />
          <Route
            path="/resources/account-safety-checklist"
            element={<AccountSafetyPage />}
          />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/book-session" element={<BookingPage />} />
          <Route path="/request-quote" element={<QuotePage />} />
          <Route
            path="/booking-confirmation"
            element={<BookingConfirmationPage />}
          />
          <Route
            path="/quote-confirmation"
            element={<QuoteConfirmationPage />}
          />
          <Route path="*" element={<HomePage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
