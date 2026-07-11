import { Filter, X, Clock, AlertTriangle, User, Phone, Bot, Send } from 'lucide-react';
import { useState } from 'react';

const CrimeMap = () => {
  const [selectedIncident, setSelectedIncident] = useState(true);

  return (
    <div className="flex-1 relative w-full h-full overflow-hidden bg-background rounded-xl -m-6 border border-white/10">
      {/* Interactive Map Background */}
      <div 
        className="absolute inset-0 z-0 bg-[#020617] bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px]" 
        style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCdCNU57WgbAb3Z3cuTy_KSNsI3UbejfP6ZoVW0pCO2UPHesbZAge_QHN8DwIyjiLvHfeqWPhAQWFpcORxmt1mGwzApghsNGnxzy9uDXgK4AZLr3OB2fxfFFZ6Yq6jLFoE9Jjyag4CBcg_Hg5miloR4b8ACrHYtoArO1ovazyyUmZihROw7UJJB6-Rq31dhmamRHz-elZYXa4axI3gNPpQlkmKOZq8XbInCavnoHWDtjit-J5PBXRgaig')", backgroundSize: 'cover', backgroundPosition: 'center' }}
      >
        {/* Simulated Map Pins */}
        <MapPin top="30%" left="45%" type="critical" onClick={() => setSelectedIncident(true)} />
        <MapPin top="65%" left="60%" type="critical" onClick={() => setSelectedIncident(true)} />
        <MapPin top="40%" left="70%" type="active" onClick={() => setSelectedIncident(true)} />
        <MapPin top="20%" left="55%" type="active" onClick={() => setSelectedIncident(true)} />
        <MapPin top="50%" left="30%" type="active" onClick={() => setSelectedIncident(true)} />
      </div>

      {/* Left Filter Panel (Floating) */}
      <div className="absolute left-4 top-4 z-10 w-72 flex flex-col gap-4">
        <div className="glass rounded-xl p-5 shadow-lg flex flex-col gap-6">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <h2 className="font-sans text-lg font-semibold text-on-surface flex items-center gap-2">
              <Filter className="text-primary" size={20} />
              Filters
            </h2>
            <button className="text-xs font-semibold text-primary hover:text-primary-fixed transition-colors uppercase">Reset</button>
          </div>
          
          {/* Timeframe */}
          <div className="space-y-3">
            <label className="font-mono text-xs font-semibold text-on-surface-variant block uppercase tracking-wider">Timeframe</label>
            <div className="flex flex-wrap gap-2">
              <button className="px-3 py-1.5 rounded-md bg-primary/20 text-primary border border-primary/30 text-sm font-medium transition-colors hover:bg-primary/30">Live</button>
              <button className="px-3 py-1.5 rounded-md bg-surface-container border border-white/5 text-on-surface-variant text-sm hover:bg-white/5 transition-colors">24h</button>
              <button className="px-3 py-1.5 rounded-md bg-surface-container border border-white/5 text-on-surface-variant text-sm hover:bg-white/5 transition-colors">7d</button>
              <button className="px-3 py-1.5 rounded-md bg-surface-container border border-white/5 text-on-surface-variant text-sm hover:bg-white/5 transition-colors">30d</button>
            </div>
          </div>

          {/* Incident Type */}
          <div className="space-y-3">
            <label className="font-mono text-xs font-semibold text-on-surface-variant block uppercase tracking-wider">Incident Type</label>
            <div className="space-y-2">
              <Checkbox label="Critical Events" colorClass="bg-error" defaultChecked />
              <Checkbox label="Active Surveillance" colorClass="bg-tertiary" defaultChecked />
              <Checkbox label="Resolved Cases" colorClass="bg-outline" />
            </div>
          </div>
        </div>
      </div>

      {/* Right Detail Panel (Floating) */}
      {selectedIncident && (
        <div className="absolute right-4 top-4 bottom-4 z-10 w-80 lg:w-96 flex flex-col">
          <div className="glass rounded-xl h-full shadow-2xl flex flex-col overflow-hidden bg-background/80">
            {/* Detail Header */}
            <div className="p-5 border-b border-white/10 bg-gradient-to-br from-error-container/20 to-transparent relative">
              <div className="absolute top-0 left-0 w-full h-1 bg-error"></div>
              <div className="flex justify-between items-start mb-3">
                <span className="px-2 py-1 rounded bg-error/20 text-error text-[10px] font-bold tracking-wider border border-error/30 uppercase">Priority 1</span>
                <button className="text-on-surface-variant hover:text-on-surface" onClick={() => setSelectedIncident(false)}>
                  <X size={18} />
                </button>
              </div>
              <h3 className="font-sans text-lg font-semibold text-on-surface mb-1">Suspicious Activity - Sector 7G</h3>
              <div className="flex items-center gap-2 text-on-surface-variant text-sm">
                <Clock size={16} />
                <span>10:42 AM (12 min ago)</span>
              </div>
            </div>

            {/* Detail Body */}
            <div className="flex-1 overflow-y-auto p-5 space-y-6 custom-scrollbar">
              {/* Quick Stats Grid */}
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-surface-container/50 border border-white/5 rounded-lg p-3">
                  <div className="font-mono text-[10px] font-semibold text-on-surface-variant mb-1 uppercase tracking-wider">Incident #</div>
                  <div className="font-mono text-[13px] font-medium text-primary">INC-2023-8992</div>
                </div>
                <div className="bg-surface-container/50 border border-white/5 rounded-lg p-3">
                  <div className="font-mono text-[10px] font-semibold text-on-surface-variant mb-1 uppercase tracking-wider">Risk Score</div>
                  <div className="font-mono text-[13px] font-bold text-error flex items-center gap-1">
                    94/100 <AlertTriangle size={14} />
                  </div>
                </div>
              </div>

              {/* Assigned Officer */}
              <div>
                <div className="font-mono text-[10px] font-semibold text-on-surface-variant mb-2 uppercase tracking-wider">Assigned Officer</div>
                <div className="flex items-center gap-3 p-3 rounded-lg border border-white/10 bg-surface-container-highest/30">
                  <div className="w-10 h-10 rounded-full bg-surface-container border border-white/20 flex items-center justify-center overflow-hidden">
                    <User className="text-primary" size={20} />
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-medium text-on-surface">Det. Sarah Jenkins</div>
                    <div className="text-xs text-on-surface-variant flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-tertiary"></span> En Route (ETA 4m)
                    </div>
                  </div>
                  <button className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary hover:bg-primary/20 transition-colors">
                    <Phone size={14} />
                  </button>
                </div>
              </div>

              {/* AI Synopsis */}
              <div>
                <div className="font-mono text-[10px] font-semibold text-on-surface-variant mb-2 flex items-center gap-1 uppercase tracking-wider">
                  <Bot size={14} className="text-primary" />
                  AI Synopsis
                </div>
                <p className="text-sm text-on-surface-variant leading-relaxed bg-surface-container-low/50 p-4 rounded-lg border border-white/5 border-l-2 border-l-primary">
                  Multiple anomalous movement patterns detected converging on target coordinate. Heat signature analysis suggests 3-5 individuals. Cross-referencing facial recognition data indicates potential match with known associates from Case File Omega-4. Recommend immediate tactical intervention.
                </p>
              </div>
            </div>

            {/* Action Footer */}
            <div className="p-4 border-t border-white/10 bg-surface-container-lowest/80 flex gap-3">
              <button className="flex-1 py-2 px-4 rounded-lg bg-surface-container border border-white/10 text-on-surface hover:bg-white/5 transition-colors text-sm font-medium">
                Log Note
              </button>
              <button className="flex-1 py-2 px-4 rounded-lg bg-primary text-on-primary hover:bg-primary-fixed transition-colors text-sm font-medium flex items-center justify-center gap-2 shadow-lg shadow-primary/20">
                Dispatch Unit
                <Send size={16} />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const MapPin = ({ top, left, type, onClick }) => {
  const isCritical = type === 'critical';
  const colorClass = isCritical ? 'bg-error' : 'bg-tertiary';
  const pulseClass = isCritical ? 'animate-pulse-slow shadow-[0_0_15px_rgba(255,180,171,0.7)]' : 'animate-pulse-slow shadow-[0_0_15px_rgba(123,208,255,0.7)]';

  return (
    <div 
      className="absolute flex flex-col items-center group cursor-pointer"
      style={{ top, left, transform: 'translate(-50%, -50%)' }}
      onClick={onClick}
    >
      <div className={`w-4 h-4 rounded-full border-2 border-background z-10 ${colorClass} ${pulseClass}`}></div>
      {isCritical && (
        <div className="h-8 w-[2px] bg-gradient-to-b from-error to-transparent mt-1"></div>
      )}
    </div>
  );
};

const Checkbox = ({ label, colorClass, defaultChecked = false }) => (
  <label className="flex items-center gap-3 cursor-pointer group">
    <input 
      type="checkbox" 
      defaultChecked={defaultChecked}
      className="w-4 h-4 text-primary bg-surface-container border-white/20 rounded focus:ring-primary focus:ring-offset-background cursor-pointer" 
    />
    <span className="text-sm text-on-surface group-hover:text-primary transition-colors flex items-center gap-2">
      <div className={`w-2 h-2 rounded-full ${colorClass}`}></div>
      {label}
    </span>
  </label>
);

export default CrimeMap;
