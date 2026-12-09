
import { Outlet, useLocation } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

function MainLayout() {
  const location = useLocation();

  const hideFooter =
    location.pathname === '/login' ||
    location.pathname === '/signup';

  return (
    <div className="flex min-h-screen flex-col bg-[#faf7f5] dark:bg-[#211820]">

      <Navbar />

      <main className="w-full flex-1">
        <Outlet />
      </main>

      {!hideFooter && <Footer />}

    </div>
  );
}

export default MainLayout;
