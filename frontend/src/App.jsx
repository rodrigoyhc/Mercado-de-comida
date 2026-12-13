import { Route, Routes } from 'react-router-dom';
import Footer from './components/Footer.jsx';
import Header from './components/Header.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import AboutPage from './pages/AboutPage.jsx';
import AuthPage from './pages/AuthPage.jsx';
import CatalogPage from './pages/CatalogPage.jsx';
import HomePage from './pages/HomePage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';
import PuestoDetailPage from './pages/PuestoDetailPage.jsx';
import PuestoFormPage from './pages/PuestoFormPage.jsx';

export default function App() {
  return (
    <div className="app-shell">
      <Header />
      <main className="app-main">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/puestos" element={<CatalogPage />} />
          <Route
            path="/puestos/nuevo"
            element={
              <ProtectedRoute>
                <PuestoFormPage mode="create" />
              </ProtectedRoute>
            }
          />
          <Route
            path="/puestos/:id/editar"
            element={
              <ProtectedRoute requireAdmin>
                <PuestoFormPage mode="edit" />
              </ProtectedRoute>
            }
          />
          <Route path="/puestos/:id" element={<PuestoDetailPage />} />
          <Route path="/login" element={<AuthPage mode="login" />} />
          <Route path="/register" element={<AuthPage mode="register" />} />
          <Route path="/quienes-somos" element={<AboutPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
