'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Monitor, AlertTriangle, Server, Shield, BarChart3, Settings } from 'lucide-react';

const nav = [
  { href: '/dashboard',           label: 'Fleet',     icon: Monitor },
  { href: '/dashboard/incidents', label: 'Incidents', icon: AlertTriangle },
  { href: '/dashboard/machines',  label: 'Machines',  icon: Server },
  { href: '/dashboard/policy',    label: 'Policy',    icon: Shield },
  { href: '/dashboard/reports',   label: 'Reports',   icon: BarChart3 },
  { href: '/dashboard/settings',  label: 'Settings',  icon: Settings },
];

export function Sidebar() {
  const path = usePathname();
  return (
    <aside className="w-56 bg-slate-900 text-white min-h-screen flex flex-col">
      <div className="p-5 border-b border-slate-700">
        <div className="font-mono font-bold text-white tracking-widest text-sm">HABI</div>
        <div className="text-xs text-slate-400 mt-0.5">Command Center</div>
      </div>
      <nav className="flex-1 p-3">
        {nav.map(item => {
          const Icon = item.icon;
          return (
            <Link key={item.href} href={item.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium mb-1 transition-colors
                ${path === item.href
                  ? 'bg-blue-600 text-white'
                  : 'text-slate-300 hover:bg-slate-800 hover:text-white'}`}>
              <Icon size={16} />
              {item.label}
            </Link>
          );
        })}
      </nav>
      <div className="p-4 border-t border-slate-700">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-xs text-slate-400 font-mono">SENTINEL MODE</span>
        </div>
        <div className="text-xs text-slate-500 mt-1 font-mono">imhabi.com</div>
      </div>
    </aside>
  );
}
