import React, { useState } from 'react';
import { TriadNode, TriadConnection } from '../types';
import { TRIAD_CONNECTIONS } from '../constants';
import { User, Users, Stethoscope, ArrowRightLeft, ShieldAlert, CheckCircle, XCircle } from 'lucide-react';

const InteractiveTriad: React.FC = () => {
  const [activeConnection, setActiveConnection] = useState<TriadConnection | null>(null);

  const handleConnect = (node1: TriadNode, node2: TriadNode) => {
    const connection = TRIAD_CONNECTIONS.find(
      c => (c.from === node1 && c.to === node2) || (c.from === node2 && c.to === node1)
    );
    if (connection) setActiveConnection(connection);
  };

  return (
    <div className="flex flex-col lg:flex-row gap-8 items-start h-full">
      {/* Diagram Area */}
      <div className="relative w-full lg:w-1/2 h-[400px] bg-white rounded-xl shadow-sm border border-slate-200 p-4 flex justify-center items-center">
        
        {/* Connection Lines (Clickable) */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none">
          {/* Top to Bottom Left */}
          <line 
            x1="50%" y1="20%" x2="20%" y2="80%" 
            stroke={activeConnection?.from === TriadNode.INDIVIDUAL && activeConnection?.to === TriadNode.COUPLES ? "#3b82f6" : "#cbd5e1"} 
            strokeWidth="4" 
            className="cursor-pointer pointer-events-auto hover:stroke-blue-400 transition-colors"
            onClick={() => handleConnect(TriadNode.INDIVIDUAL, TriadNode.COUPLES)}
          />
          {/* Top to Bottom Right */}
          <line 
            x1="50%" y1="20%" x2="80%" y2="80%" 
            stroke={activeConnection?.from === TriadNode.INDIVIDUAL && activeConnection?.to === TriadNode.PRESCRIBER ? "#3b82f6" : "#cbd5e1"} 
            strokeWidth="4" 
            className="cursor-pointer pointer-events-auto hover:stroke-blue-400 transition-colors"
            onClick={() => handleConnect(TriadNode.INDIVIDUAL, TriadNode.PRESCRIBER)}
          />
           {/* Bottom Left to Bottom Right */}
           <line 
            x1="20%" y1="80%" x2="80%" y2="80%" 
            stroke={activeConnection?.from === TriadNode.COUPLES && activeConnection?.to === TriadNode.PRESCRIBER ? "#3b82f6" : "#cbd5e1"} 
            strokeWidth="4" 
            className="cursor-pointer pointer-events-auto hover:stroke-blue-400 transition-colors"
            onClick={() => handleConnect(TriadNode.COUPLES, TriadNode.PRESCRIBER)}
          />
        </svg>

        {/* Nodes */}
        {/* Top Node: Individual */}
        <div 
          className="absolute top-[10%] left-1/2 -translate-x-1/2 flex flex-col items-center cursor-pointer z-10"
          onClick={() => setActiveConnection(null)}
        >
          <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center border-4 border-white shadow-lg mb-2">
            <User size={32} />
          </div>
          <span className="font-bold text-slate-700 text-sm bg-white/80 px-2 rounded">Individual Tx</span>
        </div>

        {/* Bottom Left: Couples */}
        <div 
          className="absolute bottom-[10%] left-[10%] flex flex-col items-center cursor-pointer z-10"
          onClick={() => setActiveConnection(null)}
        >
          <div className="w-16 h-16 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center border-4 border-white shadow-lg mb-2">
            <Users size={32} />
          </div>
          <span className="font-bold text-slate-700 text-sm bg-white/80 px-2 rounded">Couples Tx</span>
        </div>

        {/* Bottom Right: Prescriber */}
        <div 
          className="absolute bottom-[10%] right-[10%] flex flex-col items-center cursor-pointer z-10"
          onClick={() => setActiveConnection(null)}
        >
          <div className="w-16 h-16 bg-teal-100 text-teal-600 rounded-full flex items-center justify-center border-4 border-white shadow-lg mb-2">
            <Stethoscope size={32} />
          </div>
          <span className="font-bold text-slate-700 text-sm bg-white/80 px-2 rounded">Prescriber</span>
        </div>

        <div className="absolute top-4 right-4 text-xs text-slate-400 flex items-center gap-1">
          <ArrowRightLeft size={14} /> Click lines to view rules
        </div>
      </div>

      {/* Details Panel */}
      <div className="w-full lg:w-1/2 bg-white rounded-xl shadow-sm border border-slate-200 p-6">
        {activeConnection ? (
          <div className="animate-fade-in">
            <h3 className="text-xl font-bold text-slate-800 mb-2 flex items-center gap-2">
               {activeConnection.description}
            </h3>
            <div className="h-px w-full bg-slate-100 my-4"></div>
            
            <div className="mb-6">
              <h4 className="text-sm font-semibold text-green-700 uppercase tracking-wide mb-3 flex items-center gap-2">
                <CheckCircle size={16} /> Allowed / Focus
              </h4>
              <ul className="space-y-2">
                {activeConnection.allowed.map((item, idx) => (
                  <li key={idx} className="text-slate-600 text-sm bg-green-50 p-2 rounded border-l-4 border-green-400">
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-semibold text-red-700 uppercase tracking-wide mb-3 flex items-center gap-2">
                <XCircle size={16} /> Prohibited
              </h4>
              <ul className="space-y-2">
                {activeConnection.prohibited.map((item, idx) => (
                  <li key={idx} className="text-slate-600 text-sm bg-red-50 p-2 rounded border-l-4 border-red-400">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ) : (
          <div className="h-full flex flex-col items-center justify-center text-center text-slate-400 p-8">
            <ShieldAlert size={48} className="mb-4 text-slate-300" />
            <p className="text-lg font-medium text-slate-500">Select a communication pathway</p>
            <p className="text-sm mt-2">Click on the connecting lines between clinicians in the diagram to see specific allowed and prohibited communications.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default InteractiveTriad;