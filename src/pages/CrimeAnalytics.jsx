import { Filter, AlertTriangle, CheckCircle, TrendingUp, MoreHorizontal } from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell
} from 'recharts';

const trendData = [
  { name: 'Jan', projected: 400, historical: 350 },
  { name: 'Feb', projected: 450, historical: 380 },
  { name: 'Mar', projected: 300, historical: 420 },
  { name: 'Apr', projected: 550, historical: 480 },
  { name: 'May', projected: 480, historical: 500 },
  { name: 'Jun', projected: 600, historical: 520 },
];

const heatmapData = [
  { day: 'Mon', time: '00:00', value: 10 },
  { day: 'Mon', time: '04:00', value: 5 },
  // ... Simplified for placeholder visualization
];

const CrimeAnalytics = () => {
  return (
    <div className="flex-1 max-w-[1440px] mx-auto w-full flex flex-col gap-8">
      {/* Header & Filters */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 pt-2 md:pt-4">
        <div>
          <h2 className="font-sans text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary to-tertiary">Crime Analytics</h2>
          <p className="font-sans text-base text-on-surface-variant mt-2">Comprehensive data visualization and threat prediction.</p>
        </div>
        <div className="flex flex-wrap gap-2 items-center glass p-2 rounded-xl">
          <div className="flex items-center gap-2 pr-4 border-r border-white/10 pl-2">
            <Filter size={16} className="text-on-surface-variant" />
            <select className="bg-transparent text-on-surface border-none focus:ring-0 font-sans text-sm outline-none cursor-pointer">
              <option value="all">All Jurisdictions</option>
              <option value="north">North District</option>
              <option value="south">South District</option>
            </select>
          </div>
          <div className="flex items-center gap-2 pr-4 border-r border-white/10 pl-2">
            <select className="bg-transparent text-on-surface border-none focus:ring-0 font-sans text-sm outline-none cursor-pointer">
              <option value="all">All Crime Types</option>
              <option value="theft">Theft</option>
              <option value="cyber">Cyber</option>
              <option value="violent">Violent</option>
            </select>
          </div>
          <div className="flex items-center gap-2 pl-2 pr-2">
            <select className="bg-transparent text-on-surface border-none focus:ring-0 font-sans text-sm outline-none cursor-pointer">
              <option value="30d">Last 30 Days</option>
              <option value="90d">Last 90 Days</option>
              <option value="1y">YTD</option>
            </select>
          </div>
        </div>
      </div>

      {/* Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-6 lg:grid-cols-12 gap-5">
        {/* KPI 1 */}
        <div className="col-span-1 md:col-span-3 lg:col-span-3 glass rounded-xl p-6 flex flex-col justify-between shadow-lg shadow-black/20">
          <div className="flex justify-between items-start mb-4">
            <p className="font-mono text-xs font-semibold text-on-surface-variant uppercase tracking-wider">Active Threats</p>
            <AlertTriangle className="text-error" size={24} />
          </div>
          <div>
            <h3 className="font-sans text-4xl font-bold text-on-surface">142</h3>
            <p className="font-mono text-[13px] font-medium text-error mt-2 flex items-center gap-1">
              <TrendingUp size={16} /> +12% from last week
            </p>
          </div>
        </div>

        {/* KPI 2 */}
        <div className="col-span-1 md:col-span-3 lg:col-span-3 glass rounded-xl p-6 flex flex-col justify-between shadow-lg shadow-black/20">
          <div className="flex justify-between items-start mb-4">
            <p className="font-mono text-xs font-semibold text-on-surface-variant uppercase tracking-wider">Clearance Rate</p>
            <CheckCircle className="text-tertiary" size={24} />
          </div>
          <div>
            <h3 className="font-sans text-4xl font-bold text-on-surface">68.4%</h3>
            <p className="font-mono text-[13px] font-medium text-tertiary mt-2 flex items-center gap-1">
              <TrendingUp size={16} /> +2.1% improvement
            </p>
          </div>
        </div>

        {/* Predictive Model (Span 6) */}
        <div className="col-span-1 md:col-span-6 lg:col-span-6 glass rounded-xl p-6 relative overflow-hidden shadow-lg shadow-black/20">
          <div className="flex justify-between items-start mb-6">
            <div>
              <h3 className="font-sans text-xl font-semibold text-on-surface">Predictive Analysis</h3>
              <p className="font-sans text-sm text-on-surface-variant">Projected vs Historical Incident Volume</p>
            </div>
            <button className="text-primary hover:text-primary-fixed transition-colors">
              <MoreHorizontal size={24} />
            </button>
          </div>
          <div className="h-48 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trendData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorProjected" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#b6c4ff" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#b6c4ff" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorHistorical" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#7bd0ff" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#7bd0ff" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                <XAxis dataKey="name" stroke="rgba(255,255,255,0.3)" tick={{fill: '#8f909d', fontSize: 12, fontFamily: 'Geist'}} axisLine={false} tickLine={false} />
                <YAxis stroke="rgba(255,255,255,0.3)" tick={{fill: '#8f909d', fontSize: 12, fontFamily: 'Geist'}} axisLine={false} tickLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#102034', borderColor: 'rgba(255,255,255,0.1)', color: '#d3e4fe' }}
                />
                <Area type="monotone" dataKey="historical" stroke="#7bd0ff" fillOpacity={1} fill="url(#colorHistorical)" />
                <Area type="monotone" dataKey="projected" stroke="#b6c4ff" strokeDasharray="5 5" fillOpacity={1} fill="url(#colorProjected)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Temporal Heatmap */}
        <div className="col-span-1 md:col-span-6 lg:col-span-8 glass rounded-xl p-6 shadow-lg shadow-black/20">
          <h3 className="font-sans text-xl font-semibold text-on-surface mb-1">Temporal Heatmap</h3>
          <p className="font-sans text-sm text-on-surface-variant mb-6">Incident density by Day and Time</p>
          <div className="w-full h-[250px] bg-surface-container rounded-lg border border-white/5 overflow-hidden flex flex-col p-2 gap-1">
            {/* Simple Grid Representation for Heatmap */}
            {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, i) => (
              <div key={day} className="flex gap-1 flex-1 items-center">
                <span className="w-8 font-mono text-[10px] text-on-surface-variant">{day}</span>
                <div className="flex-1 flex gap-1 h-full">
                  {Array.from({ length: 24 }).map((_, j) => (
                    <div 
                      key={j} 
                      className="flex-1 h-full rounded-[2px]" 
                      style={{ 
                        backgroundColor: `rgba(182, 196, 255, ${Math.max(0.1, Math.random() * (i > 4 ? 0.9 : 0.6))})` 
                      }}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* District Performance */}
        <div className="col-span-1 md:col-span-6 lg:col-span-4 glass rounded-xl p-6 shadow-lg shadow-black/20">
          <h3 className="font-sans text-xl font-semibold text-on-surface mb-6">District Performance</h3>
          <div className="space-y-6">
            {/* District Item */}
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="font-sans text-sm text-on-surface font-medium">Central District</span>
                <span className="font-mono text-[13px] font-medium text-primary">85%</span>
              </div>
              <div className="w-full bg-surface-container-highest rounded-full h-2 overflow-hidden">
                <div className="bg-primary h-full rounded-full transition-all duration-1000" style={{ width: '85%' }}></div>
              </div>
            </div>
            {/* District Item */}
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="font-sans text-sm text-on-surface font-medium">North Sector</span>
                <span className="font-mono text-[13px] font-medium text-tertiary">72%</span>
              </div>
              <div className="w-full bg-surface-container-highest rounded-full h-2 overflow-hidden">
                <div className="bg-tertiary h-full rounded-full transition-all duration-1000" style={{ width: '72%' }}></div>
              </div>
            </div>
            {/* District Item */}
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="font-sans text-sm text-on-surface font-medium">East Ward</span>
                <span className="font-mono text-[13px] font-medium text-outline">58%</span>
              </div>
              <div className="w-full bg-surface-container-highest rounded-full h-2 overflow-hidden">
                <div className="bg-outline h-full rounded-full transition-all duration-1000" style={{ width: '58%' }}></div>
              </div>
            </div>
             {/* District Item */}
             <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="font-sans text-sm text-on-surface font-medium">South District</span>
                <span className="font-mono text-[13px] font-medium text-error">32%</span>
              </div>
              <div className="w-full bg-surface-container-highest rounded-full h-2 overflow-hidden">
                <div className="bg-error h-full rounded-full transition-all duration-1000" style={{ width: '32%' }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CrimeAnalytics;
