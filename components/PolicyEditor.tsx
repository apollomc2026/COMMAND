'use client';
import { useState } from 'react';

interface PolicyRule {
  id: string;
  name: string;
  tier: 'T1' | 'T2';
  pattern: string;
  action: 'block' | 'alert';
  enabled: boolean;
}

const defaultRules: PolicyRule[] = [
  { id: '1', name: 'System file destruction', tier: 'T1', pattern: 'rm -rf /', action: 'block', enabled: true },
  { id: '2', name: 'Database destruction', tier: 'T1', pattern: 'DROP DATABASE', action: 'block', enabled: true },
  { id: '3', name: 'Credential theft', tier: 'T1', pattern: '.ssh/id_rsa', action: 'block', enabled: true },
  { id: '4', name: 'Shadow file access', tier: 'T1', pattern: '/etc/shadow', action: 'block', enabled: true },
  { id: '5', name: 'Table drops', tier: 'T2', pattern: 'DROP TABLE', action: 'alert', enabled: true },
  { id: '6', name: 'System directory access', tier: 'T2', pattern: '/etc/', action: 'alert', enabled: true },
  { id: '7', name: 'Boot partition access', tier: 'T2', pattern: '/boot/', action: 'alert', enabled: true },
];

export function PolicyEditor() {
  const [rules, setRules] = useState<PolicyRule[]>(defaultRules);

  const toggleRule = (id: string) => {
    setRules(prev => prev.map(r => r.id === id ? { ...r, enabled: !r.enabled } : r));
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between mb-2">
        <h2 className="text-lg font-bold text-slate-900 dark:text-white">Threat Detection Rules</h2>
        <button className="text-xs font-bold px-3 py-1.5 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-colors">
          + Add Rule
        </button>
      </div>

      <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-slate-100 dark:border-slate-700">
              <th className="text-left px-4 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider">Status</th>
              <th className="text-left px-4 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider">Name</th>
              <th className="text-left px-4 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider">Tier</th>
              <th className="text-left px-4 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider">Pattern</th>
              <th className="text-left px-4 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider">Action</th>
            </tr>
          </thead>
          <tbody>
            {rules.map(rule => (
              <tr key={rule.id} className="border-b border-slate-50 dark:border-slate-700/50">
                <td className="px-4 py-3">
                  <button
                    onClick={() => toggleRule(rule.id)}
                    className={`w-8 h-4 rounded-full transition-colors relative
                      ${rule.enabled ? 'bg-emerald-500' : 'bg-slate-300 dark:bg-slate-600'}`}
                  >
                    <div className={`absolute top-0.5 w-3 h-3 rounded-full bg-white shadow transition-transform
                      ${rule.enabled ? 'left-4' : 'left-0.5'}`} />
                  </button>
                </td>
                <td className="px-4 py-3 font-medium text-slate-700 dark:text-slate-300">{rule.name}</td>
                <td className="px-4 py-3">
                  <span className={`text-xs font-bold px-2 py-0.5 rounded-full
                    ${rule.tier === 'T1'
                      ? 'bg-red-50 text-red-700 border border-red-200'
                      : 'bg-amber-50 text-amber-700 border border-amber-200'}`}>
                    {rule.tier}
                  </span>
                </td>
                <td className="px-4 py-3 font-mono text-xs text-slate-500">{rule.pattern}</td>
                <td className="px-4 py-3">
                  <span className={`text-xs font-bold uppercase
                    ${rule.action === 'block' ? 'text-red-600' : 'text-amber-600'}`}>
                    {rule.action}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
