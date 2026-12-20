import { BrowserRouter, Routes, Route, Navigate } from 'react-router';
import Main from '@/app/features/Main';

const AppRoutes = () => (
  <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '')}>
    <Routes>
      <Route path="/" element={<Main />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  </BrowserRouter>
);

export default AppRoutes;
