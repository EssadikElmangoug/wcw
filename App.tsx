
import React, { useState, useEffect } from 'react';
import { MANUAL_CONTENT } from './constants';
import InteractiveTriad from './components/InteractiveTriad';
import SupervisorChat from './components/SupervisorChat';
import QuickReferenceGuide from './components/QuickReferenceGuide';
import SupervisorTools from './components/SupervisorTools';
import { Share2, MessageSquare, Menu, X, ClipboardList, Book, ChevronRight, Layout, PenTool, Lock, ShieldCheck, Folder, ExternalLink, FileText, Sparkles, Mail, Loader2 } from 'lucide-react';
import { auth, googleProvider } from './firebase';
import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword,
  signInWithPopup, 
  signOut, 
  onAuthStateChanged,
  User 
} from 'firebase/auth';

// Define the view states. 
// 'manual' views use the chapter ID. 
// 'tools' views use specific string keys.
type ViewState = string; 

const LOGO_URL = "https://static1.squarespace.com/static/645155722365261323330663/t/645156f4d5d95e206037466c/1683052276532/Wellesley+Counseling+%26+Wellness+Logo.png";

const App: React.FC = () => {
  // Auth State
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [isSignUp, setIsSignUp] = useState(false);
  const [emailInput, setEmailInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [confirmPasswordInput, setConfirmPasswordInput] = useState('');
  const [loginError, setLoginError] = useState('');
  const [isSigningIn, setIsSigningIn] = useState(false);

  // Default to the first chapter of the manual
  const [currentView, setCurrentView] = useState<ViewState>(MANUAL_CONTENT[0].id);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Listen for auth state changes
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      // Only set user if authenticated, otherwise clear it
      setUser(currentUser);
      setLoading(false);
      
      // If user becomes unauthenticated, reset the view to prevent access
      if (!currentUser) {
        setCurrentView(MANUAL_CONTENT[0].id);
      }
    });

    return () => unsubscribe();
  }, []);

  const isToolView = (view: ViewState) => ['tool_triad', 'tool_quick_ref', 'tool_ai', 'tool_supervision'].includes(view);

  const handleNavClick = (view: ViewState) => {
    // Ensure user is authenticated before allowing navigation
    if (!user) {
      return;
    }
    setCurrentView(view);
    setMobileMenuOpen(false);
  };

  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    setIsSigningIn(true);

    try {
      await signInWithEmailAndPassword(auth, emailInput, passwordInput);
      // Auth state will be updated via onAuthStateChanged
    } catch (error: any) {
      setLoginError(error.message || 'Failed to sign in. Please check your credentials.');
    } finally {
      setIsSigningIn(false);
    }
  };

  const handleEmailSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');

    // Validate passwords match
    if (passwordInput !== confirmPasswordInput) {
      setLoginError('Passwords do not match.');
      return;
    }

    // Validate password length
    if (passwordInput.length < 6) {
      setLoginError('Password must be at least 6 characters long.');
      return;
    }

    setIsSigningIn(true);

    try {
      await createUserWithEmailAndPassword(auth, emailInput, passwordInput);
      // Auth state will be updated via onAuthStateChanged
      // Clear form
      setPasswordInput('');
      setConfirmPasswordInput('');
    } catch (error: any) {
      let errorMessage = 'Failed to create account.';
      if (error.code === 'auth/email-already-in-use') {
        errorMessage = 'This email is already registered. Please sign in instead.';
      } else if (error.code === 'auth/invalid-email') {
        errorMessage = 'Invalid email address.';
      } else if (error.code === 'auth/weak-password') {
        errorMessage = 'Password is too weak.';
      } else if (error.message) {
        errorMessage = error.message;
      }
      setLoginError(errorMessage);
    } finally {
      setIsSigningIn(false);
    }
  };

  const handleGoogleLogin = async () => {
    setLoginError('');
    setIsSigningIn(true);

    try {
      await signInWithPopup(auth, googleProvider);
      // Auth state will be updated via onAuthStateChanged
    } catch (error: any) {
      setLoginError(error.message || 'Failed to sign in with Google.');
    } finally {
      setIsSigningIn(false);
    }
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch (error: any) {
      console.error('Error signing out:', error);
    }
  };

  const renderContent = () => {
    // Additional protection: ensure user is authenticated before rendering any content
    if (!user) {
      return null; // This shouldn't happen, but adds extra safety
    }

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

  // --- LOADING SCREEN ---
  if (loading) {
    return (
      <div className="min-h-screen bg-slate-100 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-8 h-8 animate-spin text-indigo-600 mx-auto mb-4" />
          <p className="text-slate-600">Loading...</p>
        </div>
      </div>
    );
  }

  // --- AUTH SCREEN RENDER ---
  if (!user) {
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

          {/* Toggle between Sign In and Sign Up */}
          <div className="flex bg-slate-100 rounded-lg p-1 mb-6">
            <button
              type="button"
              onClick={() => {
                setIsSignUp(false);
                setLoginError('');
                setPasswordInput('');
                setConfirmPasswordInput('');
              }}
              className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-all ${
                !isSignUp
                  ? 'bg-white text-indigo-600 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => {
                setIsSignUp(true);
                setLoginError('');
                setPasswordInput('');
                setConfirmPasswordInput('');
              }}
              className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-all ${
                isSignUp
                  ? 'bg-white text-indigo-600 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Sign Up
            </button>
          </div>

          <form onSubmit={isSignUp ? handleEmailSignup : handleEmailLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input
                  type="email"
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all outline-none"
                  placeholder="Enter your email"
                  required
                  autoFocus
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input
                  type="password"
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all outline-none"
                  placeholder={isSignUp ? "Create a password (min. 6 characters)" : "Enter your password"}
                  required
                  minLength={isSignUp ? 6 : undefined}
                />
              </div>
            </div>

            {isSignUp && (
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Confirm Password</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  <input
                    type="password"
                    value={confirmPasswordInput}
                    onChange={(e) => setConfirmPasswordInput(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all outline-none"
                    placeholder="Confirm your password"
                    required
                    minLength={6}
                  />
                </div>
              </div>
            )}

            {loginError && (
              <div className="text-red-500 text-sm text-center bg-red-50 p-3 rounded-lg border border-red-100">
                {loginError}
              </div>
            )}

            <button
              type="submit"
              disabled={isSigningIn}
              className="w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition-colors shadow-sm disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {isSigningIn ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  {isSignUp ? 'Creating account...' : 'Signing in...'}
                </>
              ) : (
                isSignUp ? 'Create Account' : 'Sign In with Email'
              )}
            </button>

            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-slate-300"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white text-slate-500">Or continue with</span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleGoogleLogin}
              disabled={isSigningIn}
              className="w-full bg-white text-slate-700 py-3 rounded-lg font-semibold border-2 border-slate-300 hover:border-slate-400 hover:bg-slate-50 transition-colors shadow-sm disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {isSigningIn ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Signing in...
                </>
              ) : (
                <>
                  <svg className="w-5 h-5" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                  </svg>
                  Sign in with Google
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    );
  }

  // --- MAIN APP RENDER ---
  // Double-check: ensure user is authenticated before rendering main app
  if (!user) {
    return null; // This should never happen due to earlier check, but adds extra safety
  }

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
          <div className="flex flex-col">
          <span>Confidential</span>
            {user.email && (
              <span className="text-slate-400 text-[10px] mt-1 truncate max-w-[200px]">{user.email}</span>
            )}
          </div>
          <button onClick={handleLogout} className="hover:text-white transition-colors">Log Out</button>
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
