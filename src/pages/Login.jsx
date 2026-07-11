import { useNavigate } from 'react-router-dom';
import { Badge, Lock, LogIn, AlertTriangle } from 'lucide-react';

const Login = () => {
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    navigate('/dashboard');
  };

  return (
    <>
      <div className="mb-8 flex flex-col items-center">
        <img 
          alt="KSP Intelligence Logo" 
          className="w-24 h-24 mb-4 rounded-full border-2 border-primary/30 shadow-[0_0_30px_rgba(182,196,255,0.15)]" 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuD0ZmRnTESNV4avE7lNiqtGXB8j82XKIG8frsxH61ylH7mJiAP7-1dqYVtqugtkktepeE3iJ9SLhFfsChBtQr80rYlle-yGHuhdw_djZB60H4GeG1eMa38cjotByR4nGafUtGci55tNbq84a6ukvpwIxBnmaNxIOO1wwpO0-EHV2joO5iY_ECu2MOANDqMaYo4WxYHm_iOdjhYjVW4r11MkFdDeGVzLt1q1SMYKQR_wt18YUrD5ml_Yig" 
        />
        <h1 className="font-sans text-3xl font-semibold text-on-surface text-center tracking-tight">KSP Intelligence</h1>
        <p className="font-sans text-sm text-on-surface-variant mt-2 text-center uppercase tracking-widest opacity-80">Crime Intelligence Assistant</p>
      </div>
      
      <div className="glass-card rounded-xl w-full p-8 relative overflow-hidden bg-gradient-to-br from-white/5 to-transparent">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-50"></div>
        
        <form className="space-y-4" onSubmit={handleLogin}>
          <div>
            <label className="block font-mono text-xs font-semibold text-on-surface-variant mb-2 uppercase tracking-widest" htmlFor="username">Network ID</label>
            <div className="relative">
              <Badge className="absolute left-3 top-1/2 -translate-y-1/2 text-outline-variant" size={20} />
              <input 
                className="w-full bg-surface-container-highest/50 border border-outline-variant/30 rounded focus:border-primary focus:ring-1 focus:ring-primary text-on-surface font-mono text-sm py-2 pl-10 pr-3 transition-colors outline-none" 
                id="username" 
                name="username" 
                placeholder="Enter operative ID" 
                type="text" 
              />
            </div>
          </div>
          
          <div>
            <label className="block font-mono text-xs font-semibold text-on-surface-variant mb-2 uppercase tracking-widest" htmlFor="password">Access Code</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-outline-variant" size={20} />
              <input 
                className="w-full bg-surface-container-highest/50 border border-outline-variant/30 rounded focus:border-primary focus:ring-1 focus:ring-primary text-on-surface font-mono text-sm py-2 pl-10 pr-3 transition-colors outline-none" 
                id="password" 
                name="password" 
                placeholder="•••••••••" 
                type="password" 
              />
            </div>
          </div>
          
          <div className="flex items-center justify-between pt-2">
            <label className="flex items-center space-x-2 cursor-pointer group">
              <input className="rounded bg-surface-container border-outline-variant/50 text-primary focus:ring-primary focus:ring-offset-background group-hover:border-primary/50 transition-colors cursor-pointer" type="checkbox" />
              <span className="font-sans text-sm text-on-surface-variant group-hover:text-on-surface transition-colors">Remember Credentials</span>
            </label>
            <a className="font-sans text-sm text-primary hover:text-primary-fixed transition-colors" href="#">Recover Access</a>
          </div>
          
          <button 
            className="w-full mt-4 bg-primary-container text-on-primary-container font-sans font-semibold text-lg py-3 px-4 rounded hover:bg-primary hover:text-on-primary transition-all duration-300 flex justify-center items-center space-x-2 group relative overflow-hidden" 
            type="submit"
          >
            <span className="relative z-10">Secure Login</span>
            <LogIn className="relative z-10 group-hover:translate-x-1 transition-transform" size={20} />
            <div className="absolute inset-0 h-full w-full bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:animate-pulse-slow"></div>
          </button>
        </form>
      </div>
      
      <div className="mt-8 text-center space-y-2">
        <p className="font-mono text-xs font-semibold text-error tracking-widest flex items-center justify-center space-x-1 uppercase">
          <AlertTriangle size={14} />
          <span>Authorized Personnel Only</span>
        </p>
        <p className="font-sans text-xs text-outline">
          © 2024 KSP Intelligence Network. All access logged and monitored.
        </p>
      </div>
    </>
  );
};

export default Login;
