import { Search, User, ScanFace, Upload, Fingerprint, MapPin, Database, ChevronRight } from 'lucide-react';
import { useState } from 'react';

const SuspectQuery = () => {
  return (
    <div className="flex-1 max-w-[1440px] mx-auto w-full flex flex-col gap-6 pt-2">
      <div className="mb-2 flex justify-between items-end">
        <div>
          <h2 className="font-sans text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary to-tertiary">Suspect Query</h2>
          <p className="font-sans text-sm text-on-surface-variant mt-1">Cross-reference national databases and facial recognition servers.</p>
        </div>
        <div className="flex gap-2">
          <button className="px-4 py-2 bg-primary text-on-primary rounded-lg border border-primary text-sm font-semibold flex items-center gap-2 hover:bg-primary/90 transition-colors shadow-lg shadow-primary/20">
            <ScanFace size={16} /> Run Biometric Match
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        
        {/* Search Parameters */}
        <div className="lg:col-span-4 flex flex-col gap-5">
          <div className="glass rounded-xl p-6 shadow-lg shadow-black/20 flex flex-col gap-5">
            <h3 className="font-sans text-lg font-semibold text-on-surface flex items-center gap-2">
              <Database className="text-primary" size={20} />
              Query Parameters
            </h3>
            
            <div className="space-y-2">
              <label className="font-mono text-xs font-semibold text-on-surface-variant uppercase tracking-wider">Search Target</label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant" size={16} />
                <input 
                  className="w-full bg-surface-container/50 border border-white/10 rounded-lg py-2.5 pl-9 pr-3 text-sm text-on-surface focus:ring-1 focus:ring-primary outline-none" 
                  placeholder="Name, Alias, or ID Number..." 
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="font-mono text-xs font-semibold text-on-surface-variant uppercase tracking-wider">Image / Biometric Upload</label>
              <div className="w-full h-32 border-2 border-dashed border-white/10 rounded-lg bg-surface-container/30 hover:bg-white/5 transition-colors flex flex-col items-center justify-center cursor-pointer group">
                <Upload size={24} className="text-on-surface-variant group-hover:text-primary transition-colors mb-2" />
                <span className="text-sm font-semibold text-on-surface">Upload photo for facial match</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="font-mono text-xs font-semibold text-on-surface-variant uppercase tracking-wider">Gender</label>
                <select className="w-full bg-surface-container/50 border border-white/10 rounded-lg py-2 px-3 text-sm text-on-surface focus:ring-1 focus:ring-primary appearance-none outline-none cursor-pointer">
                  <option>Any</option>
                  <option>Male</option>
                  <option>Female</option>
                  <option>Other</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="font-mono text-xs font-semibold text-on-surface-variant uppercase tracking-wider">Age Range</label>
                <select className="w-full bg-surface-container/50 border border-white/10 rounded-lg py-2 px-3 text-sm text-on-surface focus:ring-1 focus:ring-primary appearance-none outline-none cursor-pointer">
                  <option>Any</option>
                  <option>18-25</option>
                  <option>26-35</option>
                  <option>36-45</option>
                  <option>46+</option>
                </select>
              </div>
            </div>

            <button className="w-full mt-2 bg-surface-container border border-white/10 hover:bg-white/10 text-on-surface py-2.5 rounded-lg text-sm font-semibold transition-colors">
              Advanced Filters
            </button>
          </div>
        </div>

        {/* Results Canvas */}
        <div className="lg:col-span-8 flex flex-col gap-4">
          <div className="flex justify-between items-end mb-1">
            <span className="font-sans text-sm text-on-surface-variant">Showing <strong className="text-on-surface">2</strong> probable matches</span>
            <div className="flex items-center gap-4 text-xs font-mono uppercase text-on-surface-variant">
              <span>Sort: Match %</span>
              <span>View: Grid</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            {/* Suspect Profile 1 */}
            <div className="glass rounded-xl p-6 shadow-lg shadow-black/20 flex flex-col gap-4 border border-tertiary/30 bg-tertiary/5 relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-3 bg-tertiary/20 rounded-bl-xl border-b border-l border-tertiary/30">
                <span className="font-mono text-xs font-bold text-tertiary">98% MATCH</span>
              </div>
              
              <div className="flex gap-4">
                <div className="w-24 h-24 rounded-lg bg-surface-container border border-white/10 overflow-hidden shrink-0 flex items-center justify-center">
                  <User size={40} className="text-on-surface-variant" />
                </div>
                <div>
                  <div className="font-mono text-[10px] text-on-surface-variant uppercase tracking-wider mb-1">Target ID: SUS-8921</div>
                  <h3 className="font-sans text-xl font-bold text-on-surface mb-1">John Doe</h3>
                  <div className="flex items-center gap-1.5 text-xs text-on-surface-variant mb-2">
                    <span className="px-1.5 py-0.5 rounded bg-error/10 text-error border border-error/20 uppercase font-bold text-[10px]">High Risk</span>
                    <span>• Alias: "Shadow"</span>
                  </div>
                  <p className="font-sans text-sm text-on-surface-variant line-clamp-2">Known associate of Sector 4 syndicate. Wanted for multiple counts of aggravated assault.</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 mt-2">
                <div className="bg-surface-container/50 border border-white/5 rounded-lg p-2.5 flex items-center gap-2">
                  <Fingerprint className="text-primary" size={16} />
                  <div className="flex flex-col">
                    <span className="text-[10px] uppercase font-mono text-on-surface-variant">Biometrics</span>
                    <span className="text-xs font-semibold text-on-surface">On File</span>
                  </div>
                </div>
                <div className="bg-surface-container/50 border border-white/5 rounded-lg p-2.5 flex items-center gap-2">
                  <MapPin className="text-primary" size={16} />
                  <div className="flex flex-col">
                    <span className="text-[10px] uppercase font-mono text-on-surface-variant">Last Seen</span>
                    <span className="text-xs font-semibold text-on-surface">Sector 7G</span>
                  </div>
                </div>
              </div>

              <button className="w-full mt-2 bg-surface-container border border-white/5 hover:bg-white/10 text-on-surface py-2 rounded-lg text-sm font-semibold transition-colors flex items-center justify-center gap-2 group-hover:border-tertiary/50">
                View Full Dossier <ChevronRight size={16} />
              </button>
            </div>

            {/* Suspect Profile 2 */}
            <div className="glass rounded-xl p-6 shadow-lg shadow-black/20 flex flex-col gap-4 border border-white/5 relative overflow-hidden group hover:border-white/20 transition-colors">
              <div className="absolute top-0 right-0 p-3 bg-white/5 rounded-bl-xl border-b border-l border-white/10">
                <span className="font-mono text-xs font-bold text-on-surface-variant">64% MATCH</span>
              </div>
              
              <div className="flex gap-4">
                <div className="w-24 h-24 rounded-lg bg-surface-container border border-white/10 overflow-hidden shrink-0 flex items-center justify-center">
                  <User size={40} className="text-on-surface-variant" />
                </div>
                <div>
                  <div className="font-mono text-[10px] text-on-surface-variant uppercase tracking-wider mb-1">Target ID: SUS-8104</div>
                  <h3 className="font-sans text-xl font-bold text-on-surface mb-1">Unknown Subject</h3>
                  <div className="flex items-center gap-1.5 text-xs text-on-surface-variant mb-2">
                    <span className="px-1.5 py-0.5 rounded bg-surface-variant text-on-surface-variant border border-outline-variant uppercase font-bold text-[10px]">Monitor</span>
                  </div>
                  <p className="font-sans text-sm text-on-surface-variant line-clamp-2">Partial facial match from ATM security camera near the incident zone.</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 mt-2">
                <div className="bg-surface-container/50 border border-white/5 rounded-lg p-2.5 flex items-center gap-2">
                  <Fingerprint className="text-on-surface-variant" size={16} />
                  <div className="flex flex-col">
                    <span className="text-[10px] uppercase font-mono text-on-surface-variant">Biometrics</span>
                    <span className="text-xs font-semibold text-on-surface-variant">None</span>
                  </div>
                </div>
                <div className="bg-surface-container/50 border border-white/5 rounded-lg p-2.5 flex items-center gap-2">
                  <MapPin className="text-primary" size={16} />
                  <div className="flex flex-col">
                    <span className="text-[10px] uppercase font-mono text-on-surface-variant">Last Seen</span>
                    <span className="text-xs font-semibold text-on-surface">Indiranagar</span>
                  </div>
                </div>
              </div>

              <button className="w-full mt-2 bg-surface-container border border-white/5 hover:bg-white/10 text-on-surface py-2 rounded-lg text-sm font-semibold transition-colors flex items-center justify-center gap-2 group-hover:border-white/20">
                View Partial Dossier <ChevronRight size={16} />
              </button>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default SuspectQuery;
