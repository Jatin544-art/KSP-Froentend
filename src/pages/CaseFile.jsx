import { 
  Eye, 
  Download, 
  Share2, 
  Sparkles, 
  FileText, 
  User, 
  Users, 
  FolderOpen, 
  Video, 
  Image as ImageIcon, 
  FileAudio, 
  Activity, 
  Filter, 
  ArrowUp 
} from 'lucide-react';

const CaseFile = () => {
  return (
    <>
      {/* Abstract background pattern */}
      <div className="absolute inset-0 pointer-events-none opacity-5 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/30 via-background to-background"></div>
      
      <div className="max-w-[1600px] mx-auto space-y-8 relative z-10 w-full">
        
        {/* Case Header & Actions */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-error/10 border border-error/20 text-error font-mono text-xs font-semibold uppercase">
                <span className="w-2 h-2 rounded-full bg-error animate-pulse-slow"></span>
                ACTIVE / CRITICAL
              </span>
              <span className="text-on-surface-variant font-sans text-sm flex items-center gap-1">
                <Eye size={16} /> Internal Use Only
              </span>
            </div>
            <h2 className="font-sans text-4xl font-bold text-on-surface">FIR #2024-8842</h2>
            <p className="font-sans text-base text-on-surface-variant">Aggravated Assault • Sector 4, Downtown • Oct 24, 2024</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button className="glass px-4 py-2.5 rounded-xl font-sans text-sm text-on-surface hover:bg-white/10 transition-colors flex items-center gap-2">
              <Download size={18} />
              Download PDF
            </button>
            <button className="glass px-4 py-2.5 rounded-xl font-sans text-sm text-on-surface hover:bg-white/10 transition-colors flex items-center gap-2">
              <Share2 size={18} />
              Share Case
            </button>
            <button className="bg-primary text-on-primary px-5 py-2.5 rounded-xl font-sans text-sm font-semibold hover:bg-primary/90 transition-colors flex items-center gap-2 shadow-lg shadow-primary/20">
              <Sparkles size={18} fill="currentColor" />
              Generate AI Summary
            </button>
          </div>
        </div>

        {/* Main Layout Grid */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
          {/* Left Column (Profiles & Summary) */}
          <div className="xl:col-span-8 space-y-5">
            {/* AI Summary */}
            <section className="glass rounded-xl p-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-10">
                <FileText size={60} />
              </div>
              <h3 className="font-sans text-xl font-semibold text-primary mb-4 flex items-center gap-2">
                <FileText size={24} />
                AI Case Brief
              </h3>
              <div className="space-y-4 font-sans text-base text-on-surface/90 leading-relaxed">
                <p>At approximately 23:14 on Oct 24, units responded to a reported altercation outside the 'Neon Lights' establishment in Sector 4. Preliminary analysis of dispatch logs and street-level surveillance indicates a targeted aggravated assault involving three unidentified assailants and one male victim.</p>
                <p>The victim sustained blunt force trauma and lacerations, currently stable at City General. Assailants fled northbound in a dark-colored, late-model sedan (partial plates recovered: JD-9**). Weapon suspected: blunt instrument, possibly a telescoping baton, based on wound patterns.</p>
              </div>
              <div className="mt-6 flex gap-2">
                <span className="px-2 py-1 bg-surface-variant rounded font-mono text-xs text-on-surface-variant border border-white/5">Tags:</span>
                <span className="px-2 py-1 bg-primary/10 rounded font-mono text-xs text-primary border border-primary/20">#Assault</span>
                <span className="px-2 py-1 bg-primary/10 rounded font-mono text-xs text-primary border border-primary/20">#Sector4</span>
                <span className="px-2 py-1 bg-error/10 rounded font-mono text-xs text-error border border-error/20">#Weapons</span>
              </div>
            </section>

            {/* Profiles Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* Victim Profile */}
              <div className="glass rounded-xl p-6 border-t-4 border-t-tertiary">
                <div className="flex justify-between items-start mb-4">
                  <h4 className="font-mono text-xs font-semibold text-tertiary uppercase tracking-wider">Victim Profile</h4>
                  <User className="text-tertiary/50" size={24} />
                </div>
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 rounded-full bg-surface-variant overflow-hidden border-2 border-tertiary/30">
                    <img alt="Victim Photo" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD_p1CkG3bnTtCcb54um4O92SAuR5FiiVW2jA-HLxMR8rk88zsvCL7Q7IXDY1-PaxlKfloVkYbrho9WTgGWZhvw5p5W42RiQxLd6KS1cd-NTQO9VQHwyzjQ05zLyCTwchwgtnvdBYdLbt6jDxeDxKTWILsfYWR-lq4yLg6tnamDhrr7prDjT_1KLP_sLliawqmGVbFQLfFn2vz_HFfwecVngIcVVXKeIt-LEwLzXu8jbBA-kWa1Jzlt6g" />
                  </div>
                  <div>
                    <div className="font-sans text-lg font-semibold text-on-surface">Marcus Vance</div>
                    <div className="font-sans text-sm text-on-surface-variant">DOB: 12/04/1982 (42 Yrs)</div>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between border-b border-white/5 pb-2">
                    <span className="text-on-surface-variant font-sans text-sm">Status</span>
                    <span className="text-on-surface font-sans text-sm font-medium">Stable (Hospitalized)</span>
                  </div>
                  <div className="flex justify-between border-b border-white/5 pb-2">
                    <span className="text-on-surface-variant font-sans text-sm">Prior Record</span>
                    <span className="text-on-surface font-sans text-sm font-medium">None / Clean</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-on-surface-variant font-sans text-sm">Contact</span>
                    <span className="text-on-surface font-sans text-sm font-medium">Redacted for privacy</span>
                  </div>
                </div>
              </div>

              {/* Suspect Info */}
              <div className="glass rounded-xl p-6 border-t-4 border-t-error">
                <div className="flex justify-between items-start mb-4">
                  <h4 className="font-mono text-xs font-semibold text-error uppercase tracking-wider">Suspect Intelligence</h4>
                  <Users className="text-error/50" size={24} />
                </div>
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 rounded-full bg-surface-variant flex items-center justify-center border-2 border-error/30 border-dashed">
                    <Users className="text-error/50" size={32} />
                  </div>
                  <div>
                    <div className="font-sans text-lg font-semibold text-on-surface">Unknown x3</div>
                    <div className="font-sans text-sm text-on-surface-variant">Pending Identification</div>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between border-b border-white/5 pb-2">
                    <span className="text-on-surface-variant font-sans text-sm">Vehicle</span>
                    <span className="text-on-surface font-sans text-sm font-medium">Dark Sedan (JD-9**)</span>
                  </div>
                  <div className="flex justify-between border-b border-white/5 pb-2">
                    <span className="text-on-surface-variant font-sans text-sm">Build</span>
                    <span className="text-on-surface font-sans text-sm font-medium">Avg/Athletic (Est)</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-on-surface-variant font-sans text-sm">Risk Level</span>
                    <span className="text-error font-sans text-sm font-semibold">High / Armed</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Evidence Gallery */}
            <section className="glass rounded-xl p-6">
              <div className="flex justify-between items-center mb-6">
                <h3 className="font-sans text-xl font-semibold text-on-surface flex items-center gap-2">
                  <FolderOpen size={24} />
                  Evidence Gallery
                </h3>
                <button className="text-primary font-sans text-sm hover:underline flex items-center gap-1">
                  View All (12) <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </button>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="group relative rounded-lg overflow-hidden border border-white/10 aspect-square cursor-pointer">
                  <img alt="CCTV Footage" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDRvxZakrAFmzq8HtZfdAB-1UFr9WA4b5T-w9qciZOFDMY82B9Gjefz6rOibMWVDlZFjArfhMmAvVLPToohRgp4t9FlQrt-qi9-13v5p25NUiWOMkPgbwc3sCdPbx_h_jsLwR4ql5zmYp7BvV--WytQAAi_pBz9MzKHpYRhVkQ_YHcA6HXe7vB1McifHzzPtrvA6fggJseCfE8_JtLh0rHHYKBST156yLKcdDRDoBRjE6HLQDfFPI0GEw" />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent flex flex-col justify-end p-3 opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="font-mono text-[11px] font-semibold text-primary">EV-01: CCTV Still</span>
                  </div>
                  <div className="absolute top-2 right-2 bg-background/80 backdrop-blur rounded p-1">
                    <Video className="text-white" size={16} />
                  </div>
                </div>
                <div className="group relative rounded-lg overflow-hidden border border-white/10 aspect-square cursor-pointer">
                  <img alt="Weapon Recovered" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDerYnWax9l7Kcl2Vu-PZDaskb-1Nt0qxyCqk2Sh8KBCUejAuZx4snRSy3_Hk-81frItxQLTqrKD6wafs19nkSRPnF9aptbrIDNc2vndTcF3o3-r2tlydO5lqofqHE8CdHaQ4_D3vhVpoDQJ4fz5AVTQIPTbOmZD9PojreuGgeumaKEnABSbjDJKi4afvI4W7Rmddw1PfZrILZKULOAK0G2hz_aaQRGy0_EglGMsxv8rtcLeiCXl2QlLw" />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent flex flex-col justify-end p-3 opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="font-mono text-[11px] font-semibold text-primary">EV-02: Weapon</span>
                  </div>
                  <div className="absolute top-2 right-2 bg-background/80 backdrop-blur rounded p-1">
                    <ImageIcon className="text-white" size={16} />
                  </div>
                </div>
                <div className="group relative rounded-lg overflow-hidden border border-white/10 aspect-square bg-surface-variant flex items-center justify-center cursor-pointer hover:bg-surface-bright transition-colors">
                  <div className="text-center p-2">
                    <FileText className="text-on-surface-variant mb-1 mx-auto" size={36} />
                    <div className="font-mono text-[11px] font-semibold text-on-surface">Witness_Stmt_01.pdf</div>
                  </div>
                </div>
                <div className="group relative rounded-lg overflow-hidden border border-white/10 aspect-square bg-surface-variant flex items-center justify-center cursor-pointer hover:bg-surface-bright transition-colors">
                  <div className="text-center p-2">
                    <FileAudio className="text-on-surface-variant mb-1 mx-auto" size={36} />
                    <div className="font-mono text-[11px] font-semibold text-on-surface">Dispatch_Log.wav</div>
                  </div>
                </div>
              </div>
            </section>
          </div>

          {/* Right Column (Timeline) */}
          <div className="xl:col-span-4">
            <section className="glass rounded-xl p-6 h-full border-l-4 border-l-primary/50 flex flex-col">
              <div className="flex justify-between items-center mb-6">
                <h3 className="font-sans text-xl font-semibold text-on-surface flex items-center gap-2">
                  <Activity size={24} />
                  Activity Timeline
                </h3>
                <button className="p-1 text-on-surface-variant hover:text-primary transition-colors">
                  <Filter size={20} />
                </button>
              </div>
              <div className="relative pl-6 border-l border-white/10 space-y-8 pb-4 flex-1">
                <TimelineItem 
                  time="Oct 24, 23:14 (0H)" 
                  title="Initial Dispatch Call" 
                  desc="Units 4A and 4B dispatched to Sector 4 following anonymous 911 report of assault in progress." 
                  active 
                />
                <TimelineItem 
                  time="Oct 24, 23:22 (+8m)" 
                  title="Units On Scene" 
                  desc="Victim located. Assailants had fled. EMS requested immediately. Area cordoned off." 
                />
                <TimelineItem 
                  time="Oct 25, 00:15 (+1h 1m)" 
                  title="Evidence Collected" 
                  desc="CSU recovered suspected weapon (baton) from alleyway. Sent for biological trace analysis." 
                  attachment="EV-02_Log" 
                />
                <TimelineItem 
                  time="Oct 25, 08:30 (+9h 16m)" 
                  title="CCTV Analyzed" 
                  desc="Intelligence desk isolated dark sedan fleeing scene. Partial plate match initiated in system." 
                />
                <div className="relative opacity-50">
                  <div className="absolute -left-[30px] bg-transparent border border-white/20 border-dashed w-4 h-4 rounded-full"></div>
                  <div className="font-mono text-[12px] font-semibold text-on-surface-variant mb-1">Pending</div>
                  <div className="font-sans text-base font-semibold text-on-surface italic">Victim Statement</div>
                  <div className="font-sans text-sm text-on-surface-variant mt-1">Awaiting medical clearance to interview victim at City General.</div>
                </div>
              </div>
              
              {/* Chat Input */}
              <div className="mt-8 pt-4 border-t border-white/10">
                <div className="bg-surface-variant/50 backdrop-blur border border-white/10 rounded-full p-1 flex items-center">
                  <input className="bg-transparent border-none focus:ring-0 text-on-surface font-sans text-sm w-full px-4 placeholder:text-on-surface-variant/50 outline-none" placeholder="Ask AI about this case..." type="text" />
                  <button className="bg-primary text-on-primary w-8 h-8 rounded-full flex items-center justify-center hover:bg-primary/90 transition-colors shrink-0">
                    <ArrowUp size={18} />
                  </button>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </>
  );
};

const TimelineItem = ({ time, title, desc, active, attachment }) => (
  <div className="relative">
    {active ? (
      <div className="absolute -left-[30px] bg-background border border-primary text-primary w-4 h-4 rounded-full flex items-center justify-center shadow-[0_0_10px_rgba(182,196,255,0.5)]">
        <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
      </div>
    ) : (
      <div className="absolute -left-[30px] bg-surface-variant border border-white/20 text-on-surface-variant w-4 h-4 rounded-full"></div>
    )}
    <div className={`font-mono text-[12px] font-semibold mb-1 ${active ? 'text-primary' : 'text-on-surface-variant'}`}>{time}</div>
    <div className="font-sans text-base font-semibold text-on-surface">{title}</div>
    <div className="font-sans text-sm text-on-surface-variant mt-1">{desc}</div>
    {attachment && (
      <div className="mt-2 inline-flex items-center gap-1.5 bg-surface-bright px-2 py-1 rounded text-xs text-on-surface border border-white/5 cursor-pointer hover:bg-white/10">
        <FileText size={14} /> {attachment}
      </div>
    )}
  </div>
);

export default CaseFile;
