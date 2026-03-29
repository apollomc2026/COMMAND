import { PolicyEditor } from '@/components/PolicyEditor';

export default function PolicyPage() {
  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Policy Manager</h1>
        <p className="text-sm text-slate-500 mt-1">
          Configure threat detection rules that apply across all machines in your organization.
        </p>
      </div>

      <div className="bg-amber-50 dark:bg-amber-950 border border-amber-200 dark:border-amber-800 rounded-xl p-4">
        <div className="flex items-start gap-3">
          <span className="text-amber-600 text-lg">!</span>
          <div>
            <div className="text-sm font-bold text-amber-800 dark:text-amber-300">
              Tier 1 rules cannot be disabled
            </div>
            <div className="text-xs text-amber-700 dark:text-amber-400 mt-0.5">
              Critical threat patterns (system destruction, credential theft, malware indicators)
              are always enforced regardless of organization policy. Tier 2 rules can be customized.
            </div>
          </div>
        </div>
      </div>

      <PolicyEditor />

      <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-6">
        <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-4">Threat Intelligence Feed</h2>
        <p className="text-sm text-slate-500 mb-4">
          Push new detection patterns to all machines without reinstalling the agent.
        </p>
        <div className="flex items-center gap-3">
          <button className="text-xs font-bold px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-colors">
            Import External Feed
          </button>
          <button className="text-xs font-bold px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">
            Add Custom Pattern
          </button>
        </div>
      </div>
    </div>
  );
}
