import { useState } from "react";
import { Upload } from "lucide-react";

export default function BgStatsImportCard() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/70 backdrop-blur">
      <div className="border-b border-slate-800 p-5">
        <div className="flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-purple-600 to-fuchsia-600 text-xs font-bold text-white shadow-lg shadow-purple-500/20">
            BGStats
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white">BGStats Import</h3>
            <p className="mt-1 text-sm text-slate-400">
              Import your BGStats data into XPBRO.
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-4 p-5">
        <label
          htmlFor="bgstats-import-file"
          className="block text-sm font-medium text-slate-300"
        >
          BGStats export file
        </label>
        <input
          id="bgstats-import-file"
          type="file"
          onChange={(event) =>
            setSelectedFile(event.currentTarget.files?.[0] ?? null)
          }
          aria-describedby="bgstats-import-status"
          className="block w-full text-sm text-slate-400 file:mr-4 file:rounded-lg file:border-0 file:bg-slate-800 file:px-4 file:py-2 file:text-sm file:font-medium file:text-slate-200 hover:file:bg-slate-700"
        />
        {selectedFile && (
          <p className="break-all text-xs text-slate-400">
            Selected: {selectedFile.name}
          </p>
        )}
        <button
          type="button"
          disabled
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-purple-600 px-4 py-2.5 text-sm font-medium text-white opacity-50 disabled:cursor-not-allowed"
        >
          <Upload size={16} />
          Import
        </button>
        <p
          id="bgstats-import-status"
          className="text-xs text-slate-500"
          role="status"
        >
          Import is unavailable until backend support is implemented.
        </p>
      </div>
    </div>
  );
}
