import { AlertTriangle, Flag, Info, ChevronRight, Filter } from 'lucide-react';
import { useState } from 'react';

const Directives = () => {
  return (
    <div className="flex-1 max-w-[1440px] mx-auto w-full flex flex-col gap-6 pt-2">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-2">
        <div>
          <h2 className="font-sans text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary to-tertiary">Active Directives</h2>
          <p className="font-sans text-sm text-on-surface-variant mt-1">High-priority intelligence briefs and operational orders.</p>
        </div>
        <div className="flex gap-2">
          <button className="px-4 py-2 bg-surface-container rounded-lg border border-white/5 text-sm font-semibold flex items-center gap-2 hover:bg-white/5 transition-colors">
            <Filter size={16} /> Filter
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        <DirectiveCard 
          level="Critical" 
          title="Operation Night Hawk" 
          desc="Immediate surveillance required on known syndicate drop locations in Sector 7G. Target is armed. Approach with caution." 
          date="Today, 0800 HRS"
          color="error"
        />
        <DirectiveCard 
          level="High" 
          title="Cyber Threat Intel Brief" 
          desc="New ransomware variant detected targeting municipal infrastructure. Increase network monitoring parameters." 
          date="Yesterday, 1400 HRS"
          color="tertiary"
        />
        <DirectiveCard 
          level="Standard" 
          title="Traffic Control Restructure" 
          desc="Rerouting protocol for downtown main artery due to ongoing construction. Shift assignments updated." 
          date="Oct 20, 0900 HRS"
          color="primary"
        />
        <DirectiveCard 
          level="High" 
          title="BOLO: Silver Sedan" 
          desc="Be on the lookout for a silver sedan, license plate KA-01-ME-1234, involved in an armed robbery." 
          date="Oct 19, 2300 HRS"
          color="tertiary"
        />
      </div>
    </div>
  );
};

const DirectiveCard = ({ level, title, desc, date, color }) => {
  let Icon = Info;
  let colorClass = "text-primary bg-primary/10 border-primary/30";
  let pulse = null;
  
  if (color === 'error') {
    Icon = AlertTriangle;
    colorClass = "text-error bg-error/10 border-error/30";
    pulse = <span className="w-1.5 h-1.5 rounded-full bg-error animate-pulse mr-1"></span>;
  } else if (color === 'tertiary') {
    Icon = Flag;
    colorClass = "text-tertiary bg-tertiary/10 border-tertiary/30";
  }

  return (
    <div className="glass rounded-xl p-6 shadow-lg shadow-black/20 hover:bg-surface-container/60 transition-colors flex flex-col group cursor-pointer border border-white/5 hover:border-white/10">
      <div className="flex justify-between items-start mb-4">
        <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border ${colorClass}`}>
          {pulse}
          {level}
        </span>
        <span className="font-mono text-xs text-on-surface-variant uppercase tracking-wider">{date}</span>
      </div>
      <h3 className="font-sans text-xl font-bold text-on-surface mb-2 flex items-center gap-2">
        <Icon size={20} className={color === 'error' ? 'text-error' : (color === 'tertiary' ? 'text-tertiary' : 'text-primary')} />
        {title}
      </h3>
      <p className="font-sans text-sm text-on-surface-variant mb-6 flex-1 leading-relaxed">
        {desc}
      </p>
      <div className="flex items-center justify-between border-t border-white/5 pt-4 mt-auto">
        <span className="font-sans text-sm text-on-surface-variant group-hover:text-primary transition-colors">Acknowledge Directive</span>
        <ChevronRight size={18} className="text-outline group-hover:text-primary transition-colors transform group-hover:translate-x-1" />
      </div>
    </div>
  );
};

export default Directives;
