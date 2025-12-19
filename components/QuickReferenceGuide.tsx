import React from 'react';
import { AlertTriangle, CheckCircle, XCircle, ShieldAlert, GitMerge, List, Clock } from 'lucide-react';

const QuickReferenceGuide: React.FC = () => {
  return (
    <div className="animate-fade-in max-w-5xl mx-auto space-y-6">
      <div className="flex justify-between items-end border-b border-slate-200 pb-4">
        <div>
          <h2 className="text-3xl font-bold text-slate-900">Clinician Quick Reference</h2>
          <p className="text-slate-500 mt-1">Triadic Communication Best Practices Cheat Sheet</p>
        </div>
        <div className="text-xs font-semibold text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full uppercase tracking-wider">
          Internal Guide
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* 1. Core Principles */}
        <div className="lg:col-span-2 bg-slate-50 border border-slate-200 rounded-xl p-5 shadow-sm">
          <h3 className="text-lg font-bold text-slate-800 mb-3 flex items-center gap-2">
            <List size={20} className="text-indigo-600" /> 
            1. Core Principles of Triadic Work
          </h3>
          <div className="grid md:grid-cols-2 gap-x-8 gap-y-2 text-sm text-slate-700">
            <ul className="list-disc pl-5 space-y-1">
              <li><strong>Separate Frames:</strong> Individual (Internal World), Couples (Relationship), Prescriber (Medical Safety).</li>
              <li><strong>No Triangulation:</strong> Never use one clinician to send messages to another.</li>
              <li><strong>Unified Front:</strong> Even if clinicians disagree, clients experience a single coordinated team.</li>
            </ul>
            <ul className="list-disc pl-5 space-y-1">
              <li><strong>Safety First:</strong> Risk information supersedes all boundaries immediately.</li>
              <li><strong>Minimal Sharing:</strong> Only clinically necessary information is exchanged.</li>
              <li><strong>Defined Pathways:</strong> Communication follows strict, pre-approved lanes.</li>
            </ul>
          </div>
        </div>

        {/* 2. Allowed Communication */}
        <div className="bg-green-50 border border-green-200 rounded-xl p-5 shadow-sm">
          <h3 className="text-lg font-bold text-green-800 mb-3 flex items-center gap-2">
            <CheckCircle size={20} /> 
            2. Allowed Communication
          </h3>
          <div className="space-y-3 text-sm text-slate-700">
            <div className="bg-white/60 p-2 rounded">
              <strong className="text-green-700 block text-xs uppercase tracking-wide">A. Risk/Safety (Immediate)</strong>
              <span>Suicidality, Homicidality, DV, Psychosis, Mania, Medication complications.</span>
            </div>
            <div className="bg-white/60 p-2 rounded">
              <strong className="text-green-700 block text-xs uppercase tracking-wide">B. Treatment Coordination</strong>
              <span>Symptom stability, Level of care, Adherence issues, Diagnostic clarity (macro-level only).</span>
            </div>
            <div className="bg-white/60 p-2 rounded">
              <strong className="text-green-700 block text-xs uppercase tracking-wide">C. Logistics</strong>
              <span>Booking, Missed appointments, Transitions, Coverage.</span>
            </div>
          </div>
        </div>

        {/* 3. Not Allowed Communication */}
        <div className="bg-red-50 border border-red-200 rounded-xl p-5 shadow-sm">
          <h3 className="text-lg font-bold text-red-800 mb-3 flex items-center gap-2">
            <XCircle size={20} /> 
            3. Not Allowed Communication
          </h3>
          <ul className="space-y-2 text-sm text-slate-700">
            <li className="flex gap-2 items-start">
              <span className="text-red-500 font-bold">×</span> 
              Sharing individual therapy content/narratives with the couples therapist.
            </li>
            <li className="flex gap-2 items-start">
              <span className="text-red-500 font-bold">×</span> 
              Telling another clinician how to conduct their modality.
            </li>
            <li className="flex gap-2 items-start">
              <span className="text-red-500 font-bold">×</span> 
              Using another clinician to pass "backchannel" messages for the client.
            </li>
            <li className="flex gap-2 items-start">
              <span className="text-red-500 font-bold">×</span> 
              Disclosing "secrets" reliant on withholding from a partner.
            </li>
            <li className="flex gap-2 items-start">
              <span className="text-red-500 font-bold">×</span> 
              Validating one partner against the other (Triangulation).
            </li>
          </ul>
        </div>

        {/* 4. Communication Pathways */}
        <div className="lg:col-span-2 bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
          <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
            <GitMerge size={20} className="text-indigo-600" /> 
            4. Primary Communication Pathways
          </h3>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="border border-indigo-100 bg-indigo-50/50 p-3 rounded-lg">
              <div className="font-bold text-indigo-700 text-sm mb-1 text-center">Individual ↔ Couples</div>
              <p className="text-xs text-slate-600 text-center">Risk, Stability, Process Updates</p>
              <div className="mt-2 text-xs text-slate-500 bg-white p-2 rounded border border-indigo-100">
                <strong>Focus:</strong> Is the client stable enough for couples work? Is there DV?
              </div>
            </div>
            <div className="border border-purple-100 bg-purple-50/50 p-3 rounded-lg">
              <div className="font-bold text-purple-700 text-sm mb-1 text-center">Individual ↔ Prescriber</div>
              <p className="text-xs text-slate-600 text-center">Symptoms, Side Effects, Adherence</p>
              <div className="mt-2 text-xs text-slate-500 bg-white p-2 rounded border border-purple-100">
                <strong>Focus:</strong> Are meds working? Is the diagnosis correct?
              </div>
            </div>
            <div className="border border-teal-100 bg-teal-50/50 p-3 rounded-lg">
              <div className="font-bold text-teal-700 text-sm mb-1 text-center">Couples ↔ Prescriber</div>
              <p className="text-xs text-slate-600 text-center">Safety, Relational Instability</p>
              <div className="mt-2 text-xs text-slate-500 bg-white p-2 rounded border border-teal-100">
                <strong>Focus:</strong> Are meds causing conflict? Is there substance use?
              </div>
            </div>
          </div>
        </div>

        {/* 5. Risk & Triangulation */}
        <div className="lg:col-span-2 grid md:grid-cols-2 gap-6">
          <div className="bg-red-50 border-l-4 border-red-600 p-4 rounded-r-xl">
             <h3 className="text-red-900 font-bold flex items-center gap-2 mb-2">
               <ShieldAlert size={18} /> 5. Risk Protocol
             </h3>
             <p className="text-sm text-red-800 mb-2">
               <strong>Immediate Notification Required</strong> (to Team + Supervisor) for:
             </p>
             <p className="text-xs text-red-700 font-medium">
               SI w/ Plan • HI • DV • Severe Psychosis • Med Danger
             </p>
             <div className="mt-2 text-xs text-red-600 italic">
               *Safety always supersedes confidentiality.*
             </div>
          </div>

          <div className="bg-amber-50 border-l-4 border-amber-500 p-4 rounded-r-xl">
             <h3 className="text-amber-900 font-bold flex items-center gap-2 mb-2">
               <AlertTriangle size={18} /> Handling Triangulation
             </h3>
             <p className="text-sm text-amber-800 mb-2">
               If a client says: <em>"My other therapist thinks you're wrong..."</em>
             </p>
             <div className="bg-white/60 p-2 rounded border border-amber-200">
               <p className="text-xs font-bold text-slate-700 mb-1">SCRIPT:</p>
               <p className="text-xs text-slate-600 italic">
                 "That belongs in the couples therapy space. I want to support you in bringing it directly there; it is not my role to be the messenger."
               </p>
             </div>
          </div>
        </div>

        {/* 6. Escalation Protocols & Timelines */}
        <div className="lg:col-span-2 bg-slate-50 border border-slate-200 rounded-xl p-5 shadow-sm">
          <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
            <Clock size={20} className="text-indigo-600" />
            6. Escalation Protocols & Timelines
          </h3>
          <div className="grid md:grid-cols-3 gap-4">
            
            {/* Safety / Immediate */}
            <div className="bg-red-50 border-l-4 border-red-500 rounded-r-lg p-3 shadow-sm">
              <div className="flex justify-between items-start mb-1">
                <span className="font-bold text-red-900 text-sm">Safety & Risk</span>
                <span className="text-[10px] font-bold text-red-600 border border-red-200 bg-white px-1.5 py-0.5 rounded uppercase">Immediate</span>
              </div>
              <p className="text-xs text-slate-700 mb-2 leading-snug">SI w/ Plan, HI, DV, Psychosis, Mandated Reports.</p>
              <div className="text-xs bg-white p-2 rounded border border-red-100 text-slate-600">
                 <strong>Path:</strong> 911/ER → Supervisor → Bryan (Same Day)
              </div>
            </div>

            {/* Clinical / 24-72h */}
            <div className="bg-amber-50 border-l-4 border-amber-500 rounded-r-lg p-3 shadow-sm">
              <div className="flex justify-between items-start mb-1">
                <span className="font-bold text-amber-900 text-sm">Clinical/Ethical</span>
                <span className="text-[10px] font-bold text-amber-600 border border-amber-200 bg-white px-1.5 py-0.5 rounded uppercase">24-72 Hours</span>
              </div>
              <p className="text-xs text-slate-700 mb-2 leading-snug">Boundary issues, Dual relationships, Stagnation.</p>
              <div className="text-xs bg-white p-2 rounded border border-amber-100 text-slate-600">
                 <strong>Path:</strong> Consult Supervisor → Document within 24h.
              </div>
            </div>

            {/* Operational / 1 Week */}
            <div className="bg-blue-50 border-l-4 border-blue-500 rounded-r-lg p-3 shadow-sm">
              <div className="flex justify-between items-start mb-1">
                <span className="font-bold text-blue-900 text-sm">Operational</span>
                <span className="text-[10px] font-bold text-blue-600 border border-blue-200 bg-white px-1.5 py-0.5 rounded uppercase">1 Week</span>
              </div>
              <p className="text-xs text-slate-700 mb-2 leading-snug">Billing issues, Scheduling patterns, Workflow.</p>
              <div className="text-xs bg-white p-2 rounded border border-blue-100 text-slate-600">
                 <strong>Path:</strong> Supervisor (Routine) → Bryan (if System-wide)
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};

export default QuickReferenceGuide;