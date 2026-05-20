import React from 'react';
import { useLocation, Link } from 'react-router-dom';
import {
  Mail, Send, FileText, Users, Globe,
  FileJson, Settings, ChevronDown, Terminal,
  Activity
} from 'lucide-react';

const NavItem = ({ icon: Icon, label, to, active, count }) => (
  <Link
    to={to}
    className={`
      flex items-center justify-between px-3 py-2 mx-2 rounded-[2px] text-[13px] font-medium transition-all group relative select-none
      ${active
        ? 'text-[#F2EDED] bg-[#1A1818] border border-[#B7B1B1]/10 shadow-sm'
        : 'text-[#B7B1B1] hover:text-[#F2EDED] hover:bg-[#1A1818]/50 border border-transparent'
      }
    `}
  >
    <div className="flex items-center gap-3">
      <Icon className={`w-4 h-4 ${active ? 'text-[#F2EDED]' : 'text-[#B7B1B1] group-hover:text-[#F2EDED] transition-colors'}`} />
      <span>{label}</span>
    </div>
    {count && (
      <span className={`text-[10px] font-mono px-1.5 py-0.5 rounded-[2px] border ${
        active
          ? 'bg-[#131010] border-[#B7B1B1]/20 text-[#F2EDED]'
          : 'bg-[#131010] border-[#B7B1B1]/10 text-[#B7B1B1]/60'
      }`}>
        {count}
      </span>
    )}
  </Link>
);

export default function Sidebar({ isOpen, setIsOpen }) {
  const location = useLocation();

  // Helper to determine if a path is active
  const isActive = (path) => {
    if (path === '/dashboard' && location.pathname === '/') return true;
    return location.pathname.startsWith(path);
  };

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-[#000]/80 backdrop-blur-[2px] md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      <aside className={`
        fixed md:static inset-y-0 left-0 z-50
        w-[260px] bg-[#0A0909] border-r border-[#B7B1B1]/20
        flex flex-col justify-between transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
      `}>

        {/* Top Section */}
        <div className="flex flex-col pt-4">
          {/* Team Switcher */}
          <div className="px-4 mb-6">
            <button className="flex items-center justify-between w-full px-3 py-2 bg-[#131010] hover:bg-[#1A1818] border border-[#B7B1B1]/20 rounded-[2px] transition-colors group shadow-sm">
              <div className="flex items-center gap-3 overflow-hidden">
                <div className="w-5 h-5 bg-[#F2EDED] flex items-center justify-center rounded-[1px] shrink-0">
                  <div className="w-2.5 h-2.5 border-[2px] border-[#131010] rounded-full"></div>
                </div>
                <div className="flex flex-col items-start leading-none gap-1">
                  <span className="text-[12px] font-bold text-[#F2EDED] truncate font-mono tracking-tight">ESTIN_CORP</span>
                  <span className="text-[9px] text-[#B7B1B1] font-mono">Free Plan</span>
                </div>
              </div>
              <ChevronDown className="w-3 h-3 text-[#B7B1B1] group-hover:text-[#F2EDED]" />
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex flex-col gap-0.5">
            <NavItem
              icon={Mail}
              label="Emails"
              to="/dashboard"
              active={isActive('/dashboard')}
              count="128"
            />
            <NavItem
              icon={Send}
              label="Send"
              to="/send"
              active={isActive('/send')}
            />
            <NavItem
              icon={FileText}
              label="Templates"
              to="/templates"
              active={isActive('/templates')}
            />
            <NavItem
              icon={Users}
              label="Audience"
              to="/audience"
              active={isActive('/audience')}
            />

            <div className="my-2 h-px bg-[#B7B1B1]/10 mx-4" />

            <NavItem
              icon={Activity}
              label="Read"
              to="/read"
              active={isActive('/read')}
            />
            <NavItem
              icon={Globe}
              label="Accounts"
              to="/accounts"
              active={isActive('/accounts')}
            />
            <NavItem
              icon={Terminal}
              label="Logs"
              to="/logs"
              active={isActive('/logs')}
            />
            <NavItem
              icon={FileJson}
              label="API Keys"
              to="/api-keys"
              active={isActive('/api-keys')}
            />
            <NavItem
              icon={Settings}
              label="Settings"
              to="/settings"
              active={isActive('/settings')}
            />
          </nav>
        </div>

        {/* Bottom Section with Pattern */}
        <div className="relative p-4 border-t border-[#B7B1B1]/20 bg-[#131010] overflow-hidden">
          {/* Grid Pattern Background */}
          <div className="absolute inset-0 opacity-10 pointer-events-none"
               style={{ backgroundImage: 'linear-gradient(#B7B1B1 1px, transparent 1px), linear-gradient(to right, #B7B1B1 1px, transparent 1px)', backgroundSize: '16px 16px' }}>
          </div>

          <div className="relative z-10 flex flex-col gap-3">
            <div className="flex items-center justify-between text-[10px] font-mono text-[#B7B1B1]">
              <span>STATUS</span>
              <span className="text-green-500 flex items-center gap-1 font-bold">
                <Activity className="w-3 h-3" /> OPERATIONAL
              </span>
            </div>

            <button className="flex items-center gap-3 text-[13px] text-[#B7B1B1] hover:text-[#F2EDED] transition-colors w-full group">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#222] to-[#000] border border-[#B7B1B1]/30 flex items-center justify-center text-[10px] font-mono text-[#F2EDED] group-hover:border-[#F2EDED] transition-colors">
                AB
              </div>
              <div className="flex flex-col items-start leading-none gap-1">
                <span className="text-[#F2EDED] font-medium">Alex Bel</span>
                <span className="text-[10px] text-[#B7B1B1]/60">alex@estin.com</span>
              </div>
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
