import { BrowserRouter, Route, Routes } from 'react-router';
import { AppLayout } from '@/components/layout/AppLayout';
import { DashboardPage } from '@/pages/DashboardPage';
import { CoursesPage } from '@/pages/CoursesPage';
import { ProfilePage } from '@/pages/ProfilePage';

export function App() {
  const userName = 'Kasuni'; // temporary: moves to mock data in M2, Context in M7

  return (
    <BrowserRouter>
      <AppLayout userName={userName}>
        {/* Only the page that matches the URL is shown here */}
        <Routes>
          <Route path="/" element={<DashboardPage userName={userName} />} />
          <Route path="/courses" element={<CoursesPage />} />
          <Route path="/profile" element={<ProfilePage userName={userName} />} />
        </Routes>
      </AppLayout>
    </BrowserRouter>
  );
}
