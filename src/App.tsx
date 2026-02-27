import { useEffect } from 'react';
import type { JSX } from 'react';
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from 'react-router-dom';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Todos from './pages/Todos';
import ProtectedRoute from './components/ProtectedRoute';
import { useAppDispatch } from './hooks/storeHooks';
import { restoreAuth } from './store/authSlice';
import { authService } from './services/authService';
import './App.css';

function App(): JSX.Element {
  const dispatch = useAppDispatch();

  // Check for stored tokens on app initialization
  useEffect(() => {
    const accessToken = authService.getStoredAccessToken();
    const refreshToken = authService.getStoredRefreshToken();
    if (accessToken && refreshToken) {
      dispatch(restoreAuth({ accessToken, refreshToken }));
    }
  }, [dispatch]);

  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route
          path="/todos"
          element={
            <ProtectedRoute>
              <Todos />
            </ProtectedRoute>
          }
        />
        <Route path="/" element={<Navigate to="/login" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
