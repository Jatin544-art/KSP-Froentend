import { useState } from 'react';
import { ShieldAlert, FileText, MapPin, Clock, Users, Camera, UploadCloud, Plus } from 'lucide-react';

const NewInvestigation = () => {
  return (
    <div className="flex-1 max-w-[1000px] mx-auto w-full flex flex-col gap-6 pt-2">
      <div className="mb-2">
        <h2 className="font-sans text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary to-tertiary">Log New Investigation</h2>
        <p className="font-sans text-sm text-on-surface-variant mt-1">Initialize a new FIR or Intelligence Dossier.</p>
      </div>

      <div className="glass rounded-xl p-6 lg:p-8 shadow-lg shadow-black/20 flex flex-col gap-8">
        
        {/* Basic Information */}
        <div className="flex flex-col gap-4 border-b border-white/5 pb-8">
          <h3 className="font-sans text-lg font-semibold text-on-surface flex items-center gap-2">
            <FileText className="text-primary" size={20} />
            Basic Information
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="space-y-2">
              <label className="font-mono text-xs font-semibold text-on-surface-variant uppercase tracking-wider">Classification</label>
              <select className="w-full bg-surface-container/50 border border-white/10 rounded-lg py-2.5 px-3 text-sm text-on-surface focus:ring-1 focus:ring-primary appearance-none outline-none cursor-pointer">
                <option value="theft">Theft / Burglary</option>
                <option value="assault">Violent Assault</option>
                <option value="cyber">Cyber Crime</option>
                <option value="narcotics">Narcotics / Contraband</option>
                <option value="other">Other</option>
              </select>
            </div>
            
            <div className="space-y-2">
              <label className="font-mono text-xs font-semibold text-on-surface-variant uppercase tracking-wider">Priority Level</label>
              <select className="w-full bg-surface-container/50 border border-white/10 rounded-lg py-2.5 px-3 text-sm text-on-surface focus:ring-1 focus:ring-primary appearance-none outline-none cursor-pointer">
                <option value="standard">Standard</option>
                <option value="high">High</option>
                <option value="critical">Critical (Immediate Dispatch)</option>
              </select>
            </div>
            
            <div className="space-y-2 md:col-span-2">
              <label className="font-mono text-xs font-semibold text-on-surface-variant uppercase tracking-wider">Incident Title / Brief</label>
              <input 
                className="w-full bg-surface-container/50 border border-white/10 rounded-lg py-2.5 px-3 text-sm text-on-surface focus:ring-1 focus:ring-primary outline-none" 
                placeholder="e.g. Armed robbery at jewelry store..." 
                type="text"
              />
            </div>
          </div>
        </div>

        {/* Location & Time */}
        <div className="flex flex-col gap-4 border-b border-white/5 pb-8">
          <h3 className="font-sans text-lg font-semibold text-on-surface flex items-center gap-2">
            <MapPin className="text-tertiary" size={20} />
            Location & Time
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="space-y-2">
              <label className="font-mono text-xs font-semibold text-on-surface-variant uppercase tracking-wider">District / Zone</label>
              <select className="w-full bg-surface-container/50 border border-white/10 rounded-lg py-2.5 px-3 text-sm text-on-surface focus:ring-1 focus:ring-primary appearance-none outline-none cursor-pointer">
                <option>North District</option>
                <option>South District</option>
                <option>East Ward</option>
                <option>Central District</option>
              </select>
            </div>
            
            <div className="space-y-2">
              <label className="font-mono text-xs font-semibold text-on-surface-variant uppercase tracking-wider">Exact Location</label>
              <input 
                className="w-full bg-surface-container/50 border border-white/10 rounded-lg py-2.5 px-3 text-sm text-on-surface focus:ring-1 focus:ring-primary outline-none" 
                placeholder="Address or GPS Coordinates" 
                type="text"
              />
            </div>

            <div className="space-y-2">
              <label className="font-mono text-xs font-semibold text-on-surface-variant uppercase tracking-wider">Date of Incident</label>
              <input 
                className="w-full bg-surface-container/50 border border-white/10 rounded-lg py-2.5 px-3 text-sm text-on-surface focus:ring-1 focus:ring-primary outline-none cursor-text" 
                type="date"
              />
            </div>
            
            <div className="space-y-2">
              <label className="font-mono text-xs font-semibold text-on-surface-variant uppercase tracking-wider">Time of Incident</label>
              <input 
                className="w-full bg-surface-container/50 border border-white/10 rounded-lg py-2.5 px-3 text-sm text-on-surface focus:ring-1 focus:ring-primary outline-none cursor-text" 
                type="time"
              />
            </div>
          </div>
        </div>

        {/* Narrative & Evidence */}
        <div className="flex flex-col gap-4 border-b border-white/5 pb-8">
          <h3 className="font-sans text-lg font-semibold text-on-surface flex items-center gap-2">
            <ShieldAlert className="text-error" size={20} />
            Narrative & Evidence
          </h3>
          
          <div className="space-y-2">
            <label className="font-mono text-xs font-semibold text-on-surface-variant uppercase tracking-wider">Detailed Description</label>
            <textarea 
              className="w-full bg-surface-container/50 border border-white/10 rounded-lg py-3 px-3 text-sm text-on-surface focus:ring-1 focus:ring-primary outline-none resize-none min-h-[120px]" 
              placeholder="Provide full narrative of events..." 
            />
          </div>

          <div className="space-y-2 mt-2">
            <label className="font-mono text-xs font-semibold text-on-surface-variant uppercase tracking-wider">Attach Evidence Files</label>
            <div className="w-full border-2 border-dashed border-white/10 rounded-lg bg-surface-container/30 hover:bg-white/5 transition-colors p-8 flex flex-col items-center justify-center gap-3 cursor-pointer group">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary/20 transition-colors">
                <UploadCloud size={24} />
              </div>
              <div className="text-center">
                <p className="text-sm text-on-surface font-semibold mb-1">Click to upload or drag and drop</p>
                <p className="text-xs text-on-surface-variant">SVG, PNG, JPG, MP4 or PDF (max. 100MB)</p>
              </div>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex justify-end gap-3 pt-2">
          <button className="px-6 py-2.5 rounded-lg bg-surface-container border border-white/10 text-on-surface hover:bg-white/5 transition-colors text-sm font-semibold">
            Save as Draft
          </button>
          <button className="px-6 py-2.5 rounded-lg bg-primary text-on-primary hover:bg-primary/90 transition-colors text-sm font-semibold flex items-center gap-2 shadow-lg shadow-primary/20">
            <Plus size={18} />
            Initialize Investigation
          </button>
        </div>
        
      </div>
    </div>
  );
};

export default NewInvestigation;
