import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from './components/ui/toaster';
import { ThemeProvider } from './components/ui/theme-switcher';
import { NotificationProvider } from './components/NotificationManager';

// Import components
import Header from './components/Header';
import Footer from './components/Footer';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Contact from './components/Contact';
import Testimonials from './components/Testimonials';
import Login from './components/Login';
import Signup from './components/Signup';
import UserAccount from './components/UserAccount';
import DocumentGenerator from './components/DocumentGenerator';
import DocumentManager from './components/DocumentManager';
import DocumentViewer from './components/DocumentViewer';
import AdminDashboard from './components/AdminDashboard';
import AdminChatEnhanced from './components/AdminChatEnhanced';
import AdminUserManager from './components/AdminUserManager';
import AdminDocumentManager from './components/AdminDocumentManager';
import AdminConsultationManager from './components/AdminConsultationManager';
import UserConsultationChat from './components/UserConsultationChat';
import DebugInfo from './components/DebugInfo';
import ErrorBoundary from './components/ErrorBoundary';

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light" storageKey="vite-ui-theme">
        <NotificationProvider>
          <Router>
            <div className="min-h-screen flex flex-col">
              <Header />
              <main className="flex-1">
                <Routes>
                  {/* Public routes */}
                  <Route path="/" element={<Navigate to="/home" replace />} />
                  <Route path="/home" element={<Hero />} />
                  <Route path="/about" element={<About />} />
                  <Route path="/services" element={<Services />} />
                  <Route path="/contact" element={<Contact />} />
                  <Route path="/testimonials" element={<Testimonials />} />
                  
                  {/* Authentication routes */}
                  <Route path="/login" element={<Login />} />
                  <Route path="/signup" element={<Signup />} />
                  
                  {/* User routes */}
                  <Route path="/account" element={<UserAccount />} />
                  <Route path="/documents" element={<DocumentGenerator />} />
                  <Route path="/document-manager" element={<DocumentManager />} />
                  <Route path="/document-viewer/:id" element={<DocumentViewer />} />
                  <Route path="/user/consultation-chat" element={<UserConsultationChat />} />
                  
                  {/* Admin routes */}
                  <Route path="/admin" element={<AdminDashboard />} />
                  <Route path="/admin/chat" element={<AdminChatEnhanced />} />
                  <Route path="/admin/users" element={<AdminUserManager />} />
                  <Route path="/admin/documents" element={<AdminDocumentManager />} />
                  <Route path="/admin/consultations" element={<AdminConsultationManager />} />
                  
                  {/* Debug route */}
                  <Route path="/debug" element={<DebugInfo />} />
                </Routes>
              </main>
              <Footer />
            </div>
          </Router>
          <Toaster />
        </NotificationProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;