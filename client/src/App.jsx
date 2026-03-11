import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import DashboardPage from './pages/DashboardPage';
import FormBuilderPage from './pages/FormBuilderPage';
import PublicFormPage from './pages/PublicFormPage';
import ResponsesPage from './pages/ResponsesPage';

export default function App() {
  return (
    <Router>
      <Routes>
        {/* Public form – standalone, no navbar */}
        <Route path="/form/:id" element={<PublicFormPage />} />

        {/* Admin routes with navbar */}
        <Route
          path="*"
          element={
            <>
              <Navbar />
              <Routes>
                <Route path="/" element={<DashboardPage />} />
                <Route path="/builder" element={<FormBuilderPage />} />
                <Route path="/builder/:id" element={<FormBuilderPage />} />
                <Route path="/responses/:id" element={<ResponsesPage />} />
              </Routes>
            </>
          }
        />
      </Routes>
    </Router>
  );
}
