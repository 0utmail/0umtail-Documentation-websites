import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import {
  Users, Mail, ChevronRight, Send as SendIcon,
  Terminal, Eye, Smartphone, Monitor, Type,
  Code2, CheckCircle2, ArrowLeft,
  Columns, Maximize2, PanelLeftClose, PanelRightClose,
  Database, Play, Activity, Globe, ChevronDown, Settings
} from 'lucide-react';

// --- Global Styles ---
const GlobalStyles = () => (
  <style>{`
    .custom-scrollbar::-webkit-scrollbar { width: 6px; height: 6px; }
    .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
    .custom-scrollbar::-webkit-scrollbar-thumb { background: #333; border-radius: 10px; }
    .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: #444; }
    .custom-scrollbar { scrollbar-width: thin; scrollbar-color: #333 transparent; }
  `}</style>
);

// --- Mock Data ---
const AUDIENCES = [
  { id: 'aud_1', name: 'Beta Users', count: 1240, keys: ['first_name', 'email', 'invite_link'] },
  { id: 'aud_2', name: 'Investors', count: 45, keys: ['full_name', 'firm_name', 'status'] },
];

const DEFAULT_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
  <style>
    body { font-family: sans-serif; background: #f4f4f5; padding: 40px; margin: 0; }
    .card { background: #ffffff; padding: 40px; border-radius: 8px; max-width: 600px; margin: 0 auto; box-shadow: 0 4px 6px rgba(0,0,0,0.05); }
    h1 { color: #111; margin-top: 0; }
    p { color: #555; line-height: 1.6; }
    .btn { display: inline-block; background: #000; color: #fff; padding: 12px 24px; text-decoration: none; border-radius: 4px; font-weight: 600; margin-top: 20px; }
    .footer { margin-top: 30px; font-size: 12px; color: #888; text-align: center; }
  </style>
</head>
<body>
  <div class="card">
    <h1>Hello, {{ first_name }}!</h1>
    <p>Welcome to 0utmail. Your workspace is provisioned and ready.</p>
    <a href="{{ invite_link }}" class="btn">Get Started &rarr;</a>
    <div class="footer">
      Sent to {{ email }}
    </div>
  </div>
</body>
</html>`;

// --- Components ---

const StepIndicator = ({ currentStep, setStep }) => (
  <div className="flex items-center space-x-4">
    {[
      { id: 1, label: 'Configuration' },
      { id: 2, label: 'Workspace' },
    ].map((step, idx) => (
      <div key={step.id} className="flex items-center">
        <button
          onClick={() => step.id < currentStep ? setStep(step.id) : null}
          disabled={step.id > currentStep}
          className={`flex items-center gap-2 text-sm font-mono transition-colors
            ${currentStep === step.id ? 'text-[#F2EDED] font-bold' :
              step.id < currentStep ? 'text-[#B7B1B1] hover:text-[#F2EDED]' : 'text-[#B7B1B1]/30 cursor-not-allowed'}
          `}
        >
          <div className={`w-5 h-5 rounded-[2px] flex items-center justify-center text-[10px] border
            ${currentStep === step.id ? 'border-[#F2EDED] bg-[#F2EDED] text-[#131010]' :
              step.id < currentStep ? 'border-[#B7B1B1] text-[#B7B1B1]' : 'border-[#B7B1B1]/30'}
          `}>
            {step.id < currentStep ? <CheckCircle2 className="w-3 h-3" /> : step.id}
          </div>
          <span>{step.label}</span>
        </button>
        {idx === 0 && <div className="w-8 h-px bg-[#B7B1B1]/20 ml-4" />}
      </div>
    ))}
  </div>
);

export default function Send() {
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);

  // -- Configuration State --
  const [subject, setSubject] = useState('Welcome to the platform');
  const [recipientMode, setRecipientMode] = useState('audience');
  const [selectedAudience, setSelectedAudience] = useState(AUDIENCES[0]);
  const [manualEmails, setManualEmails] = useState('');

  // -- Workspace State --
  const [layoutMode, setLayoutMode] = useState('split'); // 'editor' | 'split' | 'preview'
  const [editorMode, setEditorMode] = useState('code'); // 'visual' | 'code'
  const [htmlContent, setHtmlContent] = useState(DEFAULT_HTML);
  const [visualContent, setVisualContent] = useState("Hello {{ first_name }},\n\nWe are excited to have you on board.");

  // -- Preview State --
  const [previewDevice, setPreviewDevice] = useState('desktop');
  const [previewTab, setPreviewTab] = useState('render'); // 'render' | 'data'
  const [testData, setTestData] = useState({
    first_name: "Alex",
    email: "alex@estin.com",
    invite_link: "https://0utmail.com/login",
  });

  // -- Render Logic --
  const getRenderedContent = () => {
    let content = editorMode === 'code' ? htmlContent : `<html><body style="font-family: sans-serif; padding: 20px; line-height: 1.6; color: #333;">${visualContent.replace(/\n/g, '<br/>')}</body></html>`;
    return content.replace(/\{\{\s*(\w+)\s*\}\}/g, (_, key) => testData[key] !== undefined ? testData[key] : `{{${key}}}`);
  };

  return (
    <div className="h-screen bg-[#131010] font-sans text-[#F2EDED] flex selection:bg-[#B7B1B1] selection:text-[#131010] overflow-hidden">
      <GlobalStyles />
      <Sidebar isOpen={isMobileSidebarOpen} setIsOpen={setIsMobileSidebarOpen} />

      <div className="flex-1 flex flex-col min-w-0 h-full relative z-10">
        <Navbar onMenuClick={() => setIsMobileSidebarOpen(true)} />

        {/* --- Top Bar: Stepper & Global Actions --- */}
        <div className="px-6 py-4 border-b border-[#B7B1B1]/20 bg-[#131010] flex justify-between items-center shrink-0 z-20">
          <StepIndicator currentStep={currentStep} setStep={setCurrentStep} />

          <div className="flex gap-3">
            {currentStep === 2 && (
              <button
                onClick={() => setCurrentStep(1)}
                className="h-9 px-4 border border-[#B7B1B1]/20 rounded-[2px] text-xs font-mono text-[#B7B1B1] hover:text-[#F2EDED] hover:bg-[#1A1818] transition-colors flex items-center gap-2"
              >
                <ArrowLeft className="w-3 h-3" /> Config
              </button>
            )}
            {currentStep === 1 ? (
              <button
                onClick={() => setCurrentStep(2)}
                className="h-9 px-6 bg-[#F2EDED] text-[#131010] rounded-[2px] text-xs font-bold hover:bg-[#B7B1B1] transition-colors flex items-center gap-2"
              >
                Continue to Editor <ChevronRight className="w-3.5 h-3.5" />
              </button>
            ) : (
            <>
              <button className="h-9 px-6 bg-[#F2EDED] text-[#131010] rounded-[2px] text-xs font-bold hover:bg-[#B7B1B1] transition-colors flex items-center gap-2 shadow-[0_0_15px_-5px_#F2EDED]">
                <SendIcon className="w-3.5 h-3.5" /> Send Broadcast
              </button>
              <button className="h-9 px-6 bg-[#F2EDED] text-[#131010] rounded-[2px] text-xs font-bold hover:bg-[#B7B1B1] transition-colors flex items-center gap-2 shadow-[0_0_15px_-5px_#F2EDED]">
                <Settings className="w-3.5 h-3.5" /> Save Template
              </button>
            </>
            )}
          </div>
        </div>

        {/* --- MAIN CONTENT --- */}
        <div className="flex-1 flex overflow-hidden relative">

          {/* STEP 1: CONFIGURATION */}
          {currentStep === 1 && (
            <div className="flex-1 overflow-y-auto custom-scrollbar p-8 bg-[#0A0909]">
              <div className="max-w-3xl mx-auto space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-500">

                <div>
                  <h2 className="text-2xl font-bold text-[#F2EDED] mb-2">Campaign Setup</h2>
                  <p className="text-[#B7B1B1] text-sm">Define the metadata for this broadcast.</p>
                </div>

                <div className="space-y-8">
                  {/* Subject */}
                  <div className="space-y-3">
                    <label className="text-xs font-bold text-[#B7B1B1] font-mono uppercase tracking-wider">Subject Line</label>
                    <input
                      type="text"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="w-full h-12 bg-[#131010] border border-[#B7B1B1]/20 rounded-[2px] px-4 text-base text-[#F2EDED] focus:outline-none focus:border-[#F2EDED] transition-colors font-mono placeholder-[#B7B1B1]/30"
                    />
                  </div>

                  {/* Recipients */}
                  <div className="space-y-4">
                    <label className="text-xs font-bold text-[#B7B1B1] font-mono uppercase tracking-wider">Recipients</label>
                    <div className="grid grid-cols-2 gap-4">
                      <button
                        onClick={() => setRecipientMode('audience')}
                        className={`p-4 border rounded-[2px] text-left transition-all group ${recipientMode === 'audience' ? 'bg-[#1A1818] border-[#F2EDED]' : 'bg-[#131010] border-[#B7B1B1]/20 hover:border-[#B7B1B1]/50'}`}
                      >
                        <div className="flex items-center gap-3 mb-2">
                          <Users className={`w-5 h-5 ${recipientMode === 'audience' ? 'text-[#F2EDED]' : 'text-[#B7B1B1]'}`} />
                          <span className="text-sm font-bold">Audience Group</span>
                        </div>
                        <p className="text-xs text-[#B7B1B1]/60">Send to a managed segment.</p>
                      </button>
                      <button
                        onClick={() => setRecipientMode('manual')}
                        className={`p-4 border rounded-[2px] text-left transition-all group ${recipientMode === 'manual' ? 'bg-[#1A1818] border-[#F2EDED]' : 'bg-[#131010] border-[#B7B1B1]/20 hover:border-[#B7B1B1]/50'}`}
                      >
                        <div className="flex items-center gap-3 mb-2">
                          <Mail className={`w-5 h-5 ${recipientMode === 'manual' ? 'text-[#F2EDED]' : 'text-[#B7B1B1]'}`} />
                          <span className="text-sm font-bold">Manual Entry</span>
                        </div>
                        <p className="text-xs text-[#B7B1B1]/60">Raw list of email addresses.</p>
                      </button>
                    </div>

                    {recipientMode === 'audience' ? (
                      <div className="relative">
                        <select
                          className="w-full h-12 bg-[#131010] border border-[#B7B1B1]/20 rounded-[2px] px-4 text-sm text-[#F2EDED] focus:outline-none appearance-none cursor-pointer font-mono"
                          onChange={(e) => setSelectedAudience(AUDIENCES.find(a => a.id === e.target.value))}
                        >
                          {AUDIENCES.map(a => <option key={a.id} value={a.id}>{a.name} ({a.count} contacts)</option>)}
                        </select>
                        <ChevronDown className="absolute right-4 top-4 w-4 h-4 text-[#B7B1B1] pointer-events-none" />
                      </div>
                    ) : (
                      <textarea
                        value={manualEmails}
                        onChange={(e) => setManualEmails(e.target.value)}
                        className="w-full h-32 bg-[#131010] border border-[#B7B1B1]/20 rounded-[2px] p-4 text-sm text-[#F2EDED] focus:outline-none font-mono placeholder-[#B7B1B1]/30 resize-none"
                        placeholder="alex@estin.com, ..."
                      />
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: UNIFIED WORKSPACE */}
          {currentStep === 2 && (
            <div className="flex-1 flex flex-col bg-[#0A0909] animate-in fade-in duration-500 w-full">

              {/* Workspace Toolbar */}
              <div className="h-12 border-b border-[#B7B1B1]/20 flex items-center justify-between px-4 bg-[#131010] shrink-0">
                <div className="flex items-center gap-4">
                  {/* Editor Mode Toggle */}
                  <div className="flex bg-[#0A0909] rounded-[2px] p-0.5 border border-[#B7B1B1]/20">
                    <button
                      onClick={() => setEditorMode('visual')}
                      className={`px-3 py-1 text-[10px] font-bold rounded-[1px] flex items-center gap-2 transition-colors ${editorMode === 'visual' ? 'bg-[#F2EDED] text-[#131010]' : 'text-[#B7B1B1] hover:text-[#F2EDED]'}`}
                    >
                      <Type className="w-3 h-3" /> Visual
                    </button>
                    <button
                      onClick={() => setEditorMode('code')}
                      className={`px-3 py-1 text-[10px] font-bold rounded-[1px] flex items-center gap-2 transition-colors ${editorMode === 'code' ? 'bg-[#F2EDED] text-[#131010]' : 'text-[#B7B1B1] hover:text-[#F2EDED]'}`}
                    >
                      <Code2 className="w-3 h-3" /> Code
                    </button>
                  </div>
                </div>

                {/* Layout Toggles */}
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-mono text-[#B7B1B1] uppercase tracking-wider mr-2">Layout</span>
                  <div className="flex bg-[#0A0909] rounded-[2px] p-0.5 border border-[#B7B1B1]/20">
                    <button
                      onClick={() => setLayoutMode('editor')}
                      title="Editor Only"
                      className={`p-1.5 rounded-[1px] transition-colors ${layoutMode === 'editor' ? 'bg-[#B7B1B1] text-[#131010]' : 'text-[#B7B1B1] hover:text-[#F2EDED]'}`}
                    >
                      <PanelLeftClose className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => setLayoutMode('split')}
                      title="Split View"
                      className={`p-1.5 rounded-[1px] transition-colors ${layoutMode === 'split' ? 'bg-[#B7B1B1] text-[#131010]' : 'text-[#B7B1B1] hover:text-[#F2EDED]'}`}
                    >
                      <Columns className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => setLayoutMode('preview')}
                      title="Preview Only"
                      className={`p-1.5 rounded-[1px] transition-colors ${layoutMode === 'preview' ? 'bg-[#B7B1B1] text-[#131010]' : 'text-[#B7B1B1] hover:text-[#F2EDED]'}`}
                    >
                      <PanelRightClose className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Panes Container */}
              <div className="flex-1 flex overflow-hidden">

                {/* --- PANE 1: EDITOR --- */}
                <div className={`
                  flex flex-col border-r border-[#B7B1B1]/20 transition-all duration-300 ease-in-out relative bg-[#131010]
                  ${layoutMode === 'editor' ? 'w-full' : layoutMode === 'split' ? 'w-1/2' : 'w-0 overflow-hidden border-none'}
                `}>
                  <div className="flex-1 relative">
                    {editorMode === 'code' ? (
                      <div className="h-full flex">
                        <div className="w-12 bg-[#0F0E0E] border-r border-[#B7B1B1]/10 flex flex-col items-end pr-3 pt-4 text-[10px] text-[#B7B1B1]/30 select-none font-mono">
                          {Array.from({length: 99}).map((_, i) => <div key={i} className="h-6">{i + 1}</div>)}
                        </div>
                        <textarea
                          value={htmlContent}
                          onChange={(e) => setHtmlContent(e.target.value)}
                          className="flex-1 bg-[#131010] text-[#B7B1B1] p-4 resize-none focus:outline-none leading-6 selection:bg-[#B7B1B1]/30 font-mono text-sm custom-scrollbar whitespace-nowrap"
                          spellCheck="false"
                        />
                      </div>
                    ) : (
                      <textarea
                        value={visualContent}
                        onChange={(e) => setVisualContent(e.target.value)}
                        className="w-full h-full bg-[#131010] text-[#F2EDED] p-8 resize-none focus:outline-none text-lg leading-relaxed selection:bg-[#B7B1B1]/30 custom-scrollbar font-sans"
                        placeholder="Start writing..."
                      />
                    )}
                  </div>
                </div>

                {/* --- PANE 2: PREVIEW & DATA --- */}
                <div className={`
                  flex flex-col bg-[#0F0E0E] transition-all duration-300 ease-in-out relative
                  ${layoutMode === 'preview' ? 'w-full' : layoutMode === 'split' ? 'w-1/2' : 'w-0 overflow-hidden'}
                `}>
                  {/* Preview Toolbar */}
                  <div className="h-10 border-b border-[#B7B1B1]/10 flex items-center justify-between px-4 bg-[#131010]">

                    {/* Render/Data Tabs */}
                    <div className="flex gap-4">
                      <button
                        onClick={() => setPreviewTab('render')}
                        className={`text-[10px] font-bold uppercase tracking-wider flex items-center gap-2 ${previewTab === 'render' ? 'text-[#F2EDED]' : 'text-[#B7B1B1] hover:text-[#F2EDED]'}`}
                      >
                        <Eye className="w-3 h-3" /> Render
                      </button>
                      <button
                        onClick={() => setPreviewTab('data')}
                        className={`text-[10px] font-bold uppercase tracking-wider flex items-center gap-2 ${previewTab === 'data' ? 'text-[#F2EDED]' : 'text-[#B7B1B1] hover:text-[#F2EDED]'}`}
                      >
                        <Database className="w-3 h-3" /> Test Data <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
                      </button>
                    </div>

                    {/* Device Toggle (Only visible if rendering) */}
                    {previewTab === 'render' && (
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => setPreviewDevice('desktop')}
                          className={`p-1 rounded-[1px] transition-colors ${previewDevice === 'desktop' ? 'text-[#F2EDED]' : 'text-[#B7B1B1] hover:text-[#F2EDED]'}`}
                        >
                          <Monitor className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => setPreviewDevice('mobile')}
                          className={`p-1 rounded-[1px] transition-colors ${previewDevice === 'mobile' ? 'text-[#F2EDED]' : 'text-[#B7B1B1] hover:text-[#F2EDED]'}`}
                        >
                          <Smartphone className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Content Area */}
                  <div className="flex-1 bg-[#1A1818] relative flex items-center justify-center p-6 overflow-hidden">
                    {previewTab === 'render' ? (
                      <div
                        className={`bg-white transition-all duration-500 shadow-2xl overflow-hidden flex-shrink-0 ${
                          previewDevice === 'mobile'
                            ? 'w-[375px] h-[667px] rounded-[32px] border-[8px] border-[#222]'
                            : 'w-full h-full rounded-[4px] border border-[#B7B1B1]/10'
                        }`}
                      >
                        <iframe
                          title="preview"
                          srcDoc={getRenderedContent()}
                          className="w-full h-full border-none custom-scrollbar"
                          sandbox="allow-same-origin"
                        />
                      </div>
                    ) : (
                      // Data Editor Panel
                      <div className="w-full h-full max-w-lg bg-[#131010] border border-[#B7B1B1]/20 rounded-[2px] flex flex-col shadow-xl">
                        <div className="p-4 border-b border-[#B7B1B1]/10 bg-[#0A0909]">
                          <h3 className="text-sm font-bold text-[#F2EDED] flex items-center gap-2">
                            <Terminal className="w-4 h-4 text-green-400" /> JSON Variables
                          </h3>
                          <p className="text-[10px] text-[#B7B1B1] mt-1">Modify values here to test dynamic interpolation.</p>
                        </div>
                        <div className="flex-1 overflow-y-auto p-4 custom-scrollbar space-y-4">
                          {Object.keys(testData).map((key) => (
                            <div key={key} className="group">
                              <label className="text-[10px] text-[#B7B1B1] font-mono block mb-1.5 flex justify-between">
                                {key}
                                <span className="text-[#B7B1B1]/30 hidden group-hover:block">{`{{ ${key} }}`}</span>
                              </label>
                              <input
                                type="text"
                                value={testData[key]}
                                onChange={(e) => setTestData(prev => ({...prev, [key]: e.target.value}))}
                                className="w-full bg-[#0A0909] border border-[#B7B1B1]/20 rounded-[2px] px-3 py-2 text-xs text-[#F2EDED] focus:border-[#F2EDED] outline-none font-mono transition-colors"
                              />
                            </div>
                          ))}
                          <div className="pt-4 border-t border-[#B7B1B1]/10 mt-4">
                            <button className="w-full py-2 border border-dashed border-[#B7B1B1]/30 rounded-[2px] text-[10px] text-[#B7B1B1] hover:text-[#F2EDED] hover:border-[#B7B1B1]/60 transition-colors">
                              + Add New Variable
                            </button>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
