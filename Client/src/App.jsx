import { Routes, Route, Navigate } from 'react-router-dom';
import { useContext } from 'react';
import { AuthContext } from './context/AuthContext';
import Login from './Pages/Login';
import Publications from './Pages/Publications';
import Register from './Pages/Register';

export default function App() {
  const { token } = useContext(AuthContext);

  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/"element={token ? <Publications /> : <Navigate to="/login" />}
      />

    </Routes>
  );
}
