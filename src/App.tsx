import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate, useParams } from 'react-router-dom';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { About } from './components/About';
import { Testimonials } from './components/Testimonials';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { ChatBotSimple } from './components/ChatBotSimple';
import { Toaster } from './components/ui/toaster';
import { Login } from './components/Login';
import { Signup } from './components/Signup';
import { MarriageLaw } from './components/law-areas/MarriageLaw';
import { FamilyLaw } from './components/law-areas/FamilyLaw';
import { CivilLaw } from './components/law-areas/CivilLaw';
import { LaborLaw } from './components/law-areas/LaborLaw';
import { UserAccount } from './components/UserAccount';
import { AdminDashboard } from './components/AdminDashboard';
import { AdminDocumentManager } from './components/AdminDocumentManager';
import { AdminUserManager } from './components/AdminUserManager';
import AdminChatEnhanced from './components/AdminChatEnhanced';
import { AdminConsultationManager } from './components/AdminConsultationManager';
import { DebugInfo } from './components/DebugInfo';
import UserConsultationChat from './components/UserConsultationChat';
import ErrorBoundary from './components/ErrorBoundary';
import { DocumentGenerator } from './components/document-generator/DocumentGenerator';
import { DocumentManagementPage } from './components/DocumentManagementPage';
import { DocumentManager } from './components/DocumentManager';
import { DocumentViewer } from './components/DocumentViewer';
import ChatPage from './components/chat/ChatPage';
import AdminChatPage from './components/AdminChatPage';
import axios from 'axios';

// Configure axios defaults
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000';
axios.defaults.baseURL = API_BASE_URL;  // Backend URL from environment
axios.defaults.headers.post['Content-Type'] = 'application/json';

function AppRoutes() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [user, setUser] = useState<{ username: string; id?: string } | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    // load token/user from localStorage if present
    const token = localStorage.getItem('token');
    const username = localStorage.getItem('username');
    const userStr = localStorage.getItem('user');

    if (token && username) {
      setUser({ username });
      // Set axios header
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    } else if (userStr) {
      // Try to get user from localStorage if available
      try {
        const userData = JSON.parse(userStr);
        setUser(userData);
        const savedToken = localStorage.getItem('token');
        if (savedToken) {
          axios.defaults.headers.common['Authorization'] = `Bearer ${savedToken}`;
        }
      } catch (error) {
        console.error('Error parsing user data:', error);
      }
    }
  }, []);

  async function handleLogin(token: string, username: string, userId?: string) {
    localStorage.setItem('token', token);
    localStorage.setItem('username', username);
    const userObj = { username, id: userId };
    localStorage.setItem('user', JSON.stringify(userObj));
    setUser(userObj);
    // set default axios header
    axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    navigate('/');
  }

  function handleLogout() {
    localStorage.removeItem('token');
    localStorage.removeItem('username');
    localStorage.removeItem('user');
    delete axios.defaults.headers.common['Authorization'];
    setUser(null);
    navigate('/');
  }

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Header isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} user={user} onLogout={handleLogout} />
      <div className="flex-grow">
        <Routes>
          <Route path="/" element={<>
            <Hero />
            <Services />
            <About />
            <Testimonials />
            <Contact />
            <ErrorBoundary>
              <ChatBotSimple />
            </ErrorBoundary>
            </>} />
          <Route path="/login" element={<Login onLogin={handleLogin} />} />
          <Route path="/signup" element={<Signup onLogin={handleLogin} />} />
          <Route path="/account" element={user ? <UserAccount user={user} onLogout={handleLogout} /> : <Login onLogin={handleLogin} />} />
          <Route path="/marriage-law" element={<MarriageLaw />} />
          <Route path="/family-law" element={<FamilyLaw />} />
          <Route path="/civil-law" element={<CivilLaw />} />
          <Route path="/labor-law" element={<LaborLaw />} />
          <Route path="/chat" element={<ChatPage />} />
          <Route path="/admin/chat" element={<AdminChatPage />} />
          <Route
            path="/admin/documents"
            element={
              user && user.username === 'admin' ?
              <AdminDocumentManager /> :
              <Login onLogin={handleLogin} />
            }
          />
          <Route
            path="/admin/users"
            element={
              user && user.username === 'admin' ?
              <AdminUserManager /> :
              <Login onLogin={handleLogin} />
            }
          />
          <Route
            path="/admin/chat-enhanced"
            element={
              user && user.username === 'admin' ?
              <AdminChatEnhanced /> :
              <Login onLogin={handleLogin} />
            }
          />
          <Route
            path="/admin/consultations"
            element={
              user && user.username === 'admin' ?
              <AdminConsultationManager /> :
              <Login onLogin={handleLogin} />
            }
          />
          <Route
            path="/user/consultation-chat"
            element={
              user ?
              <UserConsultationChat /> :
              <Login onLogin={handleLogin} />
            }
          />
          <Route path="/tao-don" element={user ? <DocumentGenerator /> : <Login onLogin={handleLogin} />} />
          <Route path="/don-da-tao" element={user ? <DocumentManagementPage /> : <Login onLogin={handleLogin} />} />
          <Route path="/documents" element={user ? <DocumentGenerator /> : <Login onLogin={handleLogin} />} />
          <Route path="/document-manager" element={user ? <DocumentManager /> : <Login onLogin={handleLogin} />} />
          <Route
            path="/document-viewer/:id"
            element={
              user ?
              <DocumentViewerWrapper onBack={() => navigate('/document-manager')} /> :
              <Login onLogin={handleLogin} />
            }
          />
          <Route
            path="/admin"
            element={
              user && user.username === 'admin' ?
              <AdminDashboard /> :
              <Login onLogin={handleLogin} />
            }
          />
          <Route path="/debug" element={<DebugInfo />} />
        </Routes>
      </div>
      <Footer />
      <Toaster />
    </div>
  );
}

// Wrapper component to get URL params
function DocumentViewerWrapper({ onBack }: { onBack: () => void }) {
  const { id } = useParams();
  return <DocumentViewer complaintId={id || ''} onBack={onBack} />;
}

function App() {
  return (
    <ErrorBoundary>
      <Router>
        <AppRoutes />
      </Router>
    </ErrorBoundary>
  );
}

export default App;