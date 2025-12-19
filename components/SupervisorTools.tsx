import React, { useState } from 'react';
import { Clipboard, Check, AlertTriangle, FileText, Mail, ShieldAlert, Clock, ArrowRight, Activity } from 'lucide-react';

type ToolMode = 'routine' | 'escalation';

const VITAL_SIGNS = [
  { id: 'attachment', label: '1. Attachment Security', prompt: 'Does client feel safe? Can they trust the therapist? Secure base?' },
  { id: 'constancy', label: '2. Object Constancy', prompt: 'Can client hold a whole image of self/others (good+bad)? Tolerance of ambivalence?' },
  { id: 'agency', label: '3. Agency / Self-Efficacy', prompt: 'Does client feel in control of their life/choices? Internal locus of control?' },
  { id: 'esteem', label: '4. Realistic Self-Esteem', prompt: 'Is self-view realistic (reliable) or inflated/deflated? Ability to tolerate criticism?' },
  { id: 'affect', label: '5. Affect Regulation', prompt: 'Can they manage strong emotions without dysregulation? Ego strength?' },
  { id: 'mentalization', label: '6. Reflective Function', prompt: 'Can they understand others have separate minds/intentions? Distinction between internal/external?' },
  { id: 'connection', label: '7. Connection & Autonomy', prompt: 'Comfort with intimacy vs. need for distance? Interdependence?' },
  { id: 'vitality', label: '8. Vitality', prompt: 'Is there life energy? Or deadness/dissociation? Capacity to play?' },
  { id: 'acceptance', label: '9. Acceptance / Gratitude', prompt: 'Capacity to forgive self/others and accept reality? Mourning capability?' },
  { id: 'love_work', label: '10. Love, Work, Play', prompt: 'Functioning in key life domains? Creativity and Generativity?' }
];

const SupervisorTools: React.FC = () => {
  const [mode, setMode] = useState<ToolMode>('routine');
  const [copied, setCopied] = useState(false);

  // --- ROUTINE STATE ---
  const [routineData, setRoutineData] = useState({
    supervisorName: '',
    supervisee: '',
    date: new Date().toISOString().split('T')[0],
    adminCheck: {
      highRisk: false,
      urgentIssues: false,
      docsLate: false,
      plansDue: false
    },
    selectedVitalSign: '',
    vitalSignsFocus: '',
    interventions: '',
    assignments: '',
    supervisorFollowUp: ''
  });

  // --- ESCALATION STATE ---
  const [escalationData, setEscalationData] = useState({
    clinician: '',
    clientInitials: '',
    type: 'safety', // safety, clinical, ethical, operational
    urgency: 'immediate', // immediate, same-day, 24-72h
    situation: '',
    actionsTaken: '',
    guidanceGiven: '',
    followUpPlan: ''
  });

  const handleRoutineChange = (field: string, value: any) => {
    setRoutineData(prev => ({ ...prev, [field]: value }));
  };

  const handleAdminCheck = (field: string) => {
    setRoutineData(prev => ({
      ...prev,
      adminCheck: { ...prev.adminCheck, [field]: !prev.adminCheck[field as keyof typeof prev.adminCheck] }
    }));
  };

  const handleEscalationChange = (field: string, value: string) => {
    setEscalationData(prev => ({ ...prev, [field]: value }));
  };

  // --- GENERATORS ---

  const generateRoutineNote = () => {
    const selectedVsLabel = VITAL_SIGNS.find(v => v.id === routineData.selectedVitalSign)?.label || 'General / Not Specified';
    
    return `SUPERVISION NOTE
Date: ${routineData.date}
Supervisor: ${routineData.supervisorName}
Supervisee: ${routineData.supervisee}
Duration: 60 min (Log as "WCW Supervisee")

I. OPENING CHECK-IN (Admin & Risk)
[${routineData.adminCheck.highRisk ? 'X' : ' '}] High-Risk Cases Reviewed (SI/HI/DV/Psychosis)
[${routineData.adminCheck.urgentIssues ? 'X' : ' '}] Urgent/Emergent Issues (Boundaries/Mandated Reports)
[${routineData.adminCheck.docsLate ? 'X' : ' '}] Documentation QA (Lateness/Risk Assessments)
[${routineData.adminCheck.plansDue ? 'X' : ' '}] Treatment Plans Reviewed

II. CLINICAL FORMULATION (Vital Signs)
Primary Focus: ${selectedVsLabel}
Discussion: ${routineData.vitalSignsFocus || 'N/A'}

III. INTERVENTIONS & SKILL BUILDING
Notes: ${routineData.interventions || 'N/A'}

IV. ACCOUNTABILITY & PLAN
Assignments/Deadlines: ${routineData.assignments || 'None'}

V. SUPERVISOR FOLLOW-UP
Action Items: ${routineData.supervisorFollowUp || 'None'}
`;
  };

  const generateEscalationNote = () => {
    let recipient = "Supervisor";
    if (escalationData.type === 'safety' || escalationData.type === 'ethical') recipient = "Supervisor & Bryan";
    if (escalationData.urgency === 'immediate') recipient = "IMMEDIATE CALL to Bryan/Authorities";

    return `CONFIDENTIAL ESCALATION REPORT
To: ${recipient}
From: ${escalationData.clinician}
Date: ${new Date().toLocaleDateString()}
Re: Escalation - ${escalationData.type.toUpperCase()} - Client ${escalationData.clientInitials}

TYPE: ${escalationData.type.toUpperCase()}
URGENCY: ${escalationData.urgency.toUpperCase()}

SITUATION (The Issue):
${escalationData.situation}

ACTIONS TAKEN (Assessment/Safety Plan):
${escalationData.actionsTaken}

SUPERVISORY GUIDANCE PROVIDED:
${escalationData.guidanceGiven}

FOLLOW-UP PLAN / NEXT STEPS:
${escalationData.followUpPlan}
`;
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleEmailToBryan = () => {
    const note = generateEscalationNote();
    copyToClipboard(note);
    const subject = encodeURIComponent("Urgent Escalation Report");
    const body = encodeURIComponent(note);
    window.location.href = `mailto:bharnsberger@wellesleycw.com?subject=${subject}&body=${body}`;
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-fade-in pb-12">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-end border-b border-slate-200 pb-4 gap-4">
        <div>
          <h2 className="text-3xl font-bold text-slate-900">Supervisor Documentation Tool</h2>
          <p className="text-slate-500 mt-1">Generate standardized notes for routine oversight or escalations.</p>
        </div>
        <div className="flex bg-slate-100 p-1 rounded-lg">
          <button
            onClick={() => setMode('routine')}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
              mode === 'routine' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            Routine Note
          </button>
          <button
            onClick={() => setMode('escalation')}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
              mode === 'escalation' ? 'bg-red-50 text-red-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            Escalation Report
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* LEFT COLUMN: INPUTS */}
        <div className="space-y-6">
          
          {mode === 'routine' ? (
            // --- ROUTINE FORM ---
            <div className="space-y-6">
              <div className="bg-indigo-50 p-4 rounded-lg border border-indigo-100">
                <h3 className="font-bold text-indigo-900 flex items-center gap-2 mb-2">
                  <Clock size={18} /> 55-Minute Flow Logic
                </h3>
                <div className="grid grid-cols-2 gap-2 text-xs text-indigo-800">
                  <div>• 0-10m: Admin/Risk Check</div>
                  <div>• 10-45m: Vital Signs (Clinical)</div>
                  <div>• 45-50m: Skill Building</div>
                  <div>• 50-55m: Accountability</div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Supervisor Name</label>
                  <input 
                    type="text" 
                    className="w-full p-2 border border-slate-300 rounded-md text-sm"
                    value={routineData.supervisorName}
                    onChange={(e) => handleRoutineChange('supervisorName', e.target.value)}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Supervisee Name</label>
                  <input 
                    type="text" 
                    className="w-full p-2 border border-slate-300 rounded-md text-sm"
                    value={routineData.supervisee}
                    onChange={(e) => handleRoutineChange('supervisee', e.target.value)}
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Date</label>
                <input 
                  type="date" 
                  className="w-full p-2 border border-slate-300 rounded-md text-sm"
                  value={routineData.date}
                  onChange={(e) => handleRoutineChange('date', e.target.value)}
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 mb-3">I. Opening Check-In (Admin & Risk)</label>
                <div className="space-y-2">
                  {[
                    { id: 'highRisk', label: 'High Risk Cases Review (SI/HI/DV/Psychosis)' },
                    { id: 'urgentIssues', label: 'Urgent/Emergent Issues' },
                    { id: 'docsLate', label: 'Documentation QA (Lateness Check)' },
                    { id: 'plansDue', label: 'Treatment Plans Review' }
                  ].map((item) => (
                    <label key={item.id} className="flex items-center gap-3 p-3 border border-slate-200 rounded-lg hover:bg-slate-50 cursor-pointer">
                      <input 
                        type="checkbox" 
                        checked={routineData.adminCheck[item.id as keyof typeof routineData.adminCheck]}
                        onChange={() => handleAdminCheck(item.id)}
                        className="w-4 h-4 text-indigo-600 rounded"
                      />
                      <span className="text-sm text-slate-700">{item.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2 flex items-center gap-2">
                  <Activity size={16} className="text-pink-600" />
                  II. Vital Signs Deep Dive
                </label>
                
                <select
                  className="w-full p-2 border border-slate-300 rounded-md text-sm mb-3 bg-white"
                  value={routineData.selectedVitalSign}
                  onChange={(e) => handleRoutineChange('selectedVitalSign', e.target.value)}
                >
                  <option value="">Select Primary Focus...</option>
                  {VITAL_SIGNS.map(vs => (
                    <option key={vs.id} value={vs.id}>{vs.label}</option>
                  ))}
                </select>

                {routineData.selectedVitalSign && (
                  <div className="bg-pink-50 border border-pink-100 p-3 rounded-md mb-3 text-xs text-pink-800">
                    <strong>Prompt:</strong> {VITAL_SIGNS.find(v => v.id === routineData.selectedVitalSign)?.prompt}
                  </div>
                )}

                <textarea 
                  className="w-full p-3 border border-slate-300 rounded-md text-sm min-h-[100px]"
                  value={routineData.vitalSignsFocus}
                  onChange={(e) => handleRoutineChange('vitalSignsFocus', e.target.value)}
                  placeholder="Clinical formulation notes based on the vital sign..."
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1">III. Interventions & IV. Plan</label>
                <textarea 
                  className="w-full p-3 border border-slate-300 rounded-md text-sm min-h-[80px]"
                  value={routineData.assignments}
                  onChange={(e) => handleRoutineChange('assignments', e.target.value)}
                  placeholder="Next steps, specific homework for clinician..."
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1">V. Supervisor Follow-Up</label>
                <textarea 
                  className="w-full p-3 border border-slate-300 rounded-md text-sm min-h-[60px]"
                  value={routineData.supervisorFollowUp}
                  onChange={(e) => handleRoutineChange('supervisorFollowUp', e.target.value)}
                  placeholder="Actions for supervisor (e.g., check chart next week, email admin)..."
                />
              </div>

              {/* Added mobile-friendly quick copy button */}
              <button
                onClick={() => copyToClipboard(generateRoutineNote())}
                className="md:hidden w-full mt-4 py-3 bg-indigo-600 text-white rounded-lg font-bold flex items-center justify-center gap-2 hover:bg-indigo-700 transition-colors shadow-sm"
              >
                {copied ? <Check size={18} /> : <Clipboard size={18} />}
                {copied ? 'Copied!' : 'Copy Note'}
              </button>
            </div>
          ) : (
            // --- ESCALATION FORM ---
            <div className="space-y-5">
               <div className="bg-red-50 p-4 rounded-lg border border-red-100">
                <h3 className="font-bold text-red-900 flex items-center gap-2 mb-2">
                  <ShieldAlert size={18} /> Escalation Protocol (Chapter 7)
                </h3>
                <p className="text-xs text-red-800 mb-1">
                  <strong>Immediate Risk (SI/HI/DV):</strong> Notify Supervisor → Notify Bryan immediately.
                </p>
                <p className="text-xs text-red-800">
                  <strong>Operational/Staff Issues:</strong> Supervisor → Bryan (if system-wide or failed intervention).
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Clinician Reporting</label>
                  <input 
                    type="text" 
                    className="w-full p-2 border border-slate-300 rounded-md text-sm"
                    value={escalationData.clinician}
                    onChange={(e) => handleEscalationChange('clinician', e.target.value)}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Client Initials</label>
                  <input 
                    type="text" 
                    className="w-full p-2 border border-slate-300 rounded-md text-sm"
                    value={escalationData.clientInitials}
                    onChange={(e) => handleEscalationChange('clientInitials', e.target.value)}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Type</label>
                  <select 
                    className="w-full p-2 border border-slate-300 rounded-md text-sm"
                    value={escalationData.type}
                    onChange={(e) => handleEscalationChange('type', e.target.value)}
                  >
                    <option value="safety">Risk & Safety (SI/HI/DV)</option>
                    <option value="clinical">Clinical/Diagnostic</option>
                    <option value="ethical">Legal/Ethical/Boundary</option>
                    <option value="operational">Operational/Performance</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Urgency</label>
                  <select 
                    className="w-full p-2 border border-slate-300 rounded-md text-sm"
                    value={escalationData.urgency}
                    onChange={(e) => handleEscalationChange('urgency', e.target.value)}
                  >
                    <option value="immediate">IMMEDIATE (Now)</option>
                    <option value="sameday">Same Day</option>
                    <option value="24-72h">24-72 Hours</option>
                    <option value="routine">Routine / 1 Week</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1">Situation (SBAR)</label>
                <textarea 
                  className="w-full p-3 border border-slate-300 rounded-md text-sm min-h-[80px]"
                  placeholder="Describe the issue concisely..."
                  value={escalationData.situation}
                  onChange={(e) => handleEscalationChange('situation', e.target.value)}
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1">Actions Taken / Recommendation</label>
                <textarea 
                  className="w-full p-3 border border-slate-300 rounded-md text-sm min-h-[80px]"
                  placeholder="Safety plan details, interventions attempted..."
                  value={escalationData.actionsTaken}
                  onChange={(e) => handleEscalationChange('actionsTaken', e.target.value)}
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1">Supervisor Guidance / Follow-Up</label>
                <textarea 
                  className="w-full p-3 border border-slate-300 rounded-md text-sm min-h-[80px]"
                  placeholder="What did you advise? What is the next step?"
                  value={escalationData.guidanceGiven}
                  onChange={(e) => handleEscalationChange('guidanceGiven', e.target.value)}
                />
              </div>
            </div>
          )}
        </div>

        {/* RIGHT COLUMN: PREVIEW & OUTPUT */}
        <div className="bg-slate-800 rounded-xl p-6 text-slate-300 flex flex-col h-full shadow-lg">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold text-white flex items-center gap-2">
              <FileText size={18} /> Output Preview
            </h3>
            <span className="text-xs uppercase tracking-wider text-slate-500">
              {mode === 'routine' ? 'Ensora Note' : 'Email Draft'}
            </span>
          </div>
          
          <div className="flex-1 bg-slate-900 rounded-lg p-4 font-mono text-sm leading-relaxed overflow-y-auto whitespace-pre-wrap border border-slate-700">
            {mode === 'routine' ? generateRoutineNote() : generateEscalationNote()}
          </div>

          <div className="mt-4 pt-4 border-t border-slate-700 flex flex-col gap-3">
             {mode === 'escalation' && (
                <>
                  <div className="text-xs text-amber-400 flex items-start gap-2 bg-amber-900/30 p-2 rounded">
                     <AlertTriangle size={14} className="mt-0.5" />
                     <span>Ensure PHI is limited if emailing. Use initials only. For High Risk, call Bryan immediately (401-447-3178).</span>
                  </div>
                  <button
                    onClick={handleEmailToBryan}
                    className="w-full py-3 rounded-lg font-bold flex items-center justify-center gap-2 transition-all bg-red-600 text-white hover:bg-red-500"
                  >
                    <Mail size={18} />
                    Email to Bryan (Copy & Open)
                  </button>
                </>
             )}
             
             <button
              onClick={() => copyToClipboard(mode === 'routine' ? generateRoutineNote() : generateEscalationNote())}
              className={`w-full py-3 rounded-lg font-bold flex items-center justify-center gap-2 transition-all ${
                copied 
                  ? 'bg-green-600 text-white' 
                  : 'bg-indigo-600 text-white hover:bg-indigo-500'
              }`}
            >
              {copied ? <Check size={18} /> : <Clipboard size={18} />}
              {copied ? 'Copied to Clipboard!' : (mode === 'routine' ? 'Copy Note' : 'Copy Report')}
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default SupervisorTools;