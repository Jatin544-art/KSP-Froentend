import { Outlet } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import TopNavBar from '../components/TopNavBar';

const DashboardLayout = () => {
  return (
    <div className="bg-background text-on-surface font-sans text-sm min-h-screen flex selection:bg-primary selection:text-on-primary">
      <Sidebar />
      <main className="flex-1 ml-[240px] flex flex-col min-h-screen relative">
        <TopNavBar />
        <div className="p-6 flex flex-col gap-8 bg-[image:linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:20px_20px] relative z-0 flex-1">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default DashboardLayout;
