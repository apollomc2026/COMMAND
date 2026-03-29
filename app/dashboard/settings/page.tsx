export default function SettingsPage() {
  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Organization Settings</h1>

      <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-6 space-y-6">
        <div>
          <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-4">General</h2>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-1">Organization Name</label>
              <input
                type="text"
                placeholder="Acme Corp"
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300"
              />
            </div>
            <div>
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-1">Admin Email</label>
              <input
                type="email"
                placeholder="admin@company.com"
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300"
              />
            </div>
          </div>
        </div>

        <div className="border-t border-slate-100 dark:border-slate-700 pt-6">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-4">Default Mode</h2>
          <div className="flex gap-4">
            <label className="flex items-center gap-3 bg-emerald-50 dark:bg-emerald-950 border border-emerald-200 dark:border-emerald-800 rounded-xl p-4 cursor-pointer flex-1">
              <input type="radio" name="mode" defaultChecked className="accent-emerald-600" />
              <div>
                <div className="text-sm font-bold text-emerald-800 dark:text-emerald-300">Sentinel Mode</div>
                <div className="text-xs text-emerald-700 dark:text-emerald-400">Privacy-first. Incidents only.</div>
              </div>
            </label>
            <label className="flex items-center gap-3 bg-blue-50 dark:bg-blue-950 border border-blue-200 dark:border-blue-800 rounded-xl p-4 cursor-pointer flex-1">
              <input type="radio" name="mode" className="accent-blue-600" />
              <div>
                <div className="text-sm font-bold text-blue-800 dark:text-blue-300">Audit Mode</div>
                <div className="text-xs text-blue-700 dark:text-blue-400">Full logging. Enterprise only.</div>
              </div>
            </label>
          </div>
        </div>

        <div className="border-t border-slate-100 dark:border-slate-700 pt-6">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-4">Notifications</h2>
          <div className="space-y-3">
            <label className="flex items-center justify-between">
              <span className="text-sm text-slate-700 dark:text-slate-300">Email on Tier 1 incidents</span>
              <input type="checkbox" defaultChecked className="accent-blue-600" />
            </label>
            <label className="flex items-center justify-between">
              <span className="text-sm text-slate-700 dark:text-slate-300">Email on Tier 2 incidents</span>
              <input type="checkbox" className="accent-blue-600" />
            </label>
            <label className="flex items-center justify-between">
              <span className="text-sm text-slate-700 dark:text-slate-300">Slack webhook integration</span>
              <input type="checkbox" className="accent-blue-600" />
            </label>
          </div>
        </div>

        <div className="border-t border-slate-100 dark:border-slate-700 pt-6">
          <button className="text-sm font-bold px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-colors">
            Save Settings
          </button>
        </div>
      </div>
    </div>
  );
}
