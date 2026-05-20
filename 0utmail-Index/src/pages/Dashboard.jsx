import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import {
  Search, Filter, Download,
  ArrowRight, CheckCircle2, AlertTriangle, Clock, XCircle, MoreVertical,
  RefreshCw, MousePointer2
} from 'lucide-react';

// --- Visual Assets ---

const DotPattern = () => (
  <div className="fixed inset-0 z-0 h-full w-full pointer-events-none">
    <div className="absolute h-full w-full bg-[radial-gradient(#B7B1B1_1px,transparent_1px)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-[0.05]"></div>
  </div>
);

// A technical, abstract banner representing "Volume/Activity"
const ActivityBanner = () => (
  <div className="w-full h-48 rounded-[4px] border border-[#B7B1B1]/20 bg-[#0F0E0E] relative overflow-hidden mb-8 group">
    {/* Abstract Background Grid */}
    <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:16px_16px]"></div>

    <div className="absolute inset-0 flex items-end justify-between px-2 pb-0 opacity-40">
        {/* Generative Bars */}
        {Array.from({ length: 60 }).map((_, i) => {
            const height = Math.floor(Math.random() * 80) + 10 + '%';
            const delay = Math.random() * 2 + 's';
            return (
                <div
                    key={i}
                    className="w-1.5 bg-[#F2EDED] hover:bg-[#B7B1B1] transition-all duration-500 rounded-t-[1px]"
                    style={{ height, opacity: Math.random() * 0.5 + 0.2 }}
                ></div>
            )
        })}
    </div>

    {/* Content Overlay */}
    <div className="absolute top-6 left-6 z-10">
        <h2 className="text-xl font-bold text-[#F2EDED] tracking-tight mb-1">Email Volume</h2>
        <p className="text-xs text-[#B7B1B1] font-mono">Last 30 Days • 99.8% Success Rate</p>
    </div>

    {/* Highlight Stat */}
    <div className="absolute top-6 right-6 z-10 text-right">
        <div className="text-2xl font-bold text-[#F2EDED] font-mono tracking-tighter">48,291</div>
        <div className="text-[10px] text-green-400 font-mono flex items-center justify-end gap-1">
            <ArrowRight className="w-3 h-3 -rotate-45" /> +12.5%
        </div>
    </div>
  </div>
);

// --- Local Components ---

const StatusBadge = ({ status }) => {
  const config = {
    delivered: { color: "text-[#F2EDED]", bg: "bg-green-500/10", border: "border-green-500/20", icon: CheckCircle2 },
    bounced: { color: "text-[#F2EDED]", bg: "bg-red-500/10", border: "border-red-500/20", icon: XCircle },
    complaint: { color: "text-[#F2EDED]", bg: "bg-orange-500/10", border: "border-orange-500/20", icon: AlertTriangle },
    pending: { color: "text-[#B7B1B1]", bg: "bg-[#B7B1B1]/10", border: "border-[#B7B1B1]/20", icon: Clock },
  };

  const style = config[status] || config.pending;
  const Icon = style.icon;

  return (
    <span className={`inline-flex items-center gap-1.5 px-2 py-1 rounded-[2px] text-[10px] font-mono uppercase tracking-wide border ${style.bg} ${style.border} ${style.color}`}>
      <Icon className="w-3 h-3" />
      {status}
    </span>
  );
};

const EmailRow = ({ id, to, subject, status, time, method }) => (
  <tr className="group hover:bg-[#1A1818] transition-colors cursor-default border-b border-[#B7B1B1]/10 last:border-0">
    <td className="py-3 px-4">
        <div className="flex flex-col">
            <span className="text-sm font-bold text-[#F2EDED] font-mono tracking-tight">{to}</span>
            <span className="text-[10px] text-[#B7B1B1]/50 font-mono uppercase">{method}</span>
        </div>
    </td>
    <td className="py-3 px-4">
      <StatusBadge status={status} />
    </td>
    <td className="py-3 px-4">
        <span className="text-sm text-[#B7B1B1] truncate block max-w-[180px] sm:max-w-xs md:max-w-sm lg:max-w-md group-hover:text-[#F2EDED] transition-colors">
            {subject}
        </span>
    </td>
    <td className="py-3 px-4 text-xs text-[#B7B1B1] font-mono text-right tabular-nums">{time}</td>
    <td className="py-3 px-4 text-right">
      <button className="p-1 hover:bg-[#333] rounded-[2px] opacity-0 group-hover:opacity-100 transition-all text-[#B7B1B1]">
        <ArrowRight className="w-3.5 h-3.5" />
      </button>
    </td>
  </tr>
);

export default function Dashboard() {
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  const emails = [
    { id: 1, to: "alex@example.com", status: "delivered", subject: "Welcome to 0utmail Beta", time: "just now", method: "SMTP" },
    { id: 2, to: "billing@startup.io", status: "delivered", subject: "Your invoice #9921 is ready", time: "12m ago", method: "API" },
    { id: 3, to: "bounce-test@sink.dev", status: "bounced", subject: "Webhook verification test", time: "45m ago", method: "API" },
    { id: 4, to: "users@platform.net", status: "pending", subject: "Batch: Monthly Newsletter (1/500)", time: "1h ago", method: "BATCH" },
    { id: 5, to: "security@acme.corp", status: "delivered", subject: "New IP address detected", time: "2h ago", method: "API" },
    { id: 6, to: "spam@badactor.com", status: "complaint", subject: "Re: Partnership Opportunity", time: "5h ago", method: "SMTP" },
    { id: 7, to: "dev-team@internal.io", status: "delivered", subject: "[Alert] CPU usage > 90%", time: "1d ago", method: "API" },
  ];

  return (
    <div className="min-h-screen bg-[#131010] font-sans text-[#F2EDED] flex selection:bg-[#B7B1B1] selection:text-[#131010]">
      <DotPattern />

      <Sidebar isOpen={isMobileSidebarOpen} setIsOpen={setIsMobileSidebarOpen} />

      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden relative z-10">
        <Navbar onMenuClick={() => setIsMobileSidebarOpen(true)} />

        <main className="flex-1 overflow-y-auto custom-scrollbar">
          <div className="max-w-6xl mx-auto px-6 py-8 md:py-10">

            {/* The Visual Banner requested */}
            <ActivityBanner />

            {/* Header Area */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
              <div className="flex items-center gap-3">
                <h1 className="text-2xl font-bold tracking-tight text-[#F2EDED]">Emails</h1>
                <span className="px-2 py-0.5 rounded-full bg-[#1A1818] border border-[#B7B1B1]/20 text-[10px] text-[#B7B1B1] font-mono">Live</span>
              </div>
              <div className="flex items-center gap-3">
                <button className="h-8 w-8 flex items-center justify-center border border-[#B7B1B1]/20 rounded-[2px] text-[#B7B1B1] hover:bg-[#1A1818] hover:text-[#F2EDED] transition-colors">
                    <RefreshCw className="w-3.5 h-3.5" />
                </button>
                <div className="h-4 w-px bg-[#B7B1B1]/20"></div>
                <button className="h-8 px-3 border border-[#B7B1B1]/20 rounded-[2px] text-xs font-mono text-[#B7B1B1] hover:text-[#F2EDED] hover:bg-[#1A1818] transition-colors flex items-center gap-2">
                  <Filter className="w-3 h-3" />
                  Filter
                </button>
                <button className="h-8 px-4 bg-[#F2EDED] text-[#131010] rounded-[2px] text-xs font-bold hover:bg-[#B7B1B1] transition-colors flex items-center gap-2 shadow-[0_0_10px_-3px_#F2EDED]">
                  Send Email
                  <MousePointer2 className="w-3 h-3" />
                </button>
              </div>
            </div>

            {/* Search Toolbar */}
            <div className="flex flex-col md:flex-row gap-2 mb-4">
              <div className="relative flex-1 group">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Search className="h-3.5 w-3.5 text-[#B7B1B1]/50 group-focus-within:text-[#F2EDED]" />
                </div>
                <input
                  type="text"
                  className="block w-full h-9 pl-9 pr-3 bg-[#0A0909] border border-[#B7B1B1]/20 rounded-[2px] text-xs text-[#F2EDED] placeholder-[#B7B1B1]/40 focus:outline-none focus:border-[#B7B1B1]/60 focus:ring-1 focus:ring-[#B7B1B1]/60 transition-all font-mono"
                  placeholder="Search to, from, subject..."
                />
                <div className="absolute inset-y-0 right-0 pr-2 flex items-center pointer-events-none">
                    <kbd className="hidden sm:inline-flex items-center gap-1 px-1.5 py-0.5 text-[9px] font-mono font-medium text-[#B7B1B1]/50 bg-[#131010] border border-[#B7B1B1]/20 rounded-[2px]">
                        ⌘ K
                    </kbd>
                </div>
              </div>
              <div className="flex gap-2">
                <button className="h-9 px-3 bg-[#0A0909] border border-[#B7B1B1]/20 rounded-[2px] text-[#B7B1B1] hover:text-[#F2EDED] hover:border-[#B7B1B1]/50 transition-colors flex items-center justify-between min-w-[120px] text-xs font-mono">
                  <span>Last 24h</span>
                  <ChevronDown className="w-3 h-3 opacity-50" />
                </button>
                <button className="h-9 w-9 flex items-center justify-center bg-[#0A0909] border border-[#B7B1B1]/20 rounded-[2px] text-[#B7B1B1] hover:text-[#F2EDED] hover:border-[#B7B1B1]/50 transition-colors" title="Export CSV">
                  <Download className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Main Table */}
            <div className="bg-[#0A0909] border border-[#B7B1B1]/20 rounded-[2px] overflow-hidden shadow-sm relative">
              {/* Table Decoration Line */}
              <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#F2EDED]/20 to-transparent"></div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-[#B7B1B1]/20 bg-[#131010]">
                      <th className="py-3 px-4 text-[10px] font-mono uppercase tracking-wider text-[#B7B1B1] font-bold w-[30%]">To / Method</th>
                      <th className="py-3 px-4 text-[10px] font-mono uppercase tracking-wider text-[#B7B1B1] font-bold w-[15%]">Status</th>
                      <th className="py-3 px-4 text-[10px] font-mono uppercase tracking-wider text-[#B7B1B1] font-bold">Subject</th>
                      <th className="py-3 px-4 text-[10px] font-mono uppercase tracking-wider text-[#B7B1B1] font-bold text-right w-[15%]">Delivered</th>
                      <th className="py-3 px-4 w-[50px]"></th>
                    </tr>
                  </thead>
                  <tbody>
                    {emails.map((email) => (
                      <EmailRow key={email.id} {...email} />
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Pagination */}
              <div className="bg-[#131010] border-t border-[#B7B1B1]/20 px-4 py-2.5 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></div>
                    <span className="text-[10px] text-[#B7B1B1] font-mono">Real-time updates active</span>
                </div>
                <div className="flex gap-2">
                  <button className="px-3 py-1 bg-[#1A1818] border border-[#B7B1B1]/10 rounded-[2px] text-[10px] text-[#B7B1B1] hover:text-[#F2EDED] hover:border-[#B7B1B1]/30 transition-colors disabled:opacity-30 font-mono">Previous</button>
                  <button className="px-3 py-1 bg-[#1A1818] border border-[#B7B1B1]/10 rounded-[2px] text-[10px] text-[#B7B1B1] hover:text-[#F2EDED] hover:border-[#B7B1B1]/30 transition-colors font-mono">Next</button>
                </div>
              </div>
            </div>

          </div>
        </main>
      </div>
    </div>
  );
}

function ChevronDown({ className }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="m6 9 6 6 6-6"/>
    </svg>
  );
}
