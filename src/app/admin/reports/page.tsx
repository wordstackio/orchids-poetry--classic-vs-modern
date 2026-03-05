"use client";

import { useUser } from "@/context/UserContext";
import { 
  ShieldAlert, 
  Trash2, 
  AlertCircle,
  CheckCircle2,
  Clock
} from "lucide-react";

export default function ReportsPage() {
    const { 
      reportedPoets, 
      ignoreReport, 
      terminateAccount, 
      sendWarning 
    } = useUser();

    const handleWarn = (poetId: string, poetName: string) => {
      const message = prompt(`Enter warning message for ${poetName}:`, "Please adhere to community guidelines.");
      if (message) {
        sendWarning(poetId, message);
        alert(`Warning sent to ${poetName}`);
      }
    };


  return (
    <div className="space-y-8 font-friendly">
      <div>
        <h2 className="text-3xl font-black text-black dark:text-white uppercase tracking-tighter mb-2">Community Reports</h2>
        <p className="text-gray-500 dark:text-zinc-500 text-sm font-medium italic leading-relaxed">
          Review and act on reports from the community.
        </p>
      </div>

      <div className="space-y-4">
        {reportedPoets.map((report, idx) => (
          <div key={`${report.poetId}-${idx}`} className="p-8 bg-white dark:bg-black border border-gray-100 dark:border-zinc-900 rounded-[32px] shadow-sm space-y-6">
            <div className="flex items-start justify-between">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 rounded-full bg-red-50 dark:bg-red-900/10 flex items-center justify-center border border-red-100/50 dark:border-red-900/20">
                  <ShieldAlert className="w-6 h-6 text-red-500" />
                </div>
                <div>
                  <p className="text-lg font-black uppercase tracking-tight text-black dark:text-white">{report.poetName}</p>
                  <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">ID: {report.poetId}</p>
                </div>
              </div>
              <div className="flex items-center space-x-2 text-[10px] font-black uppercase tracking-widest text-gray-300">
                <Clock className="w-3 h-3" />
                <span>{new Date(report.timestamp).toLocaleDateString()}</span>
              </div>
            </div>

            <div className="p-6 bg-gray-50 dark:bg-zinc-950 rounded-2xl border border-gray-100 dark:border-zinc-900">
              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 mb-2">Reason for Report</p>
              <p className="text-sm font-medium text-gray-700 dark:text-zinc-300 leading-relaxed italic">
                "{report.reason}"
              </p>
            </div>

            <div className="flex flex-wrap gap-3 pt-4">
              <button 
                onClick={() => handleWarn(report.poetId, report.poetName)}
                className="flex items-center space-x-2 px-6 py-3 bg-amber-50 dark:bg-amber-900/10 text-amber-600 dark:text-amber-400 border border-amber-100 dark:border-amber-900/20 rounded-full hover:bg-amber-100 transition-colors"
              >
                <AlertCircle className="w-4 h-4" />
                <span className="text-[11px] font-black uppercase tracking-widest">Send Warning</span>
              </button>
              
              <button 
                onClick={() => terminateAccount(report.poetId)}
                className="flex items-center space-x-2 px-6 py-3 bg-red-50 dark:bg-red-900/10 text-red-600 dark:text-red-400 border border-red-100 dark:border-red-900/20 rounded-full hover:bg-red-100 transition-colors"
              >
                <Trash2 className="w-4 h-4" />
                <span className="text-[11px] font-black uppercase tracking-widest">Terminate Account</span>
              </button>

              <button 
                onClick={() => ignoreReport(report.poetId)}
                className="flex items-center space-x-2 px-6 py-3 bg-gray-50 dark:bg-zinc-900 text-gray-500 border border-gray-100 dark:border-zinc-800 rounded-full hover:bg-gray-100 transition-colors ml-auto"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span className="text-[11px] font-black uppercase tracking-widest">Ignore Report</span>
              </button>
            </div>
          </div>
        ))}

        {reportedPoets.length === 0 && (
          <div className="py-32 text-center bg-gray-50 dark:bg-zinc-950 rounded-[40px] border border-dashed border-gray-200 dark:border-zinc-800">
            <CheckCircle2 className="w-16 h-16 text-gray-200 dark:text-zinc-800 mx-auto mb-6" />
            <h3 className="text-xl font-black text-gray-300 uppercase tracking-tighter mb-2">All Clear</h3>
            <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">
              There are no pending reports to review.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
