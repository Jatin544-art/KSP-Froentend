import { 
  BadgeInfo, 
  Bell, 
  Shield, 
  Terminal, 
  UserCog, 
  Camera, 
  Settings2, 
  ShieldAlert, 
  Edit, 
  Ban,
  Plus
} from 'lucide-react';
import { useState } from 'react';

const Settings = () => {
  return (
    <div className="flex-1 max-w-6xl mx-auto w-full flex flex-col gap-8">
      {/* Page Header */}
      <div className="mb-2 flex flex-col gap-2 border-b border-white/5 pb-6">
        <h2 className="font-sans text-4xl font-bold text-on-surface">System Configuration</h2>
        <p className="font-sans text-base text-on-surface-variant">Manage your intelligence dashboard preferences, security protocols, and operational parameters.</p>
      </div>

      {/* Settings Grid (Bento Style) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Navigation/Categories */}
        <div className="lg:col-span-3 space-y-2 relative">
          <div className="sticky top-12 flex flex-col gap-1">
            <NavButton icon={BadgeInfo} label="User Profile" active />
            <NavButton icon={Bell} label="Notifications" />
            <NavButton icon={Shield} label="Security & Access" />
            <NavButton icon={Terminal} label="API Integration" />
          </div>
        </div>

        {/* Right Column: Forms & Content */}
        <div className="lg:col-span-9 space-y-8">
          
          {/* Section: Profile Configuration */}
          <section className="glass rounded-xl p-8 shadow-lg shadow-black/20">
            <div className="flex items-center gap-3 mb-6 pb-4 border-b border-white/5">
              <UserCog className="text-primary" size={24} />
              <h3 className="font-sans text-xl font-semibold text-on-surface">Profile Configuration</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-5">
                <div>
                  <label className="block font-mono text-xs font-semibold text-on-surface-variant mb-2 ml-1 uppercase">Operative Name</label>
                  <input className="w-full bg-surface-container/50 border border-outline-variant/30 rounded-lg px-4 py-3 text-on-surface font-sans text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all" placeholder="Enter full name" type="text" defaultValue="Director A. Sharma"/>
                </div>
                <div>
                  <label className="block font-mono text-xs font-semibold text-on-surface-variant mb-2 ml-1 uppercase">Service Number / ID</label>
                  <input className="w-full bg-surface-container/30 border border-outline-variant/20 rounded-lg px-4 py-3 text-on-surface-variant font-mono text-sm opacity-70 cursor-not-allowed" disabled type="text" defaultValue="KSP-INT-8902"/>
                </div>
                <div>
                  <label className="block font-mono text-xs font-semibold text-on-surface-variant mb-2 ml-1 uppercase">Department</label>
                  <input className="w-full bg-surface-container/50 border border-outline-variant/30 rounded-lg px-4 py-3 text-on-surface font-sans text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all" type="text" defaultValue="Cyber Intelligence Cell"/>
                </div>
              </div>
              <div className="flex flex-col items-center justify-center p-6 border-2 border-dashed border-outline-variant/30 rounded-xl bg-surface-container/30 group hover:border-primary/50 transition-colors">
                <div className="w-32 h-32 rounded-full overflow-hidden mb-4 border-2 border-surface-variant relative shadow-inner">
                  <img alt="Profile Picture" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuACGIUNbUUqjaSQGlUM89VMkxGx2KgNYHUgPpzuWzb0UVjQKQowYS7cerzIiQnxC87ZLM3KhQ-myMsMnTPA5SZB_DWd4Pt_LE3WLLcu25d0uaxbMg919yFEMwXllBrs7vQgm6ZxpAaYSMO9Sjn5tKDlDtQeFSaAvSR5TslX1CMJI3FK01m0Zrzn5jk-dJQ5UdOCiQz76NtR8Q4t495dh99wR_TGmCwqdQALfk4d0alG7a0Tskt3QppvBg"/>
                  <div className="absolute inset-0 bg-background/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer backdrop-blur-sm">
                    <Camera className="text-white" size={24} />
                  </div>
                </div>
                <button className="px-4 py-2 bg-surface-container border border-outline-variant/50 text-on-surface rounded-lg font-mono text-xs font-semibold hover:bg-white/5 transition-colors">Update Credentials Image</button>
              </div>
            </div>
          </section>

          {/* Section: System Preferences */}
          <section className="glass rounded-xl p-8 shadow-lg shadow-black/20">
            <div className="flex items-center gap-3 mb-6 pb-4 border-b border-white/5">
              <Settings2 className="text-primary" size={24} />
              <h3 className="font-sans text-xl font-semibold text-on-surface">System Preferences</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6">
              {/* Language Dropdown */}
              <div className="md:col-span-2 max-w-md mb-2">
                <label className="block font-mono text-xs font-semibold text-on-surface-variant mb-2 ml-1 uppercase">Interface Language</label>
                <div className="relative">
                  <select className="appearance-none w-full bg-surface-container/50 border border-outline-variant/30 rounded-lg px-4 py-3 text-on-surface font-sans text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all pr-10">
                    <option defaultValue="en">English (Global Standard)</option>
                    <option value="kn">Kannada (Local Region)</option>
                    <option value="hi">Hindi (National)</option>
                  </select>
                </div>
              </div>
              
              {/* Toggles */}
              <ToggleRow 
                title="Critical Threat Alerts" 
                desc="Push notifications for Tier-1 events" 
                defaultChecked 
              />
              <ToggleRow 
                title="Automated Analysis" 
                desc="Background LLM processing on new files" 
                defaultChecked 
                isBorderBottomMd={false}
              />
              <ToggleRow 
                title="Location Tracking" 
                desc="Device GPS telemetry logging" 
              />
              <ToggleRow 
                title="Dark Web Scrape" 
                desc="Include Tor nodes in global search" 
                defaultChecked 
              />
            </div>
          </section>

          {/* Section: Role Management */}
          <section className="glass rounded-xl p-0 overflow-hidden shadow-lg shadow-black/20">
            <div className="p-8 pb-4 border-b border-white/5 flex flex-wrap gap-4 items-center justify-between">
              <div className="flex items-center gap-3">
                <ShieldAlert className="text-primary" size={24} />
                <h3 className="font-sans text-xl font-semibold text-on-surface">Delegated Authority</h3>
              </div>
              <button className="px-4 py-2 bg-primary/10 text-primary border border-primary/30 rounded-lg font-mono text-xs font-semibold hover:bg-primary/20 transition-colors flex items-center gap-2">
                <Plus size={16} />
                Add Personnel
              </button>
            </div>
            <div className="w-full overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-surface-container/30 border-b border-white/10">
                    <th className="py-4 px-8 font-mono text-xs font-semibold text-on-surface-variant uppercase tracking-wider">Officer Identity</th>
                    <th className="py-4 px-6 font-mono text-xs font-semibold text-on-surface-variant uppercase tracking-wider">Role Level</th>
                    <th className="py-4 px-6 font-mono text-xs font-semibold text-on-surface-variant uppercase tracking-wider">Last Access</th>
                    <th className="py-4 px-6 font-mono text-xs font-semibold text-on-surface-variant text-right uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  <RoleRow 
                    initials="RJ" 
                    name="Rajiv Jha" 
                    id="KSP-441" 
                    role="Field Analyst" 
                    roleColor="bg-secondary-container/50 text-secondary border-secondary/20" 
                    dotColor="bg-secondary" 
                    lastAccess="Today, 08:42" 
                  />
                  <RoleRow 
                    initials="NK" 
                    name="Nadia Khan" 
                    id="KSP-892" 
                    role="Supervisor" 
                    roleColor="bg-primary-container/30 text-primary-fixed border-primary/30" 
                    dotColor="bg-primary-fixed shadow-[0_0_8px_#b6c4ff]" 
                    lastAccess="Yesterday, 18:15" 
                  />
                </tbody>
              </table>
            </div>
          </section>

          {/* Save Action Area */}
          <div className="flex justify-end gap-4 pt-6 pb-20">
            <button className="px-6 py-3 rounded-lg border border-outline-variant text-on-surface-variant font-sans text-sm hover:bg-surface-container transition-colors">Discard Changes</button>
            <button className="px-6 py-3 rounded-lg bg-primary-container text-primary-fixed font-sans text-base font-semibold hover:bg-primary hover:text-on-primary transition-colors shadow-[0_0_15px_rgba(182,196,255,0.15)]">Save Configuration</button>
          </div>
        </div>
      </div>
    </div>
  );
};

const NavButton = ({ icon: Icon, label, active }) => (
  <button className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-all ${
    active 
      ? 'bg-surface-container border border-outline-variant/30 text-primary font-medium shadow-sm' 
      : 'text-on-surface-variant hover:bg-surface-container/50 hover:text-on-surface border border-transparent'
  }`}>
    <Icon size={20} />
    <span className="font-sans text-sm">{label}</span>
  </button>
);

const ToggleRow = ({ title, desc, defaultChecked = false, isBorderBottomMd = true }) => {
  const [checked, setChecked] = useState(defaultChecked);
  return (
    <div className={`flex items-center justify-between py-2 border-b border-white/5 ${!isBorderBottomMd ? 'md:border-b-0' : ''}`}>
      <div className="flex flex-col">
        <span className="font-sans text-sm text-on-surface font-medium">{title}</span>
        <span className="font-mono text-[11px] text-on-surface-variant opacity-80">{desc}</span>
      </div>
      <div 
        className={`w-12 h-6 rounded-full cursor-pointer transition-colors relative flex items-center ${checked ? 'bg-primary-container' : 'bg-surface-container-high'}`}
        onClick={() => setChecked(!checked)}
      >
        <div className={`w-4 h-4 rounded-full bg-white absolute transition-transform ${checked ? 'translate-x-7' : 'translate-x-1'}`} />
      </div>
    </div>
  );
}

const RoleRow = ({ initials, name, id, role, roleColor, dotColor, lastAccess }) => (
  <tr className="border-b border-white/5 hover:bg-white/5 transition-colors group">
    <td className="py-4 px-8">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-full bg-tertiary-container/50 flex items-center justify-center border border-tertiary/20 text-tertiary font-bold text-xs">{initials}</div>
        <div className="flex flex-col">
          <span className="font-sans text-sm text-on-surface">{name}</span>
          <span className="font-mono text-[10px] text-on-surface-variant opacity-70">ID: {id}</span>
        </div>
      </div>
    </td>
    <td className="py-4 px-6">
      <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs border ${roleColor}`}>
        <div className={`w-1.5 h-1.5 rounded-full ${dotColor}`}></div> {role}
      </span>
    </td>
    <td className="py-4 px-6 font-mono text-sm text-on-surface-variant">{lastAccess}</td>
    <td className="py-4 px-6 text-right">
      <button className="text-on-surface-variant hover:text-primary transition-colors p-1">
        <Edit size={18} />
      </button>
      <button className="text-on-surface-variant hover:text-error transition-colors p-1 ml-2">
        <Ban size={18} />
      </button>
    </td>
  </tr>
);

export default Settings;
