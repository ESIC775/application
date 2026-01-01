import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Link } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { AuthProvider, useAuth } from './components/AuthContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CookieBanner from './components/CookieBanner';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Contact from './pages/Contact';
import Services from './pages/Services';
import Portfolio from './pages/Portfolio';
import Blog from './pages/Blog';
import Legal from './pages/Legal';
import AdminLeads from './pages/AdminLeads';
import ClientProjects from './pages/ClientProjects';
import ProjectDetails from './pages/ProjectDetails';
import AdminProjects from './pages/AdminProjects';
import AdminUsers from './pages/AdminUsers';
import AdminBlog from './pages/AdminBlog';
import AdminPortfolio from './pages/AdminPortfolio';
import { checkHealth } from './services/api';

import './App.css';

const ProtectedRoute = ({ children, adminOnly = false }) => {
  const { user, loading } = useAuth();
  if (loading) return <div>Loading...</div>;
  if (!user) return <Navigate to="/login" />;
  if (adminOnly && !user.isAdmin) return <Navigate to="/dashboard" />;
  return children;
};

const Dashboard = () => {
    const { user } = useAuth();
    return (
        <div className="p-4">
            <h1 className="text-2xl font-bold text-blue-600">ADK Dashboard</h1>
            <p className="mb-4">Welcome back, {user?.name}!</p>
        </div>
    );
}

function App() {
  useEffect(() => {
    checkHealth().then(console.log).catch(console.error);
  }, []);

  return (
    <HelmetProvider>
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-gray-50 flex flex-col">
            <Navbar />
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/services" element={<Services />} />
                <Route path="/portfolio" element={<Portfolio />} />
                <Route path="/blog" element={<Blog />} />
                <Route path="/legal" element={<Legal />} />
                <Route 
                    path="/dashboard" 
                    element={
                        <ProtectedRoute>
                            <Dashboard />
                        </ProtectedRoute>
                    } 
                />
                <Route 
                    path="/projects" 
                    element={
                        <ProtectedRoute>
                            <ClientProjects />
                        </ProtectedRoute>
                    } 
                />
                <Route 
                    path="/projects/:id" 
                    element={
                        <ProtectedRoute>
                            <ProjectDetails />
                        </ProtectedRoute>
                    } 
                />
                <Route 
                    path="/admin/leads" 
                    element={
                        <ProtectedRoute adminOnly={true}>
                            <AdminLeads />
                        </ProtectedRoute>
                    } 
                />
                <Route
                    path="/admin/projects"
                    element={
                        <ProtectedRoute adminOnly={true}>
                            <AdminProjects />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="/admin/users"
                    element={
                        <ProtectedRoute adminOnly={true}>
                            <AdminUsers />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="/admin/blog"
                    element={
                        <ProtectedRoute adminOnly={true}>
                            <AdminBlog />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="/admin/portfolio"
                    element={
                        <ProtectedRoute adminOnly={true}>
                            <AdminPortfolio />
                        </ProtectedRoute>
                    }
                />
            </Routes>
            <Footer />
            <CookieBanner />
        </div>
      </Router>
    </AuthProvider>
    </HelmetProvider>
  );
}

export default App;
