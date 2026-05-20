import React from 'react';
import { useLocation } from 'react-router-dom';
import { Menu, Command, Slash } from 'lucide-react';

export default function Navbar({ onMenuClick }) {
  const location = useLocation();

  // Helper to format the current path into a readable title
  const getPageTitle = (path) => {
    switch (path) {
      case '/dashboard': return 'Emails';
      case '/send': return 'Send Broadcast';
      case '/templates': return 'Templates';
      case '/audience': return 'Audience';
      case '/metrics': return 'Metrics';
      case '/logs': return 'System Logs';
      case '/api-keys': return 'API Keys';
      case '/settings': return 'Settings';
      default:
        // Fallback: remove slash, capitalize first letter, replace dashes
        const clean = path.replace('/', '');
        return clean ? clean.charAt(0).toUpperCase() + clean.slice(1).replace('-', ' ') : 'Dashboard';
    }
  };

  const pageTitle = getPageTitle(location.pathname);

  return (
    <header className="h-[60px] border-b border-[#B7B1B1]/20 bg-[#131010]/80 backdrop-blur-md flex items-center justify-between px-6 sticky top-0 z-30">
      {/* Left: Mobile Menu & Breadcrumbs */}
      <div className="flex items-center gap-4">
        <button
          onClick={onMenuClick}
          className="md:hidden text-[#B7B1B1] hover:text-[#F2EDED] p-1 border border-[#B7B1B1]/20 rounded-[2px]"
        >
          <Menu className="w-4 h-4" />
        </button>

        <div className="flex items-center gap-2 text-sm">
          <div className="w-5 h-5 bg-[#222] border border-[#B7B1B1]/20 flex items-center justify-center rounded-[2px]">
            <Command className="w-3 h-3 text-[#B7B1B1]" />
          </div>
          <span className="text-[#B7B1B1] font-mono hidden sm:inline">estin_corp</span>
          <Slash className="w-3 h-3 text-[#B7B1B1]/30 -rotate-12 hidden sm:block" />
          <span className="text-[#F2EDED] font-bold tracking-tight">{pageTitle}</span>
        </div>
      </div>

      {/* Right: Actions */}
      <div className="flex items-center gap-4">
        <button className="hidden md:flex h-8 px-3 items-center gap-2 border border-[#B7B1B1]/20 rounded-[2px] bg-[#0A0909] text-[#B7B1B1] text-xs hover:bg-[#1A1818] hover:text-[#F2EDED] hover:border-[#B7B1B1]/40 transition-all shadow-sm">
          Feedback
          <div className="h-full w-px bg-[#B7B1B1]/10 mx-1"></div>
          <span className="font-mono text-[10px] opacity-50">F</span>
        </button>

        <div className="flex gap-4 text-xs font-medium">
          <a href="#" className="text-[#B7B1B1] hover:text-[#F2EDED] transition-colors">Help</a>
          <a href="#" className="text-[#B7B1B1] hover:text-[#F2EDED] transition-colors">Docs</a>
        </div>
      </div>
    </header>
  );
}
