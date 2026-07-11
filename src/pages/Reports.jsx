import { 
  Calendar, 
  BarChart2, 
  Building2, 
  Activity, 
  Settings2, 
  Plus, 
  Play, 
  RefreshCw, 
  Download, 
  Hourglass
} from 'lucide-react';

const Reports = () => {
  return (
    <div className="flex-1 max-w-7xl mx-auto w-full flex flex-col gap-8">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="font-sans text-3xl font-bold text-on-surface">Reports Generation</h2>
          <p className="font-sans text-sm text-on-surface-variant mt-1">Configure, generate, and manage intelligence reports.</p>
        </div>
        <button className="bg-primary-container text-primary-fixed px-4 py-2 rounded-lg flex items-center gap-2 font-sans text-sm font-semibold hover:bg-primary-fixed-variant transition-colors">
          <Plus size={20} />
          New Custom Template
        </button>
      </div>

      {/* Bento Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left Column: Report Types & Config */}
        <div className="lg:col-span-8 flex flex-col gap-5">
          {/* Report Types Grid */}
          <section>
            <h3 className="font-sans text-lg font-semibold text-primary mb-4">Standard Report Templates</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <TemplateCard 
                icon={Calendar} 
                title="Daily Briefing" 
                desc="Summary of past 24h incidents, arrests, and active alerts." 
                active 
              />
              <TemplateCard 
                icon={BarChart2} 
                title="Weekly Crime Stats" 
                desc="Aggregated statistics with YoY comparisons and trend lines." 
              />
              <TemplateCard 
                icon={Building2} 
                title="Monthly District Audit" 
                desc="Comprehensive breakdown by precinct and demographic impact." 
              />
              <TemplateCard 
                icon={Activity} 
                title="Incident Analysis" 
                desc="Deep dive into specific case types or geographic hotspots." 
              />
            </div>
          </section>

          {/* Configuration Panel */}
          <section className="glass-card rounded-xl p-6 mt-4 border border-primary/30">
            <div className="flex items-center gap-3 mb-6 pb-4 border-b border-white/10">
              <Settings2 className="text-primary" size={24} />
              <h3 className="font-sans text-lg font-semibold text-on-surface">Report Configuration: Daily Briefing</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex flex-col gap-2">
                <label className="font-mono text-xs font-semibold text-on-surface-variant uppercase tracking-wider">Date Range</label>
                <select className="bg-surface-container/50 border border-outline-variant/30 text-on-surface w-full rounded-lg px-3 py-2 text-sm appearance-none outline-none focus:border-primary">
                  <option>Last 24 Hours</option>
                  <option>Last 48 Hours</option>
                  <option>Custom Range...</option>
                </select>
              </div>
              <div className="flex flex-col gap-2">
                <label className="font-mono text-xs font-semibold text-on-surface-variant uppercase tracking-wider">Jurisdiction</label>
                <select className="bg-surface-container/50 border border-outline-variant/30 text-on-surface w-full rounded-lg px-3 py-2 text-sm appearance-none outline-none focus:border-primary">
                  <option>All Districts</option>
                  <option>Central Command</option>
                  <option>North Precinct</option>
                  <option>South Precinct</option>
                </select>
              </div>
              <div className="flex flex-col gap-2 md:col-span-2">
                <label className="font-mono text-xs font-semibold text-on-surface-variant uppercase tracking-wider">Data Inclusion</label>
                <div className="flex flex-wrap gap-4 mt-1">
                  <Checkbox label="Incident Narratives" checked />
                  <Checkbox label="Arrest Logs" checked />
                  <Checkbox label="Officer Deployments" />
                </div>
              </div>
            </div>
            <div className="mt-8 flex justify-end gap-3 pt-6 border-t border-white/10">
              <button className="bg-white/5 border border-white/10 text-primary px-4 py-2 rounded-lg font-sans text-sm font-medium hover:bg-white/10 transition-colors">Save as Preset</button>
              <button className="bg-primary text-on-primary px-6 py-2 rounded-lg font-sans text-sm font-semibold flex items-center gap-2 hover:bg-primary/90 transition-colors">
                <Play size={18} fill="currentColor" />
                Generate Report
              </button>
            </div>
          </section>
        </div>

        {/* Right Column: Recent Reports */}
        <div className="lg:col-span-4">
          <section className="glass rounded-xl h-full flex flex-col overflow-hidden">
            <div className="p-5 border-b border-white/10 flex justify-between items-center bg-surface-container-low/50">
              <h3 className="font-sans text-lg font-semibold text-on-surface">Recent Reports</h3>
              <button className="text-primary hover:text-primary-fixed transition-colors">
                <RefreshCw size={20} />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-2 custom-scrollbar">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr>
                    <th className="font-mono text-xs font-semibold text-on-surface-variant p-3 border-b border-white/5 uppercase tracking-wider">Name</th>
                    <th className="font-mono text-xs font-semibold text-on-surface-variant p-3 border-b border-white/5 uppercase tracking-wider">Status</th>
                    <th className="font-mono text-xs font-semibold text-on-surface-variant p-3 border-b border-white/5 text-right uppercase tracking-wider">Action</th>
                  </tr>
                </thead>
                <tbody>
                  <ReportRow name="Daily Briefing_0412" time="10 mins ago" status="Ready" />
                  <ReportRow name="Weekly Stats_W14" time="2 hrs ago" status="Ready" />
                  <ReportRow name="Dist_Audit_March" time="1 day ago" status="Ready" />
                  <ReportRow name="Incident_9921_Full" time="Processing..." status="Running" />
                </tbody>
              </table>
              <div className="mt-4 text-center pb-2">
                <button className="text-primary hover:text-primary-fixed font-sans text-[13px] font-medium transition-colors">View All Archive</button>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

const TemplateCard = ({ icon: Icon, title, desc, active }) => (
  <div className={`glass-card rounded-xl p-5 cursor-pointer transition-all relative overflow-hidden group ${active ? 'border border-primary/30' : 'hover:bg-white/5 border border-transparent'}`}>
    {active && <div className="absolute inset-0 bg-primary/5"></div>}
    <div className="flex items-start gap-4 relative z-10">
      <div className={`p-3 rounded-lg ${active ? 'bg-primary-container/50 text-primary' : 'bg-surface-container-high text-on-surface-variant group-hover:text-primary transition-colors'}`}>
        <Icon size={24} />
      </div>
      <div>
        <h4 className="font-sans text-base font-semibold text-on-surface">{title}</h4>
        <p className="font-sans text-sm text-on-surface-variant mt-1">{desc}</p>
      </div>
    </div>
  </div>
);

const Checkbox = ({ label, checked: initChecked = false }) => (
  <label className="flex items-center gap-2 cursor-pointer">
    <input defaultChecked={initChecked} className="rounded bg-surface-container border-outline-variant/50 text-primary focus:ring-primary focus:ring-offset-background cursor-pointer" type="checkbox" />
    <span className="font-sans text-sm text-on-surface">{label}</span>
  </label>
);

const ReportRow = ({ name, time, status }) => (
  <tr className="hover:bg-white/5 border-b border-white/5 group transition-colors">
    <td className="p-3">
      <p className="font-sans text-sm text-on-surface font-medium truncate w-32">{name}</p>
      <p className="font-mono text-xs text-on-surface-variant mt-1">{time}</p>
    </td>
    <td className="p-3">
      {status === 'Ready' ? (
        <span className="inline-flex items-center gap-1.5 px-2 py-1 rounded-full bg-emerald-500/10 text-emerald-400 font-mono text-[11px]">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span> Ready
        </span>
      ) : (
        <span className="inline-flex items-center gap-1.5 px-2 py-1 rounded-full bg-primary/10 text-primary font-mono text-[11px] animate-pulse">
          <span className="w-1.5 h-1.5 rounded-full bg-primary"></span> Running
        </span>
      )}
    </td>
    <td className="p-3 text-right">
      {status === 'Ready' ? (
        <button className="text-on-surface-variant hover:text-primary transition-colors p-1 opacity-0 group-hover:opacity-100 focus:opacity-100">
          <Download size={20} />
        </button>
      ) : (
        <button className="text-on-surface-variant opacity-50 cursor-not-allowed p-1">
          <Hourglass size={20} />
        </button>
      )}
    </td>
  </tr>
);

export default Reports;
