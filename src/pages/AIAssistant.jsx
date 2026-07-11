import { 
  Shield, 
  Map, 
  List, 
  FileText, 
  Copy, 
  Volume2, 
  Link as LinkIcon, 
  Paperclip, 
  Mic, 
  Send,
  Bot
} from 'lucide-react';
import { useState } from 'react';

const AIAssistant = () => {
  return (
    <div className="flex-1 flex flex-col relative h-full w-full -m-6 -mt-6">
      {/* TopNavBar (Specific to AI Assistant for centered nav) */}
      <header className="absolute top-0 right-0 w-[calc(100%)] md:w-[calc(100%)] z-30 bg-background/60 backdrop-blur-md border-b border-white/10 shadow-sm flex justify-between items-center h-16 px-6 hidden">
        {/* We use the DashboardLayout TopNavBar so we don't need to recreate it here entirely, 
            but the design has a centered "Directives / Live Feed" nav. 
            For simplicity in React Router, we'll keep the DashboardLayout navbar and just add the content below.
        */}
      </header>

      {/* Center Navigation (Suppressed active state for generalized AI interface) - We can inject this under the main navbar if needed, or just skip as it's part of the global layout in the new React design */}

      {/* Chat Interface */}
      <div className="flex-1 flex flex-col relative h-[calc(100vh-64px)]">
        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto px-4 py-8 pb-32 custom-scrollbar">
          <div className="max-w-4xl mx-auto flex flex-col gap-8">
            
            {/* Welcome State & Prompts */}
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <div className="w-16 h-16 rounded-2xl bg-surface-container/50 border border-white/10 flex items-center justify-center mb-6 shadow-lg shadow-primary/5">
                <Shield className="text-primary" size={36} />
              </div>
              <h2 className="font-sans text-4xl font-bold text-on-surface mb-2">How can I assist your investigation?</h2>
              <p className="font-sans text-base text-on-surface-variant max-w-lg mb-8">Access criminal databases, synthesize case files, and cross-reference intelligence feeds securely.</p>
              
              <div className="flex flex-wrap justify-center gap-3 max-w-2xl">
                <PromptButton icon={Map} text="Show theft cases in Bengaluru" />
                <PromptButton icon={List} text="List cybercrime FIRs" />
                <PromptButton icon={FileText} text="Summarize FIR #102" />
              </div>
            </div>

            {/* Example Chat History */}
            {/* User Message */}
            <div className="flex justify-end w-full">
              <div className="bg-surface-variant text-on-surface px-5 py-3 rounded-2xl rounded-tr-sm max-w-[80%] shadow-md">
                <p className="font-sans text-sm">Can you pull up recent patterns involving vehicle theft in the Indiranagar sector over the last 48 hours?</p>
              </div>
            </div>

            {/* Assistant Message */}
            <div className="flex items-start gap-4 w-full">
              <div className="w-8 h-8 rounded-full bg-primary-container/20 border border-primary/20 flex items-center justify-center shrink-0 mt-1">
                <Bot className="text-primary" size={16} />
              </div>
              <div className="flex flex-col gap-2 max-w-[85%]">
                <div className="glass text-on-surface px-5 py-4 rounded-2xl rounded-tl-sm shadow-md">
                  <p className="font-sans text-sm mb-3 leading-relaxed">
                    I have scanned the central dispatch logs for the requested sector. Over the last 48 hours, there have been <strong>3 confirmed reports</strong> of two-wheeler vehicle thefts in the Indiranagar jurisdiction. 
                  </p>
                  <ul className="list-disc list-inside font-sans text-sm text-on-surface-variant mb-4 space-y-1">
                    <li>FIR #4429: Honda Activa (KA-03-XX-1234), reported near 100ft Road at 02:30 AM <Citation num={1} /></li>
                    <li>FIR #4431: Royal Enfield (KA-01-XX-9876), reported near CMH Road at 23:15 PM <Citation num={2} /></li>
                    <li>FIR #4435: TVS Jupiter (KA-53-XX-4567), reported near Defence Colony at 04:00 AM <Citation num={3} /></li>
                  </ul>
                  <p className="font-sans text-sm text-on-surface-variant opacity-80">
                    <em>Note: All incidents occurred between midnight and 5:00 AM. Suggesting deployment of night-patrol unit Charlie-7.</em>
                  </p>
                </div>
                
                {/* Message Actions */}
                <div className="flex items-center gap-2 pl-2">
                  <ActionButton icon={Copy} title="Copy response" />
                  <ActionButton icon={Volume2} title="Listen" />
                  <ActionButton icon={LinkIcon} title="View Sources" />
                </div>
              </div>
            </div>
            
          </div>
        </div>

        {/* Floating Input Area */}
        <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-background via-background/90 to-transparent pt-12 pb-6 px-4 pointer-events-none">
          <div className="max-w-3xl mx-auto w-full pointer-events-auto">
            <div className="glass bg-surface-container-high/80 rounded-2xl p-2 flex items-end shadow-2xl shadow-primary/5 focus-within:border-primary/50 transition-colors">
              <div className="flex items-center gap-1 pb-1 px-1">
                <button className="p-2 rounded-xl text-on-surface-variant hover:text-primary hover:bg-white/5 transition-colors shrink-0">
                  <Paperclip size={20} />
                </button>
              </div>
              <textarea 
                className="flex-1 bg-transparent border-none focus:ring-0 text-on-surface placeholder:text-on-surface-variant/50 font-sans text-sm resize-none py-3 px-2 max-h-32 min-h-[44px] outline-none" 
                placeholder="Message Intelligence Assistant..." 
                rows="1" 
                style={{ lineHeight: 1.5 }}
              ></textarea>
              <div className="flex items-center gap-1 pb-1 pr-1">
                <button className="p-2 rounded-xl text-on-surface-variant hover:text-primary hover:bg-white/5 transition-colors shrink-0">
                  <Mic size={20} />
                </button>
                <button className="p-2 rounded-xl bg-primary text-on-primary hover:bg-primary-fixed transition-colors shrink-0 flex items-center justify-center shadow-lg shadow-primary/20">
                  <Send size={20} />
                </button>
              </div>
            </div>
            <div className="text-center mt-3">
              <p className="font-sans text-[11px] text-on-surface-variant/50">AI-generated intelligence may contain inaccuracies. Verify critical data against primary records.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const PromptButton = ({ icon: Icon, text }) => (
  <button className="glass px-4 py-2 rounded-xl text-on-surface-variant hover:text-primary hover:border-primary/30 transition-all flex items-center gap-2 text-sm border border-transparent">
    <Icon size={16} />
    {text}
  </button>
);

const Citation = ({ num }) => (
  <span className="inline-flex items-center justify-center w-4 h-4 rounded text-[10px] bg-primary/20 text-primary ml-1 cursor-help relative group">
    [{num}]
  </span>
);

const ActionButton = ({ icon: Icon, title }) => (
  <button className="p-1.5 rounded-md text-outline hover:text-primary hover:bg-white/5 transition-colors" title={title}>
    <Icon size={16} />
  </button>
);

export default AIAssistant;
