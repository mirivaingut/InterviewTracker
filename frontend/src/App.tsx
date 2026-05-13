import { Route, Routes, Navigate } from 'react-router-dom';
import { useContext } from 'react';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Applications from './pages/Applications';
import Layout from './components/Layout';
import { AuthContext } from './context/AuthContext';

function App() {
  const { token } = useContext(AuthContext);
  // For development, treat user as logged in if token exists or for demo purposes
  const user = token !== null || true;

  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route
        path="/dashboard"
        element={
          user ? (
            <Layout>
              <Dashboard />
            </Layout>
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />
      <Route
        path="/applications"
        element={
          user ? (
            <Layout>
              <Applications />
            </Layout>
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />
      <Route path="/*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
}

export default App;
