import React from 'react';
import {
  Github, Globe, Server, Layout, Shield, Book,
  Terminal, Database, Command, Folder, FileCode,
  GitBranch, Cpu, Wifi, ExternalLink
} from 'lucide-react';

// --- Theme Background ---
const DotPattern = () => {
  return (
    <div className="fixed inset-0 z-[-1] h-full w-full bg-[#131010] pointer-events-none">
      <div className="absolute h-full w-full bg-[radial-gradient(#B7B1B1_1px,transparent_1px)] [background-size:20px_20px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-20"></div>
    </div>
  );
};

// --- Index Components ---

const StatusIndicator = ({ status }) => {
  const isLive = status === 'live';
  return (
    <div className="flex items-center gap-2">
      <div className="relative flex h-2 w-2">
        {isLive && <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>}
        <span className={`relative inline-flex rounded-full h-2 w-2 ${isLive ? 'bg-emerald-500' : 'bg-amber-500'}`}></span>
      </div>
      <span className={`text-[10px] font-mono uppercase ${isLive ? 'text-emerald-500' : 'text-amber-500'}`}>
        {isLive ? 'ONLINE' : 'DEV'}
      </span>
    </div>
  );
};

const DirectoryRow = ({ id, name, type, icon: Icon, live, repo, status, lastUpdate, description }) => (
  <div className="group grid grid-cols-12 items-center py-3 border-b border-[#B7B1B1]/10 hover:bg-[#F2EDED]/5 transition-colors px-4">

    {/* ID Column */}
    <div className="col-span-1 hidden md:block">
      <span className="font-mono text-xs text-[#B7B1B1]/40">{id}</span>
    </div>

    {/* Name Column */}
    <div className="col-span-6 md:col-span-4 flex items-center gap-3">
      <Icon className="w-4 h-4 text-[#B7B1B1] group-hover:text-[#F2EDED] transition-colors" />
      <span className="font-bold text-sm text-[#F2EDED]">{name}</span>
      <span className="hidden sm:inline text-[10px] text-[#B7B1B1] ml-2">{description}</span>
    </div>


    {/* Type/Meta Column */}
    <div className="col-span-2 hidden md:flex items-center">
      <span className="font-mono text-[10px] text-[#B7B1B1] border border-[#B7B1B1]/20 px-1.5 py-0.5 rounded-sm uppercase">
        {type}
      </span>
    </div>

    {/* Status Column */}
    <div className="col-span-2 hidden md:flex">
      <StatusIndicator status={status} />
    </div>

    {/* Actions Column */}
    <div className="col-span-6 md:col-span-3 flex justify-end items-center gap-4">
      <a
        href={live}
        target="_blank"
        rel="noreferrer"
        className="flex items-center gap-1.5 text-xs font-mono text-[#B7B1B1] hover:text-[#F2EDED] hover:underline decoration-[#B7B1B1]/50 underline-offset-4 transition-all"
      >
        <Globe className="w-3 h-3" />
        <span className="hidden sm:inline">[ LIVE ]</span>
      </a>

      <a
        href={repo}
        target="_blank"
        rel="noreferrer"
        className="flex items-center gap-1.5 text-xs font-mono text-[#B7B1B1] hover:text-[#F2EDED] hover:underline decoration-[#B7B1B1]/50 underline-offset-4 transition-all"
      >
        <Github className="w-3 h-3" />
        <span className="hidden sm:inline">[ REPO ]</span>
      </a>
    </div>
  </div>
);

// --- Main Index Page ---

export default function DevIndex() {

  const directories = [
    {
      id: "01",
      name: "0utmailcore",
      type: "NPM Package",
      icon: Folder,
      description: "The official 0utmail API client for Node.js",
      status: "live",
      live: "https://www.npmjs.com/package/0utmailcore",
      repo: "https://www.npmjs.com/package/0utmailcore?activeTab=code",
      lastUpdate: "2h ago"
    },
    {
      id: "02",
      name: "0utmailauth",
      type: "CLI Tool",
      icon: Folder,
      description: "A CLI tool to generate Gmail OAuth credentials for 0utmail.",
      status: "live",
      live: "https://www.npmjs.com/package/0utmailauth",
      repo: "https://www.npmjs.com/package/0utmailauth?activeTab=code",
      lastUpdate: "15m ago"
    },
    {
      id: "03",
      name: "Landing Page",
      type: "Web App",
      icon: Server,
      description: "The official 0utmail landing page.",
      status: "live",
      live: "https://0utmail.me/",
      repo: "https://github.com/Untitled-Master/Outmail",
      lastUpdate: "1d ago"
    },
    {
      id: "04",
      name: "Docs Site",
      type: "Documentation",
      icon: Book,
      description: "The official 0utmail documentation site.",
      status: "live",
      live: "https://docs.outmail.dev",
      repo: "https://github.com/Untitled-Master/docs0utmail-js",
      lastUpdate: "4d ago"
    },
    {
      id: "05",
      name: "Dev Path",
      type: "Website",
      icon: Layout,
      description: "A curated directory of all 0utmail projects and resources.",
      status: "live",
      live: "https://dev.0utmail.me/",
      repo: "https://github.com/Untitled-Master/devPath0utmail",
      lastUpdate: "1w ago"
    }
  ];

  return (
    <div className="min-h-screen font-sans text-[#F2EDED] bg-[#131010] selection:bg-[#B7B1B1] selection:text-[#131010]">
      <DotPattern />

      <div className="max-w-5xl mx-auto flex flex-col min-h-screen border-x border-[#B7B1B1]/20 bg-[#131010] shadow-2xl shadow-black">

        {/* Terminal Header */}
        <div className="bg-[#131010] border-b border-[#B7B1B1]/20 p-4 flex items-center justify-between sticky top-0 z-50">
           <div className="flex items-center gap-2">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-[#B7B1B1]/20"></div>
                <div className="w-3 h-3 rounded-full bg-[#B7B1B1]/20"></div>
                <div className="w-3 h-3 rounded-full bg-[#B7B1B1]/20"></div>
              </div>
              <div className="h-4 w-px bg-[#B7B1B1]/20 mx-2"></div>
              <span className="font-mono text-xs text-[#B7B1B1]">usr/estin/outmail-project/index</span>
           </div>
           <div className="flex items-center gap-2">
             <Wifi className="w-3 h-3 text-emerald-500" />
             <span className="font-mono text-[10px] text-[#B7B1B1]">CONNECTED</span>
           </div>
        </div>

        {/* Branding Area */}
        <div className="p-8 pb-4">
          <h1 className="text-2xl font-bold flex items-center gap-3 mb-2">
            <Terminal className="w-6 h-6 text-[#F2EDED]" />
            0utmail<span className="text-[#B7B1B1]">Index</span>
          </h1>
          <p className="font-mono text-xs text-[#B7B1B1] ml-9 opacity-70">
            Root directory for all project microservices and repositories.
          </p>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 px-8 mb-8">
            <div className="border border-[#B7B1B1]/10 p-3 bg-[#F2EDED]/5">
                <span className="block text-[10px] font-mono text-[#B7B1B1] mb-1">TOTAL REPOS</span>
                <span className="text-xl font-bold font-mono">06</span>
            </div>
            <div className="border border-[#B7B1B1]/10 p-3 bg-[#F2EDED]/5">
                <span className="block text-[10px] font-mono text-[#B7B1B1] mb-1">SYSTEM HEALTH</span>
                <span className="text-xl font-bold font-mono text-emerald-500">98%</span>
            </div>
            <div className="border border-[#B7B1B1]/10 p-3 bg-[#F2EDED]/5">
                <span className="block text-[10px] font-mono text-[#B7B1B1] mb-1">DEPLOYMENTS</span>
                <span className="text-xl font-bold font-mono">Vercel</span>
            </div>
            <div className="border border-[#B7B1B1]/10 p-3 bg-[#F2EDED]/5">
                <span className="block text-[10px] font-mono text-[#B7B1B1] mb-1">DATABASE</span>
                <span className="text-xl font-bold font-mono">Firebase</span>
            </div>
        </div>

        {/* Directory Listing Header */}
        <div className="px-4">
            <div className="grid grid-cols-12 px-4 py-2 border-y border-[#B7B1B1]/20 bg-[#F2EDED]/5 font-mono text-[10px] text-[#B7B1B1] tracking-wider">
                <div className="col-span-1 hidden md:block">ID</div>
                <div className="col-span-6 md:col-span-4">RESOURCE NAME</div>
                <div className="col-span-2 hidden md:block">TYPE</div>
                <div className="col-span-2 hidden md:block">STATUS</div>
                <div className="col-span-6 md:col-span-3 text-right">DIRECT LINKS</div>
            </div>
        </div>

        {/* The Index Rows */}
        <div className="flex-grow">
          {directories.map((dir) => (
            <DirectoryRow key={dir.id} {...dir} />
          ))}

          {/* Empty Rows Filler for aesthetic */}
          {[...Array(3)].map((_, i) => (
            <div key={i} className="grid grid-cols-12 py-3 border-b border-[#B7B1B1]/5 px-4 opacity-30 pointer-events-none">
                 <div className="col-span-1 hidden md:block font-mono text-xs">--</div>
                 <div className="col-span-4 hidden md:block font-mono text-xs">----------------</div>
            </div>
          ))}
        </div>

        {/* Footer Info */}
        <div className="p-4 border-t border-[#B7B1B1]/20 mt-auto bg-[#131010]">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 text-[10px] font-mono text-[#B7B1B1]">
                <div className="flex items-center gap-4">
                    <span className="flex items-center gap-1"><GitBranch className="w-3 h-3" /> main</span>
                    <span className="flex items-center gap-1"><Cpu className="w-3 h-3" /> v2.4.0</span>
                    <span className="flex items-center gap-1"><Database className="w-3 h-3" /> us-central1</span>
                </div>
                <div className="flex gap-4">
                    <span>LAST SYNC: FEB 14, 2026</span>
                    <span className="text-[#F2EDED]">ESTIN LABS</span>
                </div>
            </div>
        </div>

      </div>
    </div>
  );
}
