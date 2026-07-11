import { Search, Bell, History, HelpCircle } from 'lucide-react';
import { NavLink } from 'react-router-dom';

const TopNavBar = ({ title = "Crime Intelligence Assistant" }) => {
  return (
    <header className="sticky top-0 z-40 bg-background/60 backdrop-blur-md border-b border-white/10 shadow-sm flex justify-between items-center h-16 px-6">
      <div className="flex items-center gap-8">
        <span className="font-sans text-lg font-semibold text-on-surface tracking-tight">{title}</span>
        
        {/* Search Bar */}
        <div className="relative hidden lg:block w-64 ml-4">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant" size={18} />
          <input 
            className="w-full bg-surface-container/50 border border-white/10 rounded-full py-1.5 pl-9 pr-4 text-sm font-sans text-on-surface placeholder:text-on-surface-variant/50 focus:outline-none focus:border-primary/50 focus:bg-surface-container transition-all" 
            placeholder="Query intelligence..." 
            type="text"
          />
        </div>
      </div>
      
      <div className="flex items-center gap-8">
        {/* Navigation Links */}
        <nav className="hidden md:flex items-center gap-4">
          <NavLink 
            to="/directives"
            className={({ isActive }) => 
              `font-sans font-semibold text-sm transition-colors cursor-pointer ` + 
              (isActive ? "text-primary" : "text-on-surface-variant hover:text-primary")
            }
          >
            Directives
          </NavLink>
          <NavLink 
            to="/live-feed"
            className={({ isActive }) => 
              `font-sans font-semibold text-sm transition-colors cursor-pointer flex items-center gap-1 ` +
              (isActive ? "text-primary" : "text-on-surface-variant hover:text-primary")
            }
          >
            <span className="w-2 h-2 rounded-full bg-error animate-pulse"></span>
            Live Feed
          </NavLink>
        </nav>
        
        <div className="h-6 w-px bg-white/10 mx-2 hidden md:block"></div>
        
        {/* Trailing Icon Actions */}
        <div className="flex items-center gap-1">
          <button className="p-2 rounded-full text-on-surface-variant hover:text-primary hover:bg-white/5 transition-all">
            <Bell size={20} />
          </button>
          <button className="p-2 rounded-full text-on-surface-variant hover:text-primary hover:bg-white/5 transition-all">
            <History size={20} />
          </button>
          <button className="p-2 rounded-full text-on-surface-variant hover:text-primary hover:bg-white/5 transition-all">
            <HelpCircle size={20} />
          </button>
        </div>
        
        {/* Profile Image */}
        <div className="w-8 h-8 rounded-full border border-white/20 overflow-hidden cursor-pointer ml-2">
          <img 
            alt="User Profile" 
            className="w-full h-full object-cover" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDOgY6N09jCp6jcrnK7OADkjcBzbB9QnOXc_jMITuNJ-VWnqkkRK2vciB_WKExXHNs_5o1NC8lmd4NIUBu0AbGC45PTDztTubjUgVNv9wyBzYK23lWjudRB-8Y8rNYWJ0kVtvkDbxz3xubjM86JwG-1uCEqNK0uQnS_lcZFREG9qZTFoDPRo1wvbDAuuzIBZdWBC1J5z28xOeLl60BMlYEJTUgn3g5-dRkTQtXP_bDZTEyROTqdKYzXtA" 
          />
        </div>
      </div>
    </header>
  );
};

export default TopNavBar;
