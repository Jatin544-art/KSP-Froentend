import { Filter, Search as SearchIcon, Grid, List as ListIcon, Badge, ChevronDown } from 'lucide-react';
import { useState } from 'react';

const mockResults = [
  {
    id: 'FIR-2023-8842',
    status: 'Active',
    title: 'Aggravated Assault / Robbery',
    desc: 'Suspect approached victim near Sector 4 transit hub. Weapon brandished. Cctv footage under review by tactical analysis unit.',
    officer: 'Det. R. Sharma',
    date: 'Oct 24, 2023'
  },
  {
    id: 'FIR-2023-8839',
    status: 'Pending',
    title: 'Cyber Extortion (Ransomware)',
    desc: 'Local logistics company network compromised. Demand for 2 BTC. Initial IP traces point to off-shore proxies. Cyber cell engaged.',
    officer: 'Insp. A. Patel',
    date: 'Oct 22, 2023'
  },
  {
    id: 'FIR-2023-8791',
    status: 'Closed',
    title: 'Grand Theft Auto',
    desc: 'Vehicle recovered at abandoned industrial lot in North District. Fingerprints matched to known syndicate member. Suspect detained.',
    officer: 'Off. M. Singh',
    date: 'Oct 15, 2023'
  },
  {
    id: 'FIR-2023-8755',
    status: 'Active',
    title: 'Narcotics Distribution',
    desc: 'Undercover operation revealed local distribution network operating out of nightclub. Wiretaps ongoing. Awaiting warrant approval.',
    officer: 'Det. R. Sharma',
    date: 'Oct 10, 2023'
  }
];

const Search = () => {
  return (
    <div className="flex-1 max-w-[1440px] mx-auto w-full flex flex-col lg:flex-row gap-5 -mt-2">
      {/* Advanced Filter Sidebar (Left) */}
      <aside className="w-full lg:w-80 shrink-0 glass rounded-xl p-5 flex flex-col gap-6 self-start sticky top-24 shadow-lg shadow-black/20">
        <div>
          <h2 className="font-sans text-xl font-semibold text-on-surface flex items-center gap-2 mb-4">
            <Filter className="text-primary" size={20} />
            Search Parameters
          </h2>
        </div>

        {/* Filters */}
        <div className="space-y-5">
          {/* Search Input */}
          <div className="space-y-2">
            <label className="font-mono text-xs font-semibold text-on-surface-variant uppercase tracking-wider">Query / Keywords</label>
            <div className="relative">
              <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant" size={18} />
              <input 
                className="w-full bg-surface-container/50 border border-white/5 rounded-lg py-2 pl-9 pr-3 text-sm text-on-surface focus:ring-1 focus:ring-primary focus:border-primary transition-all outline-none" 
                placeholder="Enter FIR #, Suspect Name..." 
                type="text"
              />
            </div>
          </div>

          {/* Crime Type (Select) */}
          <div className="space-y-2">
            <label className="font-mono text-xs font-semibold text-on-surface-variant uppercase tracking-wider">Crime Classification</label>
            <select className="w-full bg-surface-container/50 border border-white/5 rounded-lg py-2 px-3 text-sm text-on-surface focus:ring-1 focus:ring-primary appearance-none outline-none cursor-pointer">
              <option value="">All Classifications</option>
              <option value="violent">Violent Crime</option>
              <option value="property">Property Crime</option>
              <option value="cyber">Cyber Crime</option>
              <option value="narcotics">Narcotics</option>
            </select>
          </div>

          {/* District (Multi-select visual mock) */}
          <div className="space-y-2">
            <label className="font-mono text-xs font-semibold text-on-surface-variant uppercase tracking-wider">District / Zone</label>
            <div className="flex flex-wrap gap-2">
              <button className="px-3 py-1 rounded-full bg-primary-container/30 text-primary border border-primary/30 text-xs hover:bg-primary-container/50 transition-colors">North</button>
              <button className="px-3 py-1 rounded-full bg-surface-container text-on-surface-variant border border-white/5 text-xs hover:bg-white/10 transition-colors">South</button>
              <button className="px-3 py-1 rounded-full bg-surface-container text-on-surface-variant border border-white/5 text-xs hover:bg-white/10 transition-colors">East</button>
              <button className="px-3 py-1 rounded-full bg-primary-container/30 text-primary border border-primary/30 text-xs hover:bg-primary-container/50 transition-colors">Central</button>
              <button className="px-3 py-1 rounded-full bg-surface-container text-on-surface-variant border border-white/5 text-xs hover:bg-white/10 transition-colors">West</button>
            </div>
          </div>

          {/* Date Range */}
          <div className="space-y-2">
            <label className="font-mono text-xs font-semibold text-on-surface-variant uppercase tracking-wider">Date Range</label>
            <div className="flex gap-2">
              <input className="w-1/2 bg-surface-container/50 border border-white/5 rounded-lg py-1.5 px-2 text-xs text-on-surface focus:ring-1 focus:ring-primary text-center outline-none" type="date" defaultValue="2023-01-01" />
              <span className="text-on-surface-variant self-center">-</span>
              <input className="w-1/2 bg-surface-container/50 border border-white/5 rounded-lg py-1.5 px-2 text-xs text-on-surface focus:ring-1 focus:ring-primary text-center outline-none" type="date" defaultValue="2023-10-31" />
            </div>
          </div>

          {/* Status */}
          <div className="space-y-2 pt-2 border-t border-white/5">
            <label className="font-mono text-xs font-semibold text-on-surface-variant uppercase tracking-wider mb-2 block">Status</label>
            <label className="flex items-center gap-2 cursor-pointer group">
              <input type="checkbox" defaultChecked className="rounded border-white/20 bg-surface-container text-primary focus:ring-primary/50 focus:ring-offset-0 cursor-pointer" />
              <span className="text-sm text-on-surface-variant group-hover:text-on-surface transition-colors">Open / Active</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer group mt-2">
              <input type="checkbox" className="rounded border-white/20 bg-surface-container text-primary focus:ring-primary/50 focus:ring-offset-0 cursor-pointer" />
              <span className="text-sm text-on-surface-variant group-hover:text-on-surface transition-colors">Closed / Solved</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer group mt-2">
              <input type="checkbox" defaultChecked className="rounded border-white/20 bg-surface-container text-primary focus:ring-primary/50 focus:ring-offset-0 cursor-pointer" />
              <span className="text-sm text-on-surface-variant group-hover:text-on-surface transition-colors">Pending Review</span>
            </label>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-4 pt-4 border-t border-white/5 flex gap-3">
          <button className="flex-1 bg-surface-container/50 hover:bg-white/10 text-on-surface font-sans text-sm font-semibold py-2 rounded-lg transition-colors border border-white/5">Reset</button>
          <button className="flex-1 bg-primary hover:bg-primary/90 text-on-primary font-sans text-sm font-semibold py-2 rounded-lg transition-colors shadow-[0_0_10px_rgba(182,196,255,0.2)]">Apply</button>
        </div>
      </aside>

      {/* Results Canvas (Right) */}
      <div className="flex-1 flex flex-col gap-6">
        {/* Results Header */}
        <div className="flex justify-between items-end glass rounded-xl p-4 shadow-lg shadow-black/20">
          <div>
            <h2 className="font-sans text-2xl font-semibold text-on-surface mb-1">Search Results</h2>
            <p className="font-sans text-sm text-on-surface-variant">Found <span className="text-primary font-mono font-bold">142</span> matching records in North, Central districts.</p>
          </div>
          <div className="flex gap-2">
            <button className="p-1.5 rounded-md bg-white/10 text-primary border border-white/10 hover:bg-white/20 transition-colors" title="Grid View">
              <Grid size={20} />
            </button>
            <button className="p-1.5 rounded-md bg-transparent text-on-surface-variant border border-transparent hover:bg-white/5 transition-colors" title="List View">
              <ListIcon size={20} />
            </button>
          </div>
        </div>

        {/* Bento Grid for Results */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 auto-rows-max">
          {mockResults.map((result) => (
            <ResultCard key={result.id} data={result} />
          ))}
        </div>

        {/* Load More / Pagination */}
        <div className="flex justify-center mt-4 mb-8">
          <button className="bg-surface-container/50 hover:bg-white/10 text-primary font-sans text-sm font-semibold py-2 px-6 rounded-full border border-primary/30 transition-colors flex items-center gap-2">
            Load More Results <ChevronDown size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};

const ResultCard = ({ data }) => {
  const isError = data.status === 'Active';
  const isPending = data.status === 'Pending';
  
  let statusColor = 'bg-outline-variant/30 border-outline-variant/50 text-on-surface-variant';
  let pulse = null;
  if (isError) {
    statusColor = 'bg-error/10 border-error/20 text-error';
    pulse = <span className="w-1.5 h-1.5 rounded-full bg-error animate-pulse mr-1.5"></span>;
  } else if (isPending) {
    statusColor = 'bg-tertiary/10 border-tertiary/20 text-tertiary';
  }

  return (
    <div className="glass rounded-xl p-5 hover:bg-white/[0.05] transition-colors cursor-pointer group relative overflow-hidden shadow-lg shadow-black/20">
      {/* Top Row: ID & Status */}
      <div className="flex justify-between items-start mb-3">
        <div className="font-mono text-[14px] text-primary tracking-wider font-semibold">{data.id}</div>
        <span className={`inline-flex items-center px-2 py-0.5 rounded-full border text-[10px] font-bold uppercase tracking-wider ${statusColor}`}>
          {pulse}
          {data.status}
        </span>
      </div>
      
      {/* Main Info */}
      <h3 className="font-sans text-base font-semibold text-on-surface mb-2 group-hover:text-primary transition-colors">{data.title}</h3>
      <p className="font-sans text-[13px] text-on-surface-variant line-clamp-2 mb-4 leading-relaxed">
        {data.desc}
      </p>
      
      {/* Metadata Bottom */}
      <div className="flex justify-between items-center pt-3 border-t border-white/5 mt-auto">
        <div className="flex flex-col">
          <span className="font-mono text-[10px] text-outline uppercase tracking-wider">Assigned Officer</span>
          <span className="font-sans text-[13px] font-medium text-on-surface flex items-center gap-1.5 mt-0.5">
            <Badge size={14} className="text-on-surface-variant" /> {data.officer}
          </span>
        </div>
        <div className="text-right">
          <span className="font-mono text-[10px] text-outline uppercase tracking-wider">Date</span>
          <span className="font-sans text-[13px] font-medium text-on-surface block mt-0.5">{data.date}</span>
        </div>
      </div>
    </div>
  );
};

export default Search;
