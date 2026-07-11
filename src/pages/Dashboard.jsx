import { 
  FileText, 
  ShieldAlert, 
  Clock, 
  CheckCircle, 
  Calendar, 
  AlertTriangle,
  PlusSquare,
  FileSpreadsheet,
  UserSearch,
  Filter,
  Download
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { useNavigate } from 'react-router-dom';

const trendData = [
  { name: 'Jan', value: 400 },
  { name: 'Feb', value: 300 },
  { name: 'Mar', value: 550 },
  { name: 'Apr', value: 450 },
  { name: 'May', value: 700 },
  { name: 'Jun', value: 650 },
  { name: 'Jul', value: 850 },
  { name: 'Aug', value: 900 },
];

const pieData = [
  { name: 'Cyber', value: 400 },
  { name: 'Theft', value: 300 },
  { name: 'Assault', value: 300 },
];
const COLORS = ['#b6c4ff', '#7bd0ff', '#3c4962'];

const Dashboard = () => {
  const navigate = useNavigate();

  return (
    <>
      {/* Global Ambient Glow */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-[100px] pointer-events-none"></div>

      {/* Stats Row */}
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-5 relative z-10">
        <StatCard title="Total FIRs" icon={FileText} value="14,208" iconColor="text-primary" />
        <StatCard title="Active Cases" icon={ShieldAlert} value="3,492" iconColor="text-tertiary" />
        <StatCard title="Pending Invest." icon={Clock} value="1,105" iconColor="text-error" />
        <StatCard title="Solved Cases" icon={CheckCircle} value="9,611" iconColor="text-primary-fixed" />
        <StatCard title="Today's Reports" icon={Calendar} value="84" iconColor="text-tertiary-fixed" />
        <StatCard title="Crime Alerts" icon={AlertTriangle} value="12" iconColor="text-error animate-pulse" borderClass="border-l-2 border-l-error text-error" />
      </div>

      {/* Complex Grid Layout */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 z-10">
        
        {/* Main Canvas (Left 8 Cols) */}
        <div className="xl:col-span-8 flex flex-col gap-5">
          {/* Large Trend Chart */}
          <div className="glass rounded-xl p-4 flex flex-col h-[400px]">
            <div className="flex justify-between items-center mb-4">
              <h2 className="font-sans text-lg font-semibold text-on-surface">Regional Crime Trend Analysis</h2>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-tertiary"></span>
                <span className="font-mono text-xs font-semibold text-on-surface-variant uppercase">YTD 2024</span>
              </div>
            </div>
            <div className="flex-1 w-full h-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={trendData} margin={{ top: 10, right: 0, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#b6c4ff" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#b6c4ff" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" vertical={false} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#102034', borderColor: 'rgba(255,255,255,0.1)', color: '#d3e4fe' }}
                    itemStyle={{ color: '#b6c4ff' }}
                  />
                  <Area type="monotone" dataKey="value" stroke="#b6c4ff" fillOpacity={1} fill="url(#colorValue)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Lower Split Charts */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Pie Chart Container */}
            <div className="glass rounded-xl p-4 flex flex-col h-[300px]">
              <h2 className="font-sans text-lg font-semibold text-on-surface mb-4">Incident by Category</h2>
              <div className="flex-1 relative w-full h-full">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={pieData}
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                      stroke="none"
                    >
                      {pieData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip contentStyle={{ backgroundColor: '#102034', borderColor: 'rgba(255,255,255,0.1)', color: '#d3e4fe' }} />
                  </PieChart>
                </ResponsiveContainer>
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="w-16 h-16 rounded-full bg-surface-container flex items-center justify-center">
                    <span className="font-sans text-lg font-semibold text-on-surface">Q3</span>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Heatmap Container */}
            <div className="glass rounded-xl p-4 flex flex-col h-[300px]">
              <div className="flex justify-between items-center mb-4">
                <h2 className="font-sans text-lg font-semibold text-on-surface">Monthly Activity Heatmap</h2>
                <Calendar className="text-on-surface-variant" size={20} />
              </div>
              <div className="flex-1 grid grid-cols-7 grid-rows-5 gap-1">
                {Array.from({ length: 35 }).map((_, i) => (
                  <div 
                    key={i} 
                    className="rounded-sm" 
                    style={{ backgroundColor: `rgba(182, 196, 255, ${Math.random() * 0.8 + 0.1})` }}
                  ></div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Side Panels (Right 4 Cols) */}
        <div className="xl:col-span-4 flex flex-col gap-5">
          {/* Quick Actions */}
          <div className="glass rounded-xl p-4">
            <h2 className="font-sans text-lg font-semibold text-on-surface mb-4">Quick Actions</h2>
            <div className="flex flex-col gap-1">
              <button 
                onClick={() => navigate('/new-investigation')}
                className="w-full bg-primary/10 hover:bg-primary/20 border border-primary/30 text-primary font-sans font-semibold text-sm rounded-lg py-3 transition-colors active:scale-95 flex items-center justify-center gap-2"
              >
                <PlusSquare size={18} />
                Log New Case
              </button>
              <button 
                onClick={() => navigate('/reports')}
                className="w-full bg-surface-container-highest hover:bg-surface-bright border border-white/5 text-on-surface font-sans font-semibold text-sm rounded-lg py-3 transition-colors active:scale-95 flex items-center justify-center gap-2"
              >
                <FileSpreadsheet size={18} />
                Generate Report
              </button>
              <button 
                onClick={() => navigate('/suspect-query')}
                className="w-full bg-surface-container-highest hover:bg-surface-bright border border-white/5 text-on-surface font-sans font-semibold text-sm rounded-lg py-3 transition-colors active:scale-95 flex items-center justify-center gap-2"
              >
                <UserSearch size={18} />
                Suspect Query
              </button>
            </div>
          </div>

          {/* Latest FIRs Feed */}
          <div className="glass rounded-xl p-4 flex-1 overflow-hidden flex flex-col">
            <div className="flex justify-between items-center mb-4">
              <h2 className="font-sans text-lg font-semibold text-on-surface">Latest FIRs</h2>
              <button className="font-mono text-xs font-semibold text-primary uppercase hover:underline">View All</button>
            </div>
            <div className="flex flex-col gap-4 overflow-y-auto pr-2 custom-scrollbar">
              <FeedItem id="FIR-24-0891" time="10m ago" desc="Armed robbery reported at Sector 4 jewelry store. Suspects fled in grey sedan." indicatorColor="bg-error animate-pulse shadow-[0_0_8px_#ffb4ab]" />
              <div className="w-full h-px bg-white/5"></div>
              <FeedItem id="FIR-24-0890" time="45m ago" desc="Vehicle theft. Silver Honda Civic, License KA-01-ME-1234. Last seen on Ring Road." indicatorColor="bg-tertiary" />
              <div className="w-full h-px bg-white/5"></div>
              <FeedItem id="FIR-24-0889" time="2h ago" desc="Cyber fraud complaint filed. Phishing attempt involving banking credentials." indicatorColor="bg-surface-variant border border-outline" />
              <div className="w-full h-px bg-white/5"></div>
              <FeedItem id="FIR-24-0888" time="3h ago" desc="Assault incident at Downtown pub. Witnesses currently being interviewed." indicatorColor="bg-tertiary" />
            </div>
          </div>
        </div>
      </div>

      {/* Data Table Section */}
      <div className="glass rounded-xl p-4 z-10 w-full overflow-hidden">
        <div className="flex justify-between items-center mb-4">
          <h2 className="font-sans text-lg font-semibold text-on-surface">Recent Activities Matrix</h2>
          <div className="flex gap-2">
            <button className="p-1 rounded bg-surface-container hover:bg-surface-bright text-on-surface-variant transition-colors"><Filter size={20} /></button>
            <button className="p-1 rounded bg-surface-container hover:bg-surface-bright text-on-surface-variant transition-colors"><Download size={20} /></button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/10">
                <th className="py-3 px-4 font-mono text-xs font-semibold text-on-surface-variant uppercase tracking-wider">ID</th>
                <th className="py-3 px-4 font-mono text-xs font-semibold text-on-surface-variant uppercase tracking-wider">Type</th>
                <th className="py-3 px-4 font-mono text-xs font-semibold text-on-surface-variant uppercase tracking-wider">Location</th>
                <th className="py-3 px-4 font-mono text-xs font-semibold text-on-surface-variant uppercase tracking-wider">Status</th>
                <th className="py-3 px-4 font-mono text-xs font-semibold text-on-surface-variant uppercase tracking-wider">Timestamp</th>
              </tr>
            </thead>
            <tbody className="font-sans text-sm">
              <TableRow id="ACT-9021" type="Patrol Dispatch" loc="North District, Sec 4" status="In Progress" statusColor="text-tertiary bg-tertiary/10 border-tertiary/20" time="14:32:01" />
              <TableRow id="ACT-9020" type="Evidence Logged" loc="Central Forensics" status="Completed" statusColor="text-primary bg-primary/10 border-primary/20" time="13:15:44" />
              <TableRow id="ACT-9019" type="Warrant Issued" loc="City Court HQ" status="Critical" statusColor="text-error bg-error/10 border-error/20" time="11:05:20" />
              <TableRow id="ACT-9018" type="Suspect Interrogation" loc="Precinct 09, Room B" status="In Progress" statusColor="text-tertiary bg-tertiary/10 border-tertiary/20" time="09:45:00" />
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
};

const StatCard = ({ title, icon: Icon, value, iconColor, borderClass = '' }) => (
  <div className={`glass rounded-xl p-4 flex flex-col justify-between h-28 hover:bg-surface-container/60 transition-colors ${borderClass}`}>
    <div className="flex justify-between items-start">
      <span className={`font-mono text-xs font-semibold uppercase ${borderClass ? 'text-error' : 'text-on-surface-variant'}`}>{title}</span>
      <Icon className={iconColor} size={20} />
    </div>
    <div className={`font-sans text-4xl font-bold mt-2 tracking-tighter ${borderClass ? 'text-error' : 'text-on-surface'}`}>{value}</div>
  </div>
);

const FeedItem = ({ id, time, desc, indicatorColor }) => (
  <div className="flex gap-3">
    <div className="mt-1">
      <div className={`w-2 h-2 rounded-full ${indicatorColor}`}></div>
    </div>
    <div>
      <div className="flex items-baseline gap-2">
        <span className="font-mono text-sm font-medium text-primary">{id}</span>
        <span className="font-mono text-[10px] font-semibold text-on-surface-variant uppercase">{time}</span>
      </div>
      <p className="font-sans text-sm text-on-surface mt-1 line-clamp-2">{desc}</p>
    </div>
  </div>
);

const TableRow = ({ id, type, loc, status, statusColor, time }) => (
  <tr className="border-b border-white/5 hover:bg-white/5 transition-colors">
    <td className="py-3 px-4 font-mono text-[13px] font-medium text-primary">{id}</td>
    <td className="py-3 px-4 text-on-surface">{type}</td>
    <td className="py-3 px-4 text-on-surface-variant">{loc}</td>
    <td className="py-3 px-4">
      <span className={`px-2 py-1 rounded text-xs border ${statusColor}`}>{status}</span>
    </td>
    <td className="py-3 px-4 text-on-surface-variant font-mono text-[13px] font-medium">{time}</td>
  </tr>
);

export default Dashboard;
