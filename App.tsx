
import React, { useState } from 'react';
import { MANUAL_CONTENT } from './constants';
import InteractiveTriad from './components/InteractiveTriad';
import SupervisorChat from './components/SupervisorChat';
import QuickReferenceGuide from './components/QuickReferenceGuide';
import SupervisorTools from './components/SupervisorTools';
import { Share2, MessageSquare, Menu, X, ClipboardList, Book, ChevronRight, Layout, PenTool, Lock, ShieldCheck, Folder, ExternalLink, FileText, Sparkles } from 'lucide-react';

// Define the view states. 
// 'manual' views use the chapter ID. 
// 'tools' views use specific string keys.
type ViewState = string; 

const LOGO_URL = "https://static1.squarespace.com/static/645155722365261323330663/t/645156f4d5d95e206037466c/1683052276532/Wellesley+Counseling+%26+Wellness+Logo.png";

const App: React.FC = () => {
  // Auth State
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [passwordInput, setPasswordInput] = useState('');
  const [loginError, setLoginError] = useState(false);

  // Default to the first chapter of the manual
  const [currentView, setCurrentView] = useState<ViewState>(MANUAL_CONTENT[0].id);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isToolView = (view: ViewState) => ['tool_triad', 'tool_quick_ref', 'tool_ai', 'tool_supervision'].includes(view);

  const handleNavClick = (view: ViewState) => {
    setCurrentView(view);
    setMobileMenuOpen(false);
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Hardcoded password for internal access control
    if (passwordInput.toLowerCase() === 'wellness') {
      setIsAuthenticated(true);
      setLoginError(false);
    } else {
      setLoginError(true);
    }
  };

  const renderContent = () => {
    if (currentView === 'tool_triad') return <div className="h-full flex flex-col"><InteractiveTriad /></div>;
    if (currentView === 'tool_quick_ref') return <QuickReferenceGuide />;
    if (currentView === 'tool_ai') return <div className="max-w-4xl mx-auto"><SupervisorChat /></div>;
    if (currentView === 'tool_supervision') return <SupervisorTools />;

    const chapter = MANUAL_CONTENT.find(c => c.id === currentView);
    if (!chapter) return <div>Chapter not found</div>;

    return (
      <div className="animate-fade-in space-y-8 max-w-5xl mx-auto">
        <div className="border-b border-slate-200 pb-6">
          <h2 className="text-3xl font-bold text-slate-900">{chapter.title}</h2>
        </div>
        
        <div className="space-y-12">
          {chapter.sections.map((section) => (
            <div key={section.id} id={section.id} className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
              <div className="bg-slate-50 px-6 py-4 border-b border-slate-100">
                <h3 className="text-xl font-bold text-slate-800">{section.title}</h3>
              </div>
              
              <div className="p-6 md:p-8 space-y-4">
                {Array.isArray(section.content) ? (
                    <ul className="list-disc pl-5 space-y-2 text-slate-600 leading-relaxed">
                      {section.content.map((item, i) => <li key={i} dangerouslySetInnerHTML={{ __html: item }} />)}
                    </ul>
                ) : (
                  <p className="text-slate-600 leading-relaxed whitespace-pre-wrap" dangerouslySetInnerHTML={{ __html: section.content }} />
                )}

                {section.subsections && (
                  <div className="mt-6 grid gap-4">
                    {section.subsections.map((sub, idx) => (
                      <div key={idx} className="bg-slate-50/50 p-4 rounded-lg border border-slate-100">
                        <h4 className="font-semibold text-slate-700 mb-2">{sub.title}</h4>
                        <ul className="list-disc pl-4 space-y-1 text-sm text-slate-600">
                            {sub.content.map((item, i) => <li key={i} dangerouslySetInnerHTML={{ __html: item }} />)}
                        </ul>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
        
        {/* Special footer for Triadic Policy chapter to link to tools */}
        {chapter.id === 'triadic_policy' && (
           <div className="mt-8 p-6 bg-indigo-50 rounded-xl border border-indigo-100 flex flex-col sm:flex-row gap-4 items-center justify-between">
             <div>
               <h4 className="font-bold text-indigo-900">Communication Tools</h4>
               <p className="text-sm text-indigo-700">Access interactive tools for this policy.</p>
             </div>
             <div className="flex gap-3">
               <button onClick={() => setCurrentView('tool_triad')} className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 text-sm font-medium transition-colors">
                 Open Visualizer
               </button>
               <button onClick={() => setCurrentView('tool_quick_ref')} className="px-4 py-2 bg-white text-indigo-600 border border-indigo-200 rounded-lg hover:bg-indigo-50 text-sm font-medium transition-colors">
                 Quick Reference
               </button>
             </div>
           </div>
        )}
      </div>
    );
  };

  // --- AUTH SCREEN RENDER ---
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 border border-slate-200">
          <div className="flex justify-center mb-8">
            <img 
              src={LOGO_URL} 
              alt="Wellesley Counseling & Wellness" 
              className="h-28 w-auto object-contain"
            />
          </div>
          
          <div className="text-center mb-8">
            <h1 className="text-2xl font-bold text-slate-900">Clinical Operations</h1>
            <p className="text-slate-500 mt-2">Protected Internal Document</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Access Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input
                  type="password"
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all outline-none"
                  placeholder="Enter employee password"
                  autoFocus
                />
              </div>
            </div>

            {loginError && (
              <div className="text-red-500 text-sm text-center bg-red-50 p-2 rounded-lg border border-red-100">
                Incorrect password. Please try again.
              </div>
            )}

            <button
              type="submit"
              className="w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition-colors shadow-sm"
            >
              Access Manual
            </button>

            <div className="text-center mt-4">
               <span className="text-xs text-slate-400">Hint for demo: wellness</span>
            </div>
          </form>
        </div>
      </div>
    );
  }

  // --- MAIN APP RENDER ---
  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-slate-100">
      
      {/* Sidebar Navigation */}
      <aside className={`fixed md:sticky top-0 h-screen w-72 bg-slate-900 text-slate-300 p-0 flex flex-col z-50 transition-transform duration-300 shadow-2xl ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}`}>
        <div className="p-6 bg-slate-950 flex items-center gap-3">
          <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center shrink-0 p-1">
            <img src={LOGO_URL} alt="WCW" className="w-full h-full object-contain" />
          </div>
          <div>
            <h1 className="font-bold text-white text-sm leading-tight">Clinical Operations</h1>
            <p className="text-xs text-slate-500">Procedural Reference</p>
          </div>
          <button onClick={() => setMobileMenuOpen(false)} className="md:hidden ml-auto text-white">
            <X size={24} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto py-4">
          <div className="px-4 mb-2">
            <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 px-2">Manual Chapters</p>
            <nav className="space-y-1">
              {MANUAL_CONTENT.map((chapter) => (
                <button
                  key={chapter.id}
                  onClick={() => handleNavClick(chapter.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all group ${
                    currentView === chapter.id
                      ? 'bg-indigo-600 text-white shadow-md' 
                      : 'hover:bg-slate-800 hover:text-white'
                  }`}
                >
                  <Book size={16} className={currentView === chapter.id ? 'text-indigo-200' : 'text-slate-500 group-hover:text-slate-300'} />
                  <span className="flex-1 text-left truncate">{chapter.title.replace(/^\d+\.\s*/, '')}</span> {/* Remove number for cleaner nav */}
                  {currentView === chapter.id && <ChevronRight size={14} className="text-indigo-200" />}
                </button>
              ))}
            </nav>
          </div>

          <div className="px-4 mt-6">
            <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 px-2">Clinical Tools</p>
            <nav className="space-y-1">
              <button
                onClick={() => handleNavClick('tool_supervision')}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all group ${
                  currentView === 'tool_supervision' 
                    ? 'bg-indigo-600 text-white shadow-md' 
                    : 'hover:bg-slate-800 hover:text-white text-slate-300'
                }`}
              >
                <PenTool size={16} className={currentView === 'tool_supervision' ? 'text-indigo-200' : 'text-yellow-400'} />
                <span className="flex-1 text-left">Supervisor Docs</span>
                {currentView === 'tool_supervision' && <ChevronRight size={14} className="text-indigo-200" />}
              </button>
              <button
                onClick={() => handleNavClick('tool_triad')}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all group ${
                  currentView === 'tool_triad' 
                    ? 'bg-indigo-600 text-white shadow-md' 
                    : 'hover:bg-slate-800 hover:text-white text-slate-300'
                }`}
              >
                <Share2 size={16} className={currentView === 'tool_triad' ? 'text-indigo-200' : 'text-purple-400'} />
                <span className="flex-1 text-left">Triad Visualizer</span>
                {currentView === 'tool_triad' && <ChevronRight size={14} className="text-indigo-200" />}
              </button>
              <button
                onClick={() => handleNavClick('tool_quick_ref')}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all group ${
                  currentView === 'tool_quick_ref' 
                    ? 'bg-indigo-600 text-white shadow-md' 
                    : 'hover:bg-slate-800 hover:text-white text-slate-300'
                }`}
              >
                <ClipboardList size={16} className={currentView === 'tool_quick_ref' ? 'text-indigo-200' : 'text-green-400'} />
                <span className="flex-1 text-left">Quick Reference</span>
                {currentView === 'tool_quick_ref' && <ChevronRight size={14} className="text-indigo-200" />}
              </button>
              <button
                onClick={() => handleNavClick('tool_ai')}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all group ${
                  currentView === 'tool_ai' 
                    ? 'bg-indigo-600 text-white shadow-md' 
                    : 'hover:bg-slate-800 hover:text-white text-slate-300'
                }`}
              >
                <Sparkles size={16} className={currentView === 'tool_ai' ? 'text-indigo-200' : 'text-blue-400'} />
                <span className="flex-1 text-left">AI Supervisor</span>
                {currentView === 'tool_ai' && <ChevronRight size={14} className="text-indigo-200" />}
              </button>

              <div className="mt-4 border-t border-slate-800 pt-4 space-y-1">
                <a
                  href="https://drive.google.com" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-slate-300 hover:bg-slate-800 hover:text-white transition-all group"
                >
                  <Folder size={16} className="text-blue-400" />
                  <span className="flex-1 text-left">WCW Drive</span>
                  <ExternalLink size={14} className="text-slate-600 group-hover:text-slate-400" />
                </a>

                <a
                  href="https://docs.google.com/document" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-slate-300 hover:bg-slate-800 hover:text-white transition-all group"
                >
                  <FileText size={16} className="text-orange-400" />
                  <span className="flex-1 text-left">Original Manual</span>
                  <ExternalLink size={14} className="text-slate-600 group-hover:text-slate-400" />
                </a>
              </div>
            </nav>
          </div>
        </div>

        <div className="p-4 bg-slate-950 border-t border-slate-900 flex justify-between items-center text-xs text-slate-500">
          <span>Confidential</span>
          <button onClick={() => setIsAuthenticated(false)} className="hover:text-white transition-colors">Log Out</button>
        </div>
      </aside>

      {/* Mobile Toggle */}
      <div className="md:hidden bg-slate-900 text-white p-4 flex justify-between items-center sticky top-0 z-40 shadow-md">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-white rounded-md flex items-center justify-center p-1">
             <img src={LOGO_URL} alt="WCW" className="w-full h-full object-contain" />
          </div>
          <span className="font-bold">WCW Manual</span>
        </div>
        <button onClick={() => setMobileMenuOpen(true)}>
          <Menu size={24} />
        </button>
      </div>

      {/* Main Content Area */}
      <main className="flex-1 p-4 md:p-8 w-full overflow-x-hidden">
        {renderContent()}
      </main>
    </div>
  );
};

export default App;
