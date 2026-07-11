import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Brain, 
  Search, 
  FolderOpen, 
  LineChart, 
  Map as MapIcon, 
  FileText, 
  Settings, 
  Plus, 
  Lock, 
  LogOut 
} from 'lucide-react';

const Sidebar = () => {
  const navItems = [
    { name: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
    { name: 'Intelligence', icon: Brain, path: '/ai-assistant' },
    { name: 'Search', icon: Search, path: '/search' },
    { name: 'Case Files', icon: FolderOpen, path: '/case-files' },
    { name: 'Analytics', icon: LineChart, path: '/analytics' },
    { name: 'Heatmap', icon: MapIcon, path: '/heatmap' },
    { name: 'Reports', icon: FileText, path: '/reports' },
    { name: 'Settings', icon: Settings, path: '/settings' },
  ];

  return (
    <nav className="h-screen w-[240px] fixed left-0 top-0 bg-background/80 backdrop-blur-xl border-r border-white/10 shadow-2xl shadow-surface-dim/50 flex flex-col py-8 z-50">
      <div className="px-6 mb-8 flex items-center gap-4">
        <div className="w-10 h-10 rounded-full bg-primary-container flex items-center justify-center shrink-0">
          <img 
            alt="KSP Logo" 
            className="w-full h-full object-cover rounded-full mix-blend-screen" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCD3K-f55dvAZUkrWMEHcZKe_Rulg3059TzulbQAE9n5CQ_jygGaSgmdULfkoZOccjyjfCug2Pe6chiaSjp_NB3uRti8hwMuWOtuKKIvindc20DiK7lTido3DaF3Obj03K2kGpfOMPy7SkCTyXJEZ-IskPk6_CGXfpL0YsILFaQIW8eROQXqBe_Fx8A6uReoxfP154JoHb2RZnIrgdw9JiPHMa4UMnxhcoX3vStkUo4qJmKiSg-pC_6Bw"
          />
        </div>
        <div>
          <h1 className="font-sans text-xl font-bold text-primary tracking-tight">KSP Intelligence</h1>
          <p className="font-mono text-xs font-semibold text-on-surface-variant uppercase">Unit 01 - Analyst</p>
        </div>
      </div>

      <ul className="flex flex-col gap-1 px-4 flex-1">
        {navItems.map((item) => (
          <li key={item.name}>
            <NavLink
              to={item.path}
              className={({ isActive }) => 
                `flex items-center gap-4 px-4 py-3 rounded-lg transition-all duration-200 active:scale-95 ` + 
                (isActive 
                  ? "text-primary bg-primary-container/20 border-r-4 border-primary" 
                  : "text-on-surface-variant hover:text-on-surface hover:bg-white/5")
              }
            >
              <item.icon size={20} />
              <span className="font-sans text-sm font-semibold">{item.name}</span>
            </NavLink>
          </li>
        ))}
      </ul>

      <div className="px-6 mt-auto flex flex-col gap-4">
        <NavLink 
          to="/new-investigation"
          className={({ isActive }) => 
            `w-full font-sans font-semibold text-sm rounded-lg py-3 transition-colors active:scale-95 flex items-center justify-center gap-2 ` +
            (isActive ? "bg-primary/90 text-on-primary border border-primary" : "bg-primary text-on-primary hover:bg-primary/90")
          }
        >
          <Plus size={20} />
          New Investigation
        </NavLink>
        <div className="h-px bg-white/10 w-full my-2"></div>
        <ul className="flex flex-col gap-1">
          <li>
            <NavLink 
              to="/security"
              className={({ isActive }) => 
                `flex items-center gap-4 px-4 py-2 rounded-lg transition-all duration-200 cursor-pointer ` +
                (isActive ? "text-primary bg-primary-container/20 border-r-4 border-primary" : "text-on-surface-variant hover:text-on-surface hover:bg-white/5")
              }
            >
              <Lock size={20} />
              <span className="font-sans text-sm">Security</span>
            </NavLink>
          </li>
          <li>
            <NavLink to="/login" className="flex items-center gap-4 px-4 py-2 rounded-lg text-error hover:bg-error/10 transition-all duration-200 cursor-pointer">
              <LogOut size={20} />
              <span className="font-sans text-sm">Log Out</span>
            </NavLink>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Sidebar;
