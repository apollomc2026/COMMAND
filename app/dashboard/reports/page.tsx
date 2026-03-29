import { ReportExport } from '@/components/ReportExport';

export default function ReportsPage() {
  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Compliance Reports</h1>

      <div className="grid grid-cols-2 gap-6">
        <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-6">
          <div className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-2">SOC 2 Type II</div>
          <div className="text-slate-900 dark:text-white font-semibold mb-1">Audit Event Log</div>
          <div className="text-sm text-slate-500 mb-4">Immutable record of all AI operations with hardware fingerprints.</div>
          <ReportExport type="soc2" />
        </div>

        <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-6">
          <div className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-2">HIPAA</div>
          <div className="text-slate-900 dark:text-white font-semibold mb-1">Access Audit Log</div>
          <div className="text-sm text-slate-500 mb-4">Who accessed what data, on which hardware, at what time.</div>
          <ReportExport type="hipaa" />
        </div>

        <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-6">
          <div className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-2">FedRAMP</div>
          <div className="text-slate-900 dark:text-white font-semibold mb-1">Continuous Monitoring</div>
          <div className="text-sm text-slate-500 mb-4">Hardware attestation status + incident summary for FedRAMP auditors.</div>
          <ReportExport type="fedramp" />
        </div>

        <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-6">
          <div className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-2">Custom</div>
          <div className="text-slate-900 dark:text-white font-semibold mb-1">Incident Summary</div>
          <div className="text-sm text-slate-500 mb-4">Export all incidents for a custom date range as CSV or PDF.</div>
          <ReportExport type="incidents" />
        </div>
      </div>
    </div>
  );
}
