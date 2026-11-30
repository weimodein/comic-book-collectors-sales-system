import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth, homeFor } from './auth.jsx';
import Layout from './components/Layout.jsx';
import RequireRole from './components/RequireRole.jsx';
import Login from './pages/Login.jsx';
import Products from './pages/Products.jsx';
import Users from './pages/Users.jsx';
import Sales from './pages/Sales.jsx';
import ComingSoon from './pages/ComingSoon.jsx';

function Home() {
  const { user, loading } = useAuth();
  if (loading) return null;
  return <Navigate to={user ? homeFor(user.role) : '/login'} replace />;
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route element={<RequireRole><Layout /></RequireRole>}>
            <Route path="/products" element={<Products />} />
            <Route path="/users" element={<RequireRole roles={['admin']}><Users /></RequireRole>} />
            <Route path="/sales" element={<RequireRole roles={['admin']}><Sales /></RequireRole>} />
            <Route path="/orders/new" element={<RequireRole roles={['clerk']}><ComingSoon title="New Order" /></RequireRole>} />
            <Route path="/queues" element={<ComingSoon title="Queues" />} />
          </Route>
          <Route path="*" element={<Home />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}
