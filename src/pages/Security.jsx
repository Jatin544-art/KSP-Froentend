import { Shield, Key, Activity, Lock, Users, Monitor, Server, AlertTriangle } from 'lucide-react';
import { useState } from 'react';

const Security = () => {
  return (
    <div className="flex-1 max-w-[1440px] mx-auto w-full flex flex-col gap-6 pt-2">
      <div className="flex justify-between items-end mb-2">
        <div>
          <h2 className="font-sans text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary to-tertiary">Security Protocol</h2>
          <p className="font-sans text-sm text-on-surface-variant mt-1">Manage access controls, API keys, and monitor audit logs.</p>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-tertiary/10 border border-tertiary/20">
          <div className="w-2 h-2 rounded-full bg-tertiary animate-pulse-slow"></div>
          <span className="font-mono text-xs font-semibold text-tertiary uppercase tracking-wider">System Secure</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        
        {/* Left Column: Quick Actions & Status */}
        <div className="lg:col-span-1 flex flex-col gap-5">
          {/* Security Score */}
          <div className="glass rounded-xl p-6 shadow-lg shadow-black/20 text-center flex flex-col items-center">
            <div className="relative w-32 h-32 mb-4">
              <svg className="w-full h-full transform -rotate-90">
                <circle cx="64" cy="64" r="56" className="stroke-white/10" strokeWidth="12" fill="none" />
                <circle cx="64" cy="64" r="56" className="stroke-primary" strokeWidth="12" fill="none" strokeDasharray="351.85" strokeDashoffset="35.18" strokeLinecap="round" />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center flex-col">
                <span className="font-sans text-3xl font-bold text-on-surface">90%</span>
              </div>
            </div>
            <h3 className="font-sans text-lg font-semibold text-on-surface mb-1">Overall Security Score</h3>
            <p className="font-sans text-sm text-on-surface-variant">Your department's access compliance is highly rated.</p>
          </div>

          {/* Device Management */}
          <div className="glass rounded-xl p-6 shadow-lg shadow-black/20">
            <h3 className="font-sans text-lg font-semibold text-on-surface flex items-center gap-2 mb-4">
              <Monitor className="text-primary" size={20} />
              Active Sessions
            </h3>
            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Monitor className="text-on-surface-variant" size={20} />
                  <div>
                    <p className="font-sans text-sm font-semibold text-on-surface">Desktop - HQ Network</p>
                    <p className="font-mono text-xs text-on-surface-variant">IP: 192.168.1.105</p>
                  </div>
                </div>
                <span className="px-2 py-1 bg-tertiary/10 text-tertiary border border-tertiary/20 text-[10px] font-bold uppercase rounded">Current</span>
              </div>
              <div className="w-full h-px bg-white/5"></div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Server className="text-on-surface-variant" size={20} />
                  <div>
                    <p className="font-sans text-sm font-semibold text-on-surface">Mobile Terminal</p>
                    <p className="font-mono text-xs text-on-surface-variant">IP: 10.0.4.52</p>
                  </div>
                </div>
                <button className="text-xs font-semibold text-error hover:text-error/80 uppercase">Revoke</button>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Detailed Settings */}
        <div className="lg:col-span-2 flex flex-col gap-5">
          {/* Access Control */}
          <div className="glass rounded-xl p-6 shadow-lg shadow-black/20">
            <h3 className="font-sans text-lg font-semibold text-on-surface flex items-center gap-2 mb-6">
              <Users className="text-primary" size={20} />
              Role & Access Management
            </h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-surface-container/50 border border-white/5 rounded-lg">
                <div className="flex flex-col">
                  <span className="font-sans text-sm font-semibold text-on-surface">Two-Factor Authentication (2FA)</span>
                  <span className="font-sans text-xs text-on-surface-variant">Mandatory for all high-clearance actions.</span>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" defaultChecked />
                  <div className="w-11 h-6 bg-surface-container-highest peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                </label>
              </div>

              <div className="flex items-center justify-between p-4 bg-surface-container/50 border border-white/5 rounded-lg">
                <div className="flex flex-col">
                  <span className="font-sans text-sm font-semibold text-on-surface">Automated Session Timeout</span>
                  <span className="font-sans text-xs text-on-surface-variant">Log out users after 15 minutes of inactivity.</span>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" defaultChecked />
                  <div className="w-11 h-6 bg-surface-container-highest peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                </label>
              </div>

              <div className="flex items-center justify-between p-4 bg-surface-container/50 border border-white/5 rounded-lg">
                <div className="flex flex-col">
                  <span className="font-sans text-sm font-semibold text-on-surface">Data Export Restrictions</span>
                  <span className="font-sans text-xs text-on-surface-variant">Require supervisor approval for exporting over 100 records.</span>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" defaultChecked />
                  <div className="w-11 h-6 bg-surface-container-highest peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                </label>
              </div>
            </div>
          </div>

          {/* Audit Log */}
          <div className="glass rounded-xl p-6 shadow-lg shadow-black/20 flex-1 flex flex-col">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-sans text-lg font-semibold text-on-surface flex items-center gap-2">
                <Activity className="text-primary" size={20} />
                Recent Security Audit Log
              </h3>
              <button className="font-mono text-xs font-semibold text-primary uppercase hover:underline">Download CSV</button>
            </div>
            
            <div className="flex-1 overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-white/10">
                    <th className="py-2 px-3 font-mono text-xs font-semibold text-on-surface-variant uppercase tracking-wider">Timestamp</th>
                    <th className="py-2 px-3 font-mono text-xs font-semibold text-on-surface-variant uppercase tracking-wider">User</th>
                    <th className="py-2 px-3 font-mono text-xs font-semibold text-on-surface-variant uppercase tracking-wider">Action</th>
                    <th className="py-2 px-3 font-mono text-xs font-semibold text-on-surface-variant uppercase tracking-wider">Status</th>
                  </tr>
                </thead>
                <tbody className="font-sans text-sm">
                  <tr className="border-b border-white/5 hover:bg-white/5 transition-colors">
                    <td className="py-2 px-3 text-on-surface-variant font-mono text-xs">2024-03-12 14:32:01</td>
                    <td className="py-2 px-3 text-on-surface">Unit 01 Analyst</td>
                    <td className="py-2 px-3 text-on-surface">Accessed Case FIR-2023-8842</td>
                    <td className="py-2 px-3"><span className="text-tertiary">Success</span></td>
                  </tr>
                  <tr className="border-b border-white/5 hover:bg-white/5 transition-colors">
                    <td className="py-2 px-3 text-on-surface-variant font-mono text-xs">2024-03-12 11:05:40</td>
                    <td className="py-2 px-3 text-on-surface">Det. R. Sharma</td>
                    <td className="py-2 px-3 text-on-surface">Attempted Bulk Export</td>
                    <td className="py-2 px-3 flex items-center gap-1 text-error"><AlertTriangle size={14}/> Denied</td>
                  </tr>
                  <tr className="border-b border-white/5 hover:bg-white/5 transition-colors">
                    <td className="py-2 px-3 text-on-surface-variant font-mono text-xs">2024-03-12 09:15:22</td>
                    <td className="py-2 px-3 text-on-surface">Unit 01 Analyst</td>
                    <td className="py-2 px-3 text-on-surface">System Login (2FA verified)</td>
                    <td className="py-2 px-3"><span className="text-tertiary">Success</span></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
};

export default Security;
