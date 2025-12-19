import { PolicySection, TriadNode, TriadConnection } from './types';

// --- TRIADIC POLICY CONTENT (Existing) ---
const TRIADIC_POLICY_SECTIONS: PolicySection[] = [
  {
    id: 'triad_purpose',
    title: '1. Purpose',
    content: 'To establish clear, consistent, clinically appropriate guidelines for communication when a client (or romantic partners) receives services across three domains: Individual psychotherapy, Couples therapy, and Medication management.'
  },
  {
    id: 'triad_principles',
    title: '2. Core Principles',
    content: [
      'Clear and separate treatment frames: Individual therapy is for one person’s internal world. Couples therapy is for the relationship system. Prescribing is for medical safety.',
      'Minimal necessary sharing: No unnecessary exchange. Only clinically required info.',
      'No triangulation: Clients may not use one clinician to send messages or influence others.',
      'Unified clinical front: Clients experience a single coordinated team.',
      'Safety supersedes all boundaries: Risk information is shared immediately.',
      'Communication follows defined pathways.',
      'Each clinician stays within their lane.'
    ]
  },
  {
    id: 'triad_allowed',
    title: '3. Allowed Communication',
    content: 'Communication is permitted only for specific clinical needs.',
    subsections: [
      {
        title: 'A. Risk/Safety Information (Immediate)',
        content: ['Suicidality', 'Homicidality', 'Domestic violence', 'Psychosis/mania', 'Medication complications', 'Threats to relationship safety']
      },
      {
        title: 'B. Treatment Coordination',
        content: ['Symptom stability', 'Level of care', 'Discontinuation of couples work', 'Medication adherence', 'Diagnostic clarity (macro-level)']
      },
      {
        title: 'C. Logistics',
        content: ['Booking', 'Missed appointments', 'Transitions in care', 'Coverage']
      }
    ]
  },
  {
    id: 'triad_prohibited',
    title: '4. Prohibited Communication',
    content: 'Strict boundaries to prevent triangulation.',
    subsections: [
      {
        title: 'General Prohibitions',
        content: ['Sharing content across modalities without purpose', 'Telling another clinician how to conduct their modality', 'Passing client messages ("backchannels")', 'Disclosing secrets reliant on withholding']
      },
      {
        title: 'Individual Therapists Must Not',
        content: ['Influence couples/medication decisions', 'Tell prescriber what meds to adjust', 'Provide partner-specific "secrets" to couples therapist', 'Validate a partner against the other']
      },
      {
        title: 'Couples Therapists Must Not',
        content: ['Ask individual therapists for personal content', 'Request medication changes', 'Use individual therapy to manage relational dynamics']
      }
    ]
  },
  {
    id: 'triad_pathways',
    title: '5. Communication Pathways',
    content: 'The "Triangular Model" defines specific focuses for each dyad.',
  },
  {
    id: 'triad_messaging',
    title: '6. Unified Messaging',
    content: 'Handling backchannel attempts.',
    subsections: [
      {
        title: 'Avoid Mixed Messages',
        content: ['Never say: "Your prescriber doesn\'t get trauma"', 'Instead say: "Let me coordinate with your other clinicians."']
      },
      {
        title: 'Redirecting Triangulation',
        content: ['Suggested Script: "That’s something that belongs in the couples therapy space. I want to support you in bringing it directly to your couples therapist..."']
      }
    ]
  },
  {
    id: 'triad_risk',
    title: '7. Risk Protocol (Triadic)',
    content: 'Immediate notification to other therapist, prescriber, and supervisor if: SI with plan, HI, DV, Severe psychosis, Medication danger. This supersedes all boundaries.'
  },
  {
    id: 'triad_breakdown',
    title: '9. Breakdown Protocol',
    content: 'If uncoordinated or pressured: 1. Clinician -> Supervisor. 2. Supervisor huddle. 3. Leadership. 4. Unified feedback.'
  }
];

// --- MAIN PROCEDURAL MANUAL ---

export interface ManualChapter {
  id: string;
  title: string;
  sections: PolicySection[];
}

export const MANUAL_CONTENT: ManualChapter[] = [
  {
    id: 'overview',
    title: '1. Clinic Overview',
    sections: [
      {
        id: 'intake_workflow',
        title: 'Intake Workflow',
        content: [
          'WCW: Virtual Assistant (VA) screens potential clients and assigns client to clinician.',
          'WCW: VA sends intake paperwork to client via Ensora client portal and verifies client insurance. VA schedules intake session into clinician’s calendar and CC’s clinician on welcome email.',
          'Clinician: Replies to the welcome email to facilitate a warm hand-off using the Welcome Reply Template. If paperwork is not completed 24 hours before intake, clinician emails client reminder.',
          'Clinician: Meets with client for intake session; schedules follow up session(s) in Ensora (first two sessions should be an intake). Progress note from the first session must be completed that day, with a diagnosis included.',
          'Clinician: Completes initial assessment and treatment plan within 4 weeks of the first session.',
          'Clinician: All notes for sessions following the intake appointment must be completed by SUNDAY at midnight of that week.'
        ]
      },
      {
        id: 'contacts',
        title: 'WCW Contacts',
        content: 'Key contacts for clinic operations.',
        subsections: [
          {
            title: 'Quick Access',
            content: ['<a href="https://drive.google.com" target="_blank" class="text-indigo-600 font-bold hover:underline flex items-center gap-2">📂 Access WCW Shared Google Drive</a>']
          },
          {
            title: 'Virtual Assistant (Malarie)',
            content: ['Email: admin@wellesleycw.com', 'Text for cancels/reschedules: 484-433-3762']
          },
          {
            title: 'Billing Department (Patrick)',
            content: ['Email: billing@wellesleycw.com', 'Contact for billing, insurance, coding, and client payments.']
          },
          {
            title: 'Emily Lange, LMHC, REAT',
            content: ['Email: elange@wellesleycw.com | 617-304-1057', 'Building issues, supplies, CE reimbursement, tech/Ensora support, admin issues.']
          },
          {
            title: 'Bryan Harnsberger, Psy.D',
            content: ['Email: bharnsberger@wellesleycw.com | 401-447-3178', 'Clinical issues/emergencies, larger practice issues.']
          },
          {
            title: 'Director of Clinical Excellence and Training (Rebecca)',
            content: ['Email: rjohnson@wellesleycw.com', 'Clinical documentation, supervisory support, newsletter ideas.']
          }
        ]
      }
    ]
  },
  {
    id: 'ensora',
    title: '2. Electronic Health Records (Ensora)',
    sections: [
      {
        id: 'adding_session',
        title: 'Adding a Session',
        content: 'Open Schedule tab -> select weekly calendar view -> double click time slot. Type client name. Select Type of Service (CPT code). Select appropriate Degree.'
      },
      {
        id: 'progress_note',
        title: 'Completing a Progress Note',
        content: [
          'Place of Service (POS): Telehealth 10 or Office 11. Default is 10; strictly change to 11 for in-person.',
          'Duration: Add minutes.',
          'Mental Status: Click and choose options or "all within normal limits".',
          'Risk Assessment: Screen for SI/HI. If present, document safety plan.',
          'Content: Session Focus, Therapeutic Intervention, Planned Intervention.',
          'Deadlines: Update calendar by midnight each day. Notes completed by Sunday at midnight.'
        ]
      },
      {
        id: 'case_formulation',
        title: 'Initial Note (Case Formulation)',
        content: 'For the first progress note, include a case formulation in "session focus": Demographics, Symptoms (why they are here), and Treatment Plan (how you will help).'
      },
      {
        id: 'cancellations',
        title: 'No Shows and Cancellations',
        content: [
          'Canceled (CC): Correct cancel within 24-hour window.',
          'No Show (NS): Client did not show and did not notify.',
          'Late Cancel (LC): Less than 24 hours notice.',
          'Fees: First NS/LC is waived (courtesy). Subsequent NS/LC charged $100 automatically. After 3 NS/LC in 60 days, regular spot cannot be held.'
        ]
      },
      {
        id: 'codes',
        title: 'Service Codes Reference',
        content: [
          '90791: Intake (16-90 mins)',
          '90837: 53+ Minute Individual',
          '90834: 45 Minute Individual (38-52 mins)',
          '90832: 30 Minute Individual (16-37 mins)',
          '90846: Family/Couples WITHOUT Patient (26+ mins)',
          '90847: Family/Couples WITH Patient (26+ mins)',
          '90839: Crisis (30-74 mins) - Use sparingly.',
          'Consultation (Private Pay): Billed in 15-min increments.'
        ]
      },
      {
        id: 'treatment_plan',
        title: 'Treatment Plans',
        content: 'Click "Notes" -> "Treatment Plans". Add Goal (long term), Objective (small steps), Intervention (modality). Due within 4 weeks of intake.'
      }
    ]
  },
  {
    id: 'procedures',
    title: '3. Clinical Procedures & Protocols',
    sections: [
      {
        id: 'clinician_responsibilities',
        title: 'Clinician Responsibilities',
        content: [
          'Missed Payments: Billing handles outreach. 3 denials in 60 days = jeopardy of discharge.',
          'Insurance Changes: Notify Billing immediately.',
          'Disputes: Clinicians handle LC/NS disputes initially.'
        ]
      },
      {
        id: 'supervision',
        title: 'Supervision',
        content: [
          'Individual: 60 mins/month minimum.',
          'Group: First Friday of every month at 12pm.',
          'Open Door Policy: Encouraged to reach out anytime.',
          'Supervisors: Log sessions as "WCW Supervisee".'
        ]
      },
      {
        id: 'time_off',
        title: 'PTO and Sick Time',
        content: [
          'Sick Time: Schedule "Sick Hour" fake client for planned session hours missed.',
          'Vacation: Schedule "Paid Time Off" (PTO code) fake client.'
        ]
      },
      {
        id: 'incident_report',
        title: 'Incident Reporting',
        content: 'If injured at office, complete Workplace Incident Report Form and place in incoming mailbox.'
      },
      {
        id: 'tech_logistics',
        title: 'Tech & Logistics',
        content: [
          'Email/Google Voice: Login provided. Use Google Voice app.',
          'Doxy.me: Account created for virtual sessions.',
          'Wi-Fi: "therapy" (pw: 14micalane) in Suite 210.',
          'Google Drive: Access <a href="https://drive.google.com" target="_blank" class="text-indigo-600 hover:underline">WCW Shared Drive</a> for templates.',
          'Original Manual: <a href="https://docs.google.com/document" target="_blank" class="text-indigo-600 hover:underline">View Master Google Doc</a>.',
          'Office Closing: Last person locks suite, turns off sound machines/lights.'
        ]
      }
    ]
  },
  {
    id: 'emergency',
    title: '4. Emergency Protocols',
    sections: [
      {
        id: 'urgent_consult',
        title: 'Urgent Matters Protocol',
        content: [
          '1. Reach out to colleague/supervisor or WCW General Chat.',
          '2. If no response in 3 hours, text Bryan (401-447-3178).',
          '3. Always loop Bryan in for final decision.'
        ]
      },
      {
        id: 'codes_system',
        title: 'Codes System',
        content: 'Text the WCW Emergency Chat with Location (e.g., Office #5) and Code.',
        subsections: [
          {
            title: 'Code Red: Violence',
            content: [
              'Hands on you, posturing, yelling, threats, bomb threat.',
              'Response: De-escalate. Text Code Red. On-call clinician enters immediately.',
              'Water Jug Protocol: If rising crisis but safe, ask colleague to help "change water jug" as signal.'
            ]
          },
          {
            title: 'Code Green: Psychiatric Emergency',
            content: [
              'SI with plan/intent, Hallucinations, Delusions, Manic/Psychotic symptoms.',
              'Response: Text Code Green. On-call clinician enters. Coordinate mobile crisis/ER.'
            ]
          },
          {
            title: 'Code Blue: Health Emergency',
            content: [
              'Fainted, Seizure, Cardiac, Overdose.',
              'Response: Text Code Blue. Primary clinician calls 911. On-call clinician assists.'
            ]
          },
          {
            title: 'Code Yellow: Child in Distress',
            content: [
              'Missing child, fleeing child, destructive child.',
              'Response: Text Code Yellow. Block exits safely. Do not put hands on child.'
            ]
          }
        ]
      },
      {
        id: 'on_call',
        title: 'On-Call Clinician',
        content: 'Designated clinician in-office. Authorities in emergencies. Must respond to WhatsApp immediately. Schedule: Mon (Bryan/Amy), Tue (Selina), Wed (Bryan), Thu (Fanny/Jess), Fri (Selina).'
      }
    ]
  },
  {
    id: 'hipaa',
    title: '5. HIPAA Basics',
    sections: [
      {
        id: 'privacy_rule',
        title: 'The Privacy Rule',
        content: [
          'PHI (Protected Health Information): Identifiable info (Name, address, SSN, etc).',
          'Minimum Necessary: Use only what is needed.',
          'Permitted Uses: Treatment, Payment, Health Care Operations (TPO) do not require specific permission.',
          'Requires Authorization: Research, Marketing, Psychotherapy notes to 3rd parties.'
        ]
      },
      {
        id: 'security_rule',
        title: 'The Security Rule (Electronic PHI)',
        content: [
          'Passwords: Do not share. Secure locations.',
          'Workstations: Lock screen when away. Anti-virus required.',
          'Portable Devices: Must be encrypted/password protected. Do not store PHI on unapproved devices.',
          'Emailing PHI: Limited circumstances only. Do not include direct identifiers if possible.'
        ]
      }
    ]
  },
  {
    id: 'triadic_policy',
    title: '6. Triadic Communication Policy',
    sections: TRIADIC_POLICY_SECTIONS
  },
  {
    id: 'escalation_policy',
    title: '7. Escalation Policy & Procedures',
    sections: [
      {
        id: 'escalation_purpose_scope',
        title: 'Purpose & Scope',
        content: [
          'Purpose: Establish standardized structure for communication, escalation, and case management.',
          'Policy: Escalation occurs when issues exceed independent management threshold. Model: Clinician -> Supervisor -> Bryan.',
          'Scope: All clinicians, supervisors, Bryan, prescribers, staff.',
          'Client safety and ethical integrity take precedence over administrative concerns.'
        ]
      },
      {
        id: 'escalation_roles',
        title: 'Roles & Responsibilities',
        content: [
          'Clinicians: First-line assessors, documentation, safety planning, identifying scope limits.',
          'Supervisors: Consultation, guidance, agency-level safety/ethical/legal concerns.',
          'Leadership/Bryan: Risk, liability, legal processes, public reputation, system-wide functioning.'
        ]
      },
      {
        id: 'escalation_risk_safety',
        title: 'Risk & Safety Procedures',
        content: [
          'Imminent Risk: Activate code protocol -> Notify Supervisor immediately -> Notify Bryan.',
          'Non-Imminent Active SI: Safety planning, increased contact -> Escalate same-day to Supervisor.',
          'Passive SI: Manage independently unless uncertain.',
          'HI, Psychosis, DV: Supervisor must be notified same-day.'
        ]
      },
      {
        id: 'escalation_clinical',
        title: 'Clinical, Diagnostic & Ethical',
        content: [
          'Diagnosis/Treatment Stagnation: Escalate to Supervisor within 24-72 hours.',
          'Boundary/Dual Relationships/Ethical Uncertainty: Escalate to Supervisor within 24 hours.',
          'Legal/Subpoenas/Mandated Reporting: Supervisor immediately -> Bryan.'
        ]
      },
      {
        id: 'escalation_operational_perf',
        title: 'Operational & Performance',
        content: [
          'Operational (Supervisor): Repeated no-shows, scheduling patterns, billing issues impacting care.',
          'Operational (Bryan): System-wide issues, workflow barriers.',
          'Performance (Supervisor): Repeated late notes, poor communication, burnout.',
          'Performance (Bryan/Leadership): Failed interventions, PIP, HR issues.'
        ]
      },
      {
        id: 'escalation_comms_docs',
        title: 'Communication & Documentation',
        content: [
          'Documentation: Must include reason, summary, actions, guidance, follow-up. Incident reports within 24h.',
          'Communication Timing: Same-day (Safety/Ethical), 24-72h (Clinical), 1 week (Operational).',
          'Confidentiality: Use initials in email. Summarize for leadership (no full PHI). No copying entire client emails.'
        ]
      },
      {
        id: 'escalation_decision_trees',
        title: 'Decision Trees (Accountability)',
        content: 'Specific logic flows for escalation.',
        subsections: [
          {
            title: 'RISK & SAFETY DECISION TREE',
            content: [
              'START: Client presents with safety concern?',
              '1. YES -> Assess immediacy of risk.',
              '2. Is there IMMEDIATE danger (active SI/HI with intent/plan/means)?',
              '   -> YES: Call 911/ER -> Notify Supervisor -> Notify Bryan -> Document -> END.',
              '   -> NO: Does client have plan/intent but agrees to safety plan?',
              '      -> YES: Safety plan updated -> Same-day supervisor escalation -> END.',
              '      -> NO: Passive SI only -> Manage independently unless clinician unsure -> END.'
            ]
          },
          {
            title: 'CLINICAL/ETHICAL DECISION TREE',
            content: [
              'START: Clinical or Ethical Issue present?',
              '1. Issue routine? -> YES -> Manage -> END.',
              '2. NO -> Uncertain about diagnosis/appropriateness? -> Supervisor.',
              '3. Boundary issue? -> Supervisor.',
              '4. Legal/Ethical concern? -> Supervisor -> Bryan.',
              '5. Clinician feels unsure? -> Supervisor.'
            ]
          },
          {
            title: 'OPERATIONAL DECISION TREE',
            content: [
              'START: Scheduling or Admin issue?',
              '1. Isolated scheduling issue -> Manage.',
              '2. Pattern? -> Supervisor.',
              '3. Affects access to care? -> Supervisor.',
              '4. System-wide? -> Bryan.'
            ]
          }
        ]
      },
      {
        id: 'escalation_at_glance',
        title: 'At-a-Glance Escalation Guide',
        content: [
          '► IMMEDIATE SAFETY RISK → 911 → Supervisor → Bryan',
          '► NON-IMMINENT SAFETY BUT CONCERNING → Safety Plan → Supervisor',
          '► DIAGNOSTIC/CLINICAL UNCERTAINTY → Supervisor',
          '► ETHICAL/LEGAL ISSUE → Supervisor → Bryan',
          '► OPERATIONAL PATTERN OR SYSTEM FAILURE → Supervisor → Bryan',
          '► STAFF PERFORMANCE CONCERNS → Supervisor + Bryan',
          '► WHEN IN DOUBT → Contact Supervisor'
        ]
      }
    ]
  },
  {
    id: 'leave_coverage_policy',
    title: '8. Planned Leave & Coverage',
    sections: [
      {
        id: 'leave_purpose_scope',
        title: 'Purpose & Scope',
        content: [
          'Purpose: Establish clear procedure for maternity and planned leave, ensure continuity of clinical care, and standardize communication.',
          'Scope: Applies to all licensed/unlicensed clinicians, Supervisors, Directors, and Coverage clinicians.'
        ]
      },
      {
        id: 'leave_entitlements',
        title: 'Entitlements & Compensation',
        content: [
          'PFML/FMLA: WCW complies with all state/federal requirements (MA PFML).',
          'Health Insurance: WCW subsidizes premiums during approved maternity leave.',
          'PTO: Cannot be used or accrued during unpaid leave.',
          'Credentialing: Clinicians remain active on panels; clinical duties paused but admin status active.',
          'Productivity: Time spent on planned leave is removed from productivity calculations.'
        ]
      },
      {
        id: 'leave_roles',
        title: 'Roles & Responsibilities',
        content: [
          'Primary Clinician: Provide 12+ weeks notice (maternity) or 4+ weeks (other). Plan transition, complete notes, set OOO, participate in return-to-work interview.',
          'Coverage Clinician: Review charts/risks, provide continuity-based care, document promptly. Coverage may be a WCW clinician, supervisor, or clinician deemed appropriate by Bryan.',
          'Bryan (Clinical Oversight): Oversees coverage process, reviews handoff/notes, handles disputes, ensures standards, conducts risk triage, finalizes return-to-work.',
          'Admin Team: Sends notifications, schedules transitions, updates OOO, manages billing.'
        ]
      },
      {
        id: 'leave_procedures',
        title: 'Procedures: Notice & Handoff',
        content: [
          'Notice: Written notice 12+ weeks before maternity leave (4+ weeks other). Bryan schedules Transition Meeting within 2 weeks.',
          'Client Review: Categorize caseload. High Acuity (Mandatory warm handoff), Moderate (Offer temporary sessions), Low (Pause/Optional).',
          'Deliverables: Notes up to date, Treatment plans updated, Professional courtesy walkthrough with coverage clinician.'
        ]
      },
      {
        id: 'leave_during',
        title: 'During Leave Protocols',
        content: [
          'OOO Message: Must state leave dates, "not checking messages", direct to Admin, and "no clinical guidance provided".',
          'Coverage Onboarding: Review chart/risk/meds. Confirm scope with Supervisor/Bryan.',
          'Continuity: Highest priority unless contraindicated.',
          'Documentation Oversight: Bryan reviews coverage notes for completeness, accuracy, risk, and continuity.'
        ]
      },
      {
        id: 'leave_return',
        title: 'Return-to-Work',
        content: [
          'Clinician Responsibilities: Track steps, communicate availability.',
          'Interview: Meet with Emily or Bryan to review policy changes, EHR updates, caseload, and boundaries.',
          'Post-Leave Review: Bryan ensures charts maintained and no gaps in care.'
        ]
      },
      {
        id: 'leave_disputes',
        title: 'Client Ownership & Disputes',
        content: [
          'Client Choice: Clients are free to stay with coverage or return. No clinician "owns" a client.',
          'Dispute Resolution: All disputes handled by Bryan (not peers/Admin) to protect culture and ethics.'
        ]
      },
      {
        id: 'leave_client_comms',
        title: 'Client Communication',
        content: [
          'Standardized Letter: Sends leave dates, options to pause/cover, how to reach office, and confirms clinician is offline.',
          'Key Message: "Work with coverage clinician" or "Pause sessions". Admin coordinates next steps.'
        ]
      }
    ]
  },
  {
    id: 'supervision_tool',
    title: '9. Supervision Framework & Tools',
    sections: [
      {
        id: 'supervision_intro',
        title: 'WCW Supervision Tool',
        content: 'Enhanced Version: McWilliams’s Psychological Vital Signs + Administrative & Risk Management Checklist.',
        subsections: [
          {
            title: 'Recommended Supervision Flow (55-Minute Session)',
            content: [
              '• First 5-10 minutes: Administrative Check-In (Admin & Risk)',
              '• Next 30-35 minutes: Deep Dive into Vital Signs (Clinical Formulation)',
              '• Next 5-10 minutes: Clinical Skill Building',
              '• Final 5 minutes: Accountability & Assignments'
            ]
          }
        ]
      },
      {
        id: 'supervision_part1',
        title: 'I. Supervision Opening Check-In',
        content: 'Administrative & Risk focus. To be completed in the first 5-10 minutes.',
        subsections: [
          {
            title: '1. High-Risk Cases Review',
            content: [
              'Check for: Suicidal ideation (passive/active), Self-harm, Homicidal ideation, DV, Psychosis, Substance relapse, Major destabilizing events.',
              'Supervisor Prompts: Has risk increased? How is documentation reflected? Do we need escalation?'
            ]
          },
          {
            title: '2. Urgent or Emergent Issues',
            content: [
              'Check for: Boundary concerns, Mandated reporting, Shared-case breakdowns, Client threatening disengagement.',
              'Supervisor Prompts: What is time-sensitive? What requires administrative notification?'
            ]
          },
          {
            title: '3. Documentation QA',
            content: [
              'Check for: Notes completed on time? Risk assessments documented? Medication notes completed?',
              'Supervisor Prompts: Any notes nearing lateness? Anything needing revision?'
            ]
          },
          {
            title: '4. Treatment Plans Review',
            content: [
              'Check for: Plans up to date? Goals match clinical reality? Reflect Psychological Vital Signs?',
              'Supervisor Prompts: Any plans due within 30 days? Does plan reflect progress?'
            ]
          }
        ]
      },
      {
        id: 'supervision_part2',
        title: 'II. Clinical Supervision (Psychological Vital Signs)',
        content: 'McWilliams’s Psychological Vital Signs for deep dive clinical formulation.',
        subsections: [
          {
            title: 'The 10 Vital Signs (with Prompts)',
            content: [
              '1. Attachment Security & Safety: Does client feel safe? Can they trust the therapist? Secure base?',
              '2. Self- & Object Constancy: Can client hold a whole image of self/others (good+bad)? Tolerance of ambivalence?',
              '3. Agency / Sense of Control: Does client feel in control of their life/choices? Internal locus of control?',
              '4. Realistic Self-Esteem: Is self-view realistic (reliable) or inflated/deflated? Ability to tolerate criticism?',
              '5. Affect Regulation / Ego Strength: Can they manage strong emotions without dysregulation? Ego strength?',
              '6. Reflective Function / Mentalization: Can they understand others have separate minds/intentions? Distinction between internal/external?',
              '7. Comfort with Connection & Autonomy: Comfort with intimacy vs. need for distance? Interdependence?',
              '8. Vitality: Is there life energy? Or deadness/dissociation? Capacity to play?',
              '9. Acceptance / Forgiveness / Gratitude: Capacity to forgive self/others and accept reality? Mourning capability?',
              '10. Love, Work, Play: Functioning in key life domains? Creativity and Generativity?'
            ]
          }
        ]
      },
      {
        id: 'supervision_worksheet',
        title: 'III. Supervisor Worksheet',
        content: 'Combined Clinical + Administrative Tracking.',
        subsections: [
          {
            title: 'Worksheet Sections',
            content: [
              'High-Risk Cases',
              'Urgent/Emergent Issues',
              'Documentation QA',
              'Treatment Plans Status',
              'Vital Signs Focus (1, 2, 3)',
              'Ethical/Boundary Concerns',
              'Interdisciplinary Communication',
              'Supervisor Follow-Up Needed'
            ]
          },
          {
            title: 'IV. Accountability & Assignments',
            content: [
              'Final 5 minutes of supervision.',
              'Define: Next Steps & Responsibilities.',
              'Confirm: Who is doing what? (Clinician vs Supervisor).',
              'Deadlines for documentation or safety planning.'
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'referrals_list',
    title: '10. Comprehensive Referral List',
    sections: [
      {
        id: 'ref_outpatient',
        title: 'Recommended Outpatient Providers',
        content: [
            '<strong>Changing Sails Therapy</strong> – Brookline, MA – 857-228-5757 – Depression, anxiety, diversity, LGBTQ+',
            '<strong>Mindfulness and Change Group</strong> – Watertown, MA, 617-299-9956 - Self-harm, suicidality, personality disorders, anxiety, trauma.',
            '<strong>Merrimack Valley Psychological Associates</strong> – Andover, MA – 978-307-7234 – anxiety, depression, addictions, learning disabilities, trauma',
            '<strong>Psych Garden</strong> – Belmont, MA – 857-598-2808 – depression, bipolar, eating disorders, psychosis, substance use, suicidality.',
            '<strong>Birch Hill Behavioral Health</strong> – Wellesley, MA – 781-253-8493 – DBT, EMDR, eating disorders, trauma and suicidality.',
            '<strong>Melissa Stone, Psy.D</strong> – Wellesley, MA - 857-271-5645 – Women’s health, chronic medical issues, postpartum depression, weight management',
            '<strong>Tim Ridge, Psy.D</strong> – Wellesley, MA – 781-990-0825 – EMDR, trauma',
            '<strong>Sinead McCarthy, Psy.D</strong> – Brookline, MA – 857-877-2029 – Depression, suicidality, self-harming, PTSD',
            '<strong>Jennifer Brownstein, Psy.D</strong> – Melrose, MA – 339-201-6635 – Depression, anxiety, OCD',
            '<strong>Olivia Castellanos, Psy.D</strong> – Boston, MA – 857-540-7806 – depression, suicidality, self-harm',
            '<strong>Rachel McBridge, Psy.D</strong> – Brookline, MA – 413-650-1381 – Bipolar disorder, borderline personality disorder, OCD, psychosis',
            '<strong>Kristen Dreyfus Psy.D</strong> – 1101 Beacon Street, Brookline, MA – Self-harm, trauma',
            '<strong>DBT and self harm</strong> - <a href="https://www.inspiredne.com/" target="_blank" class="text-indigo-600 underline">inspiredne.com</a>',
            '<a href="https://www.threeriversmentalhealth.com/services" target="_blank" class="text-indigo-600 underline">Three Rivers Mental Health Services</a>',
            '<strong>ABC Counseling</strong> - <a href="https://www.abccma.com/" target="_blank" class="text-indigo-600 underline">abccma.com</a>',
            '<strong>Castlebrook Counseling</strong> - <a href="http://castlebrookcounseling.com/index.html" target="_blank" class="text-indigo-600 underline">Website</a>'
        ]
      },
      {
        id: 'ref_inpatient',
        title: 'Acute In-Patient Services',
        content: [
            '<strong>Newton Wellesley Hospital Psychiatry Triage Team</strong>: 617-243-6319',
            '<strong>Mass General Acute Psychiatric Service in ER</strong>: 1-800-981-4357',
            '<strong>McLean-Franciscan Child and Adolescent Inpatient Program</strong>',
            '<strong>Boston’s Children Hospital Inpatient Psychiatry Services</strong>: 617-355-7721',
            '<strong>MetroWest Medical Center</strong>, Framingham Union/Leonard Morse – Child and Adult Inpatient MH Units: 1-800-872-5473'
        ]
      },
      {
        id: 'ref_php',
        title: 'Partial Hospital Programs (PHP)',
        content: [
            '<strong>Brigham and Women’s Faulkner Hospital</strong> (18+) - <a href="https://www.brighamandwomensfaulkner.org/programs-and-services/psychiatry/partial-hospital-program" target="_blank" class="text-indigo-600 underline">Website</a>',
            '<strong>Aftermath Addiction Treatment Center</strong> – Wakefield, MA (PHP and IOP for addiction)',
            '<strong>Banyan Treatment Center</strong> – Wilmington, MA, 339-217-7397 (addiction)',
            '<strong>Arbour HRI</strong> – Brookline, 617-731-3200 (Bipolar, PTSD, Depression, Anxiety)',
            '<strong>McLean Hospital</strong> – 877-626-8140 (Child and Adolescent, 3East, OCD Institute, Anxiety Mastery)',
            '<strong>Pembroke Hospital PHP</strong> – 781-829-7121 (also telehealth)',
            '<strong>Bournewood Hospital</strong>'
        ]
      },
      {
        id: 'ref_iop',
        title: 'Intensive Outpatient Programs (IOP)',
        content: [
            '<strong>MetroWest Medical Center</strong> – Partial Hospital and IOP: 508-650-7339',
            '<strong>Adult Outpatient Psychiatry Services</strong> – 55 Fruit Street, Boston - Anxiety, Bipolar, Depression, Eating Disorders, Geriatrics, OCD, Schizophrenia',
            '<strong>MGH Resilience and Prevention Program</strong> – For college students/adolescents. 617-724-2931',
            '<strong>West End Clinic at MGH</strong> – Substance use and mental health disorders.',
            '<strong>Square Medical Group</strong> – Watertown, 617-751-6429',
            '<strong>Hospital for Behavioral Medicine</strong> – Worcester (1-844-319-0000) – Adolescent MH, IOP',
            '<strong>Ellenhorn</strong> – Arlington, 617-936-7330',
            '<strong>McLean Hospital Hill Center</strong> – PTSD and DID – 857-626-8553',
            '<strong>Bournewood Hospital</strong> – Chestnut Hill, 617-469-0300',
            '<a href="https://mountainside.com/" target="_blank" class="text-indigo-600 underline">Mountainside</a>',
            '<strong>HRI Hospital Triangle Program</strong> (LGBTQIA+ friendly) - <a href="https://hrihospital.com/programs-services/outpatient-services/partial-hospitalization-php/triangle-program-lgbtq/" target="_blank" class="text-indigo-600 underline">Website</a>'
        ]
      },
      {
         id: 'ref_specialty',
         title: 'Specialty Programs (Psychosis, ED, Autism, OCD)',
         content: 'Referrals by condition:',
         subsections: [
            {
                title: 'Psychosis',
                content: [
                    '<strong>FEPP at Mass General</strong>: 617-724-7792 (First-Episode/Early Psychosis)',
                    '<strong>MapNet</strong>: https://www.mapnet.online/',
                    '<strong>Cedar Clinic</strong>: 75 Fenwood Rd. Boston, https://cedarclinic.org/',
                    '<strong>Hollie Swire</strong> (Psychotic Spectrum individual consultation): <a href="https://www.hollieswire.com/consultations" target="_blank" class="text-indigo-600 underline">hollieswire.com</a>'
                ]
            },
            {
                title: 'Eating Disorders',
                content: [
                    '<strong>Walden Behavioral Care</strong>: 1-888-305-2997',
                    '<strong>MGH Eating Disorders Clinical & Research Program</strong>: 617-724-0799',
                    '<strong>Monte Nido Laurel Hill (PHP)</strong>: Boston',
                    '<strong>Birch Hill Behavioral Health</strong> (Outpatient)',
                    '<strong>Cambridge Eating Disorder Center</strong>: 617-547-2255',
                    '<strong>Ai Pono Hawaii</strong>: 855-929-0538 (Residential)',
                    '<strong>Dr. Love</strong> - Body Positive PCP (NWH): <a href="https://www.nwh.org/find-a-doctor/find-a-doctor-profile?id=3304" target="_blank" class="text-indigo-600 underline">Profile</a>'
                ]
            },
            {
                title: 'Autism & OCD',
                content: [
                    '<strong>AANE (Autism)</strong>: <a href="https://www.aane.org/" target="_blank" class="text-indigo-600 underline">aane.org</a>',
                    '<strong>Bressler Program for Autism (MGH)</strong>: 617-726-7899',
                    '<strong>CORD at MGH (OCD)</strong>: 617-726-6766',
                    '<strong>Pediatric OCD/Tic Disorders (MGH)</strong>: 617-643-2780',
                    '<strong>OCD Institute - McLean Hospital</strong>',
                    '<strong>NOCD</strong> – Online OCD specialists',
                    '<strong>Autism Diagnostic Questionnaire (Self Assessment)</strong>: <a href="https://psychology-tools.com/test/autism-spectrum-quotient" target="_blank" class="text-indigo-600 underline">Link</a>',
                    '<strong>Reddit Autism Community</strong>: reddit.com/r/autism'
                ]
            }
         ]
      },
      {
          id: 'ref_conditions',
          title: 'Condition-Specific Support',
          content: 'Depression, Anxiety, ADHD, Trauma, Substance Use, etc.',
          subsections: [
             {
               title: 'ADHD',
               content: [
                 '<strong>"How to ADHD" YouTube Channel</strong>: Psychoeducational resource.',
                 '<strong>ADHD Boston</strong>: Neuropsych testing, prescribers. <a href="https://adhdboston.com/psychopharmacology" target="_blank" class="text-indigo-600 underline">adhdboston.com</a>',
                 '<strong>Mind Over Matter</strong>: ADHD evaluations (Adults 18+). <a href="https://mindovermatterboston.com" target="_blank" class="text-indigo-600 underline">mindovermatterboston.com</a>'
               ]
             },
             {
               title: 'Trauma & PTSD',
               content: [
                 '<strong>Survivors.org</strong>: Nationwide resource list.',
                 '<strong>Eastern MA Trauma Response</strong>: Group EMDR for shared events.',
                 '<strong>Mixed Gender Process Group</strong>: Jocelyn Eve (jocelyneve.com).',
                 '<strong>BU Center for Anxiety</strong>: 617-353-9610',
                 '<strong>Adult Intensive CBT (AICBT)</strong> at MGH: 617-643-6095 [self-pay]',
                 '<strong>The Trauma Center</strong>',
                 '<strong>EMDR Resources</strong>: EMDRIA certified list, "EMDR in a Nutshell" (madinamerica.com), Andrew Huberman on EMDR (YouTube).'
               ]
             },
             {
               title: 'Depression, Bipolar & Mood',
               content: [
                 '<strong>Depression Center - Brigham Psychiatric Specialties</strong>',
                 '<strong>Depression Bipolar Support Alliance (Belmont)</strong>: 617-855-3666',
                 '<strong>Dauten Family Center for Bipolar Treatment</strong> (MGH)'
               ]
             },
             {
               title: 'Substance Use',
               content: [
                 '<strong>Sobriety "Non Doctrinaire" Group Therapy</strong>: Rivkah Lapidus (617-666-2110).',
                 '<strong>Newton Wellesley SUS</strong>',
                 '<strong>Baystate Recovery Center</strong>',
                 '<strong>Aftermath Addiction Treatment</strong>',
                 '<strong>Walpole Recovery Center</strong>'
               ]
             }
          ]
      },
      {
          id: 'ref_lgbtq_poly',
          title: 'LGBTQIA+, Gender, Relationships & Sexuality',
          content: 'Resources for the Queer, Trans, Poly, and Kink communities.',
          subsections: [
             {
               title: 'LGBTQIA+ & Gender Affirming Care',
               content: [
                 '<strong>Friendly Therapy</strong>: <a href="https://www.friendlytherapy.info/therapist-list-1" target="_blank" class="text-indigo-600 underline">Queer Friendly Therapist List</a>',
                 '<strong>OutCare Health</strong>: <a href="https://www.outcarehealth.org/outlist/" target="_blank" class="text-indigo-600 underline">Provider List</a>',
                 '<strong>Fenway Health</strong>: Trans/Queer medical & mental health support. <a href="https://fenwayhealth.org/" target="_blank" class="text-indigo-600 underline">fenwayhealth.org</a>',
                 '<strong>Thundermist Health Center (RI)</strong>: Trans care dept.',
                 '<strong>MassBats</strong>: Trans Peer Support & Social Hangouts. <a href="https://massbats.org/" target="_blank" class="text-indigo-600 underline">massbats.org</a>',
                 '<strong>Transbucket</strong>: Community resource for surgery. <a href="https://www.transbucket.com/" target="_blank" class="text-indigo-600 underline">transbucket.com</a>',
                 '<strong>MyPronouns.org</strong>: Education on proper pronoun use.',
                 '<strong>SAYFTEE</strong>: Family/Group therapy for queer folks. <a href="https://www.sayftee.com/" target="_blank" class="text-indigo-600 underline">sayftee.com</a>',
                 '<strong>The Meeting Point</strong>: JP. http://themeetingpoint.org/',
                 '<strong>The Network / La Red</strong>: Support for partner abuse in queer communities. <a href="https://www.tnlr.org/en/" target="_blank" class="text-indigo-600 underline">tnlr.org</a>'
               ]
             },
             {
               title: 'Gender Affirming Surgery',
               content: [
                 '<strong>Taylor and Sullivan</strong>: Plastic surgeons (Out of pocket).',
                 '<strong>Dr. Paul Costas</strong>: Emerson Hospital (Takes insurance except MassHealth).'
               ]
             },
             {
               title: 'Polyamory & Ethical Non-Monogamy',
               content: [
                 '<strong>Poly Friendly Professionals</strong>: <a href="https://www.polyfriendly.org/" target="_blank" class="text-indigo-600 underline">Directory</a>',
                 '<strong>Multiamory</strong>: Podcast & educational website. <a href="https://www.multiamory.com/" target="_blank" class="text-indigo-600 underline">multiamory.com</a>',
                 '<strong>"The Curious Fox"</strong>: Podcast/Education.',
                 '<strong>Monocorn Sanctuary</strong>: FB group for monogamous dating polyamorous.',
                 '<strong>Tara & Andre</strong>: Relationship coaches (couples/poly units).',
                 '<strong>Kel Monroe</strong>: Relationship Coach (askthebiguy@gmail.com).',
                 '<strong>New England Polyamory</strong>: Facebook community group.'
               ]
             },
             {
               title: 'Kink, Sexuality & Asexuality',
               content: [
                 '<strong>Kink Aware Professionals</strong>: <a href="https://www.kapprofessionals.org/" target="_blank" class="text-indigo-600 underline">Directory</a>',
                 '<strong>National Coalition for Sexual Freedom</strong>: <a href="https://ncsfreedom.org/" target="_blank" class="text-indigo-600 underline">ncsfreedom.org</a>',
                 '<strong>Intimate Arts Center</strong>: Sex education, consent. <a href="https://intimateartscenter.com/" target="_blank" class="text-indigo-600 underline">intimateartscenter.com</a>',
                 '<strong>SWOP USA</strong>: Sex Work Outreach Project. <a href="https://swopusa.org/resources/" target="_blank" class="text-indigo-600 underline">swopusa.org</a>',
                 '<strong>FetFlea</strong>: Educational/Community Convention. <a href="https://fetishflea.com/" target="_blank" class="text-indigo-600 underline">fetishflea.com</a>',
                 '<strong>Stella Breytman</strong>: Sex Therapist (904-878-3552).',
                 '<strong>New England Aces</strong>: Asexual/Aromantic spectrum group.',
                 '<strong>AVEN</strong>: <a href="https://www.asexuality.org/" target="_blank" class="text-indigo-600 underline">asexuality.org</a>'
               ]
             }
          ]
      },
      {
          id: 'ref_fertility_parenting',
          title: 'Fertility, Parenting & Family',
          content: 'Support for family building, loss, and parenting.',
          subsections: [
            {
               title: 'Fertility & Pregnancy Loss',
               content: [
                 '<strong>Resolve New England</strong>: Support groups for fertility, loss, adoption. <a href="https://resolvenewengland.org/support/" target="_blank" class="text-indigo-600 underline">resolvenewengland.org</a>',
                 '<strong>Fertility Foundations</strong>: Mind+Body practices. <a href="https://fertility-foundations.com/" target="_blank" class="text-indigo-600 underline">fertility-foundations.com</a>',
                 '<strong>Empty Arms Bereavement</strong>: Support for pregnancy loss. <a href="http://www.emptyarmsbereavement.org" target="_blank" class="text-indigo-600 underline">emptyarmsbereavement.org</a>',
                 '<strong>Jocelyn Eve</strong>: Infertility & Pregnancy Loss Support Group. (jocelyneve28@gmail.com).',
                 '<strong>Andrea Werner Insoft, LICSW</strong>: Groups for early loss, stillbirth. (andreainsoft@gmail.com).',
                 '<strong>Fertile Body Yoga</strong>: Therapeutic Prenatal Yoga.'
               ]
            },
            {
               title: 'Parenting & Youth',
               content: [
                 '<strong>Brightlines</strong>: Parent coaching (covered by BCBS).',
                 '<strong>Looking Glass Counseling</strong>: Early Intervention Parent Support Group, Solo Parent by Choice Group. <a href="http://www.lookingglasscounseling.net/programs" target="_blank" class="text-indigo-600 underline">Website</a>',
                 '<strong>Scott Mackenzie</strong>: Adolscent/Young Adult Career Counseling (617-780-7533).',
                 '<strong>The Home for Little Wanderers</strong>: "Out at Home" (LGBTQ+ Youth).',
                 '<strong>GLAD</strong>: Community and peer groups for youth.'
               ]
            }
          ]
      },
      {
          id: 'ref_bipoc_community',
          title: 'BIPOC, Community & Social Justice',
          content: [
             '<strong>Fireweed Collective</strong>: Support groups for BIPOC. <a href="https://fireweedcollective.org/support-groups/" target="_blank" class="text-indigo-600 underline">fireweedcollective.org</a>',
             '<strong>Asian Mental Health & Identity Support Group</strong>: (Looking Glass Counseling).',
             '<strong>Sister of Aya Support Group</strong>: For Women of Color (Infant/pregnancy loss). LaMone Downey Leonard.',
             '<strong>Metrowest Legal</strong>: Pro bono services. <a href="https://mwlegal.org/" target="_blank" class="text-indigo-600 underline">mwlegal.org</a>',
             '<strong>MA State Bar Association</strong>: Referral for 15min free consult.',
             '<strong>Rosie\'s Place</strong>: Women\'s Shelter. <a href="https://www.rosiesplace.org/" target="_blank" class="text-indigo-600 underline">rosiesplace.org</a>',
             '<strong>New England Center for Homeless Veterans</strong>: <a href="https://nechv.org/" target="_blank" class="text-indigo-600 underline">nechv.org</a>'
          ]
      },
      {
          id: 'ref_alternative',
          title: 'Alternative Therapies & Medicine',
          content: 'Ketamine, Somatic, and other modalities.',
          subsections: [
            {
              title: 'Ketamine & Psychedelic Assisted',
              content: [
                '<strong>Journey Clinical</strong>: <a href="https://www.journeyclinical.com" target="_blank" class="text-indigo-600 underline">journeyclinical.com</a>',
                '<strong>Mindbloom</strong> & <strong>MyKetamineHome</strong>: At-home with support.',
                '<strong>Frank Anderson MD</strong>: Ketamine-knowledgeable.',
                '<strong>AJ Napisani</strong>: Prescriber.',
                '<strong>New England Ketamine</strong>: <a href="https://www.newenglandketamine.com" target="_blank" class="text-indigo-600 underline">newenglandketamine.com</a>',
                '<strong>Psychedelic Somatic</strong>: <a href="https://www.psychedelicsomatic.org/" target="_blank" class="text-indigo-600 underline">psychedelicsomatic.org</a>',
                '<strong>Kuya Life</strong>: Retreat center (Austin) offering ketamine.'
              ]
            },
            {
              title: 'Somatic & Yoga',
              content: [
                '<strong>Innerpeace Yoga</strong>: Alex Bauermeister (Trauma informed).',
                '<strong>The Trauma Center</strong>: Trauma informed yoga.'
              ]
            },
            {
              title: 'Medication & Genetics',
              content: [
                '<strong>Cost Plus Drugs</strong>: Low cost medication. <a href="https://costplusdrugs.com/medications/" target="_blank" class="text-indigo-600 underline">costplusdrugs.com</a>',
                '<strong>GeneSight</strong>: Genetic testing for antidepressants.',
                '<strong>LallyMD</strong>: Guide to psychiatric meds.'
              ]
            }
          ]
      },
      {
          id: 'ref_evals',
          title: 'Neuropsych & Emergency Evals',
          content: [
            '<strong>Neuropsych:</strong> Life Dimensions (Braintree), Center for Assessment (Norwell), ICCD (Canton/Newton), Child & Family Psych Services, Boston Neuropsychological Services, Dr. Piryatinsky (Brighton), Kristin Penza PhD, Metro West Neuropsychology.',
            '<strong>Academic/Career (Young Adult):</strong> Noah Kaufman, Nancy Evans.',
            '<strong>Emergency:</strong> Mass General Acute Psychiatric Services (617-726-2994), helplinema.org'
          ]
      },
      {
          id: 'ref_allied',
          title: 'Allied Health & Psychiatry',
          content: [
            '<strong>Psychiatry:</strong> Dr. Paul Wood (Wellesley), Kimberly OBrien, Psych Boston, Carolyne Mburu Gerena, Sabina Tavares, Colony Care, Boston Behavioral Health Associates.',
            '<strong>Nutritionists:</strong> NY Virtual, Kinetic Fuel (Westwood), Jennie (Liberated Nutrition), Rebecca (Nourishing Bits and Bites).',
            '<strong>OT/Speech:</strong> Boston Ability Center, Brightside Speech and Language Center.'
          ]
      },
      {
        id: 'ref_self_help',
        title: 'Self-Help, Media & Tools',
        content: [
           '<strong>988 Lifeline</strong>: Crisis center routing. <a href="https://988lifeline.org/" target="_blank" class="text-indigo-600 underline">988lifeline.org</a>',
           '<strong>DontCallThePolice.com</strong>: Alternatives to police in Boston.',
           '<strong>Habitica</strong>: Gamified habit tracker. (habit.rpg)',
           '<strong>Bravely.io</strong>: Mental health tracking.',
           '<strong>Authentic Relating</strong>: <a href="https://www.authteams.org/" target="_blank" class="text-indigo-600 underline">authteams.org</a>',
           '<strong>Podcasts:</strong> "A OK" (Asexuality), "Sounds Fake But Ok", "The Curious Fox" (Poly/Kink).'
        ]
      }
    ]
  },
  {
    id: 'brand_identity',
    title: '11. Brand Identity and Organizational Philosophy',
    sections: [
      {
        id: 'brand_core',
        title: 'Core Identity & Purpose',
        content: [
          '<strong>Clinician-Owned. Client-Centered. Community-Rooted.</strong>',
          'Wellesley Counseling & Wellness is a hyperlocal, neighborhood-based mental health practice grounded in the belief that high-quality clinical care should be delivered within the community, by members of the community, for the community.',
          '<strong>Independence Matters:</strong> We are intentionally not private-equity owned. This allows us to prioritize clinical excellence over profit, maintain a sustainable pace, and preserve relational depth.'
        ]
      },
      {
        id: 'brand_pillars',
        title: 'Brand Pillars',
        content: 'These pillars define what WCW stands for:',
        subsections: [
          {
            title: 'A. Hyperlocal Presence',
            content: ['Deeply embedded in Wellesley, Needham, Newton, Natick, Weston.', 'Recognizable and dependable neighborhood resource.', 'Personal relationships with schools, PCPs, and local businesses.']
          },
          {
            title: 'B. Clinician-Led & Clinician-Owned',
            content: ['Decisions made by clinicians who understand care.', 'Safeguarding autonomy against "billable unit" reductionism.', 'Culture of mentorship and lifelong learning.']
          },
          {
            title: 'C. Community Healing & Relational Integrity',
            content: ['Clients feel held by the collective.', 'We embody generosity, safety, and belonging.', 'Strong boundaries with warmth and compassion.']
          },
          {
            title: 'D. High-Quality, Accessible Care',
            content: ['Insurance-accepted to increase accessibility.', 'Comprehensive services (therapy, meds, neuro-evals).', 'Clinical excellence anchored in evidence-based practices.']
          },
          {
            title: 'E. Ethical Growth & Sustainability',
            content: ['Growth is strategic, not extractive.', 'We build a practice clinicians are proud to work in.', 'Every expansion must enhance quality.']
          }
        ]
      },
      {
        id: 'brand_tone',
        title: 'Tone & Client Experience',
        content: [
          '<strong>Tone:</strong> Warm • Competent • Grounded • Ethical • Neighborly • Professional without being sterile.',
          '<strong>The WCW Experience:</strong>',
          '• <em>Human:</em> Clients are welcomed by people, not a system.',
          '• <em>Local:</em> Recognizable staff and community energy.',
          '• <em>Steady:</em> Reliable scheduling and consistent communication.',
          '• <em>Safe:</em> Trauma-informed and judgment-free.',
          '• <em>High-touch:</em> Clients never feel lost or abandoned.'
        ]
      },
      {
        id: 'brand_promises',
        title: 'Brand Promises',
        content: 'Our commitments to our people.',
        subsections: [
          {
            title: 'To Clients',
            content: ['Real attention, not corporate churn.', 'Thoughtful care management, not transactional.', 'Seen as a whole human, not a diagnostic code.']
          },
          {
            title: 'To Staff',
            content: ['Supported by leadership that practices what it preaches.', 'Mentorship, supervision, and community.', 'Your clinical voice matters.', 'You will not be exploited for volume/revenue.']
          }
        ]
      },
      {
        id: 'brand_communication',
        title: 'Communication Guidelines',
        content: [
          '<strong>Email/Written:</strong> Warm, concise, supportive. No corporate jargon. Speak like a clinician, not a call center.',
          '<strong>Clinical Interactions:</strong> Uphold relational integrity. Embody calmness and containment. Model compassionate boundaries.',
          '<strong>Community Partnerships:</strong> Focus on relationships, not transactions. Represent WCW as a trusted neighborhood practice.'
        ]
      },
      {
        id: 'brand_guardrails',
        title: 'Brand Guardrails (What WCW Is Not)',
        content: [
          '• Not private-equity driven',
          '• Not a corporate mental health chain',
          '• Not a volume-based "turnover" clinic',
          '• Not a hustle culture',
          '• Not a tech-enabled anonymous platform',
          '• Not a place where staff are siloed or unsupported'
        ]
      }
    ]
  }
];

export const TRIAD_CONNECTIONS: TriadConnection[] = [
  {
    from: TriadNode.INDIVIDUAL,
    to: TriadNode.COUPLES,
    description: "Pathway 1 & 2: Individual ↔ Couples",
    allowed: [
      "Risk affecting partner",
      "Stability concerns",
      "Level-of-care decisions",
      "Process-only updates",
      "Safety issues",
      "Dysregulation impacting therapy",
      "Readiness for trauma work"
    ],
    prohibited: [
      "Sharing session content/narratives",
      "Evaluating the other partner",
      "Lobbying for partner's validation"
    ]
  },
  {
    from: TriadNode.INDIVIDUAL,
    to: TriadNode.PRESCRIBER,
    description: "Pathway 3: Individual ↔ Prescriber",
    allowed: [
      "Symptom changes",
      "Side effects",
      "Adherence issues",
      "Risk assessments",
      "Treatment alignment"
    ],
    prohibited: [
      "Telling prescriber what meds to adjust",
      "Prescriber undermining therapy modality"
    ]
  },
  {
    from: TriadNode.COUPLES,
    to: TriadNode.PRESCRIBER,
    description: "Pathway 4: Couples ↔ Prescriber",
    allowed: [
      "Safety concerns (DV)",
      "Medication-induced relational instability",
      "Substance use"
    ],
    prohibited: [
      "Prescriber giving opinions on relational patterns",
      "Couples therapist requesting specific med changes"
    ]
  }
];

// Combine all text for the AI
export const FULL_MANUAL_TEXT = MANUAL_CONTENT.map(chapter => 
  `CHAPTER ${chapter.title}\n` + 
  chapter.sections.map(section => 
    `SECTION: ${section.title}\n${Array.isArray(section.content) ? section.content.join('\n') : section.content}\n` +
    (section.subsections ? section.subsections.map(sub => `SUBSECTION: ${sub.title}\n${sub.content.join('\n')}`).join('\n') : '')
  ).join('\n')
).join('\n\n');