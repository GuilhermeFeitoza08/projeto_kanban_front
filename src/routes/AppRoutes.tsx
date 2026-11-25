import { Navigate, Route, Routes } from 'react-router';
import { AppLayout } from '@/components/layout/AppLayout';
import { BoardPage } from '@/pages/BoardPage';
import { Dashboard } from '@/pages/Dashboard';
import { Login } from '@/pages/Login';
import { Profile } from '@/pages/Profile';
import { ProjectDetails } from '@/pages/ProjectDetails';
import { Projects } from '@/pages/Projects';
import { Register } from '@/pages/Register';
import { ProtectedRoute } from './ProtectedRoute';
import { PublicOnlyRoute } from './PublicOnlyRoute';

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<PublicOnlyRoute><Login /></PublicOnlyRoute>} />
      <Route path="/cadastro" element={<PublicOnlyRoute><Register /></PublicOnlyRoute>} />

      <Route element={<ProtectedRoute><AppLayout /></ProtectedRoute>}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/projetos" element={<Projects />} />
        <Route path="/projetos/:projectId" element={<ProjectDetails />} />
        <Route path="/projetos/:projectId/quadros/:boardId" element={<BoardPage />} />
        <Route path="/perfil" element={<Profile />} />
      </Route>

      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
}
