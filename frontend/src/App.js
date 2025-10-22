import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Dashboard from './pages/Dashboard';
import Comprobantes from './pages/Comprobantes';
import DireccionForm from './components/DireccionForm';
import Navbar from './components/Navbar';
import './styles/App.css';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="app">
          <Layout>
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/comprobantes" element={<Comprobantes />} />
              <Route path="/direccion" element={<DireccionForm />} />
              <Route path="*" element={<Dashboard />} />
            </Routes>
          </Layout>
        </div>
      </Router>
    </AuthProvider>
  );
}

const Layout = ({ children }) => {
  return (
    <div className="layout">
      <Navbar />
      <main className="main-content">
        {children}
      </main>
    </div>
  );
};

export default App;