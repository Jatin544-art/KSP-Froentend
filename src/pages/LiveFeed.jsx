import { Radio, AlertCircle, Search, Clock, Zap } from 'lucide-react';
import { useState, useEffect } from 'react';

const LiveFeed = () => {
  const [items, setItems] = useState([
    { id: 'EVT-9092', type: 'critical', msg: 'Multiple gunshot signatures detected in Sector 4.', time: 'Just now' },
    { id: 'EVT-9091', type: 'info', msg: 'Unit Charlie-7 arriving at scene.', time: '2 mins ago' },
    { id: 'EVT-9090', type: 'warning', msg: 'Suspicious vehicle (Silver Sedan) spotted on CCTV 42.', time: '14 mins ago' },
    { id: 'EVT-9089', type: 'info', msg: 'Shift change protocol initiated.', time: '30 mins ago' },
    { id: 'EVT-9088', type: 'critical', msg: 'Unauthorized access attempt on central server.', time: '45 mins ago' },
    { id: 'EVT-9087', type: 'info', msg: 'Traffic collision reported at MG Road intersection.', time: '1 hr ago' },
  ]);

  return (
    <div className="flex-1 max-w-[1440px] mx-auto w-full flex flex-col gap-6 pt-2 h-[calc(100vh-100px)]">
      <div className="flex justify-between items-end mb-2">
        <div>
          <h2 className="font-sans text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary to-tertiary">Real-Time Intelligence Feed</h2>
          <p className="font-sans text-sm text-on-surface-variant mt-1">Live updates from dispatch, sensors, and patrol units.</p>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-error/10 border border-error/20">
          <div className="w-2 h-2 rounded-full bg-error animate-pulse"></div>
          <span className="font-mono text-xs font-semibold text-error uppercase tracking-wider">Live</span>
        </div>
      </div>

      <div className="flex-1 glass rounded-xl p-6 shadow-lg shadow-black/20 flex flex-col overflow-hidden relative">
        <div className="absolute top-0 right-0 w-64 h-64 bg-error/5 rounded-full blur-[80px] pointer-events-none"></div>

        {/* Controls */}
        <div className="flex justify-between items-center mb-6 pb-4 border-b border-white/5 relative z-10">
          <div className="flex gap-2">
            <button className="px-3 py-1.5 rounded-md bg-surface-container border border-white/5 text-sm font-semibold flex items-center gap-2 hover:bg-white/5 transition-colors text-on-surface">
              <Zap size={16} className="text-primary"/> Auto-scroll
            </button>
          </div>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant" size={16} />
            <input 
              className="bg-surface-container-highest border border-white/5 rounded-full py-1.5 pl-9 pr-4 text-sm text-on-surface focus:outline-none focus:border-primary/50 transition-colors w-64" 
              placeholder="Filter events..." 
            />
          </div>
        </div>

        {/* Feed List */}
        <div className="flex-1 overflow-y-auto custom-scrollbar pr-4 relative z-10 space-y-4">
          {items.map((item, index) => (
            <div key={item.id} className="group flex gap-4 p-4 rounded-lg hover:bg-surface-container/40 transition-colors border border-transparent hover:border-white/5">
              <div className="flex flex-col items-center mt-1">
                <div className={`w-3 h-3 rounded-full ${
                  item.type === 'critical' ? 'bg-error shadow-[0_0_8px_#ffb4ab] animate-pulse-slow' : 
                  item.type === 'warning' ? 'bg-tertiary' : 'bg-primary'
                }`}></div>
                {index !== items.length - 1 && (
                  <div className="w-px h-full bg-white/10 mt-4 group-hover:bg-white/20 transition-colors"></div>
                )}
              </div>
              
              <div className="flex-1 pb-4">
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-sm font-semibold text-primary tracking-wide">{item.id}</span>
                    <span className={`text-[10px] px-2 py-0.5 rounded font-bold uppercase tracking-wider border ${
                      item.type === 'critical' ? 'text-error border-error/30 bg-error/10' : 
                      item.type === 'warning' ? 'text-tertiary border-tertiary/30 bg-tertiary/10' : 'text-on-surface-variant border-white/10 bg-surface-container'
                    }`}>
                      {item.type}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 text-on-surface-variant font-mono text-xs">
                    <Clock size={12} />
                    {item.time}
                  </div>
                </div>
                <p className={`font-sans text-sm mt-2 leading-relaxed ${item.type === 'critical' ? 'text-on-surface font-medium' : 'text-on-surface-variant'}`}>
                  {item.msg}
                </p>
                {item.type === 'critical' && (
                  <div className="mt-3 flex gap-2">
                    <button className="px-3 py-1.5 rounded bg-error/10 text-error border border-error/20 text-xs font-semibold hover:bg-error/20 transition-colors">Dispatch Units</button>
                    <button className="px-3 py-1.5 rounded bg-surface-container text-on-surface-variant border border-white/5 text-xs font-semibold hover:bg-white/5 transition-colors">View Map</button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LiveFeed;
