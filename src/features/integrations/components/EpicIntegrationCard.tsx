import { Gamepad2, Info, Library, Link2, RefreshCw } from "lucide-react";

export default function EpicIntegrationCard() {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/70 backdrop-blur">
      <div className="border-b border-slate-800 p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-slate-500 to-slate-700 shadow-lg shadow-slate-500/20">
              <Gamepad2 size={24} className="text-white" />
            </div>

            <div>
              <h3 className="text-lg font-semibold text-white">Epic Games</h3>
              <p className="mt-1 text-sm text-slate-400">
                Connect and sync your Epic Games library.
              </p>
            </div>
          </div>

          <div className="rounded-full border border-slate-700 bg-slate-800/80 px-3 py-1 text-xs font-semibold text-slate-400">
            Not Configured
          </div>
        </div>
      </div>

      <div className="grid gap-3 border-b border-slate-800 p-4 md:grid-cols-3">
        <div className="rounded-xl border border-slate-800 bg-slate-950/50 p-3">
          <div className="flex items-center gap-2 text-slate-400">
            <Library size={14} />
            <span className="text-xs uppercase tracking-wider">Epic Library</span>
          </div>
          <div className="mt-1.5 text-xl font-bold text-white">-</div>
          <div className="text-xs text-slate-500">Profile unavailable</div>
        </div>

        <div className="rounded-xl border border-slate-800 bg-slate-950/50 p-3">
          <div className="flex items-center gap-2 text-slate-400">
            <Gamepad2 size={14} />
            <span className="text-xs uppercase tracking-wider">XPBRO Library</span>
          </div>
          <div className="mt-1.5 text-xl font-bold text-white">-</div>
          <div className="text-xs text-slate-500">Sync unavailable</div>
        </div>

        <div className="rounded-xl border border-slate-800 bg-slate-950/50 p-3">
          <div className="flex items-center gap-2 text-slate-400">
            <RefreshCw size={14} />
            <span className="text-xs uppercase tracking-wider">Sync Status</span>
          </div>
          <div className="mt-1.5 text-base font-semibold text-slate-300">
            Unavailable
          </div>
          <div className="text-xs text-slate-500">
            Backend support is not implemented.
          </div>
        </div>
      </div>

      <div className="p-6">
        <div className="mb-2 flex items-center gap-2">
          <label htmlFor="epic-account" className="text-sm font-medium text-slate-300">
            Epic Account
          </label>
          <span
            aria-label="Epic Games integration requires backend support"
            title="Epic Games integration requires backend support"
            className="text-slate-500"
          >
            <Info size={15} aria-hidden="true" />
          </span>
        </div>

        <input
          id="epic-account"
          type="text"
          value=""
          disabled
          placeholder="Account unavailable"
          className="w-full cursor-not-allowed rounded-xl border border-slate-700 bg-slate-950/50 px-4 py-3 text-white placeholder:text-slate-500"
        />

        <div className="mt-4 flex flex-wrap gap-3">
          <button
            type="button"
            disabled
            className="flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-800/50 px-5 py-2.5 text-sm font-medium text-slate-500"
          >
            <Link2 size={16} />
            Test Connection
          </button>
          <button
            type="button"
            disabled
            className="flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-800/50 px-5 py-2.5 text-sm font-medium text-slate-500"
          >
            <RefreshCw size={16} />
            Sync Library
          </button>
        </div>

        <div
          role="note"
          className="mt-6 flex items-start gap-2 rounded-xl border border-amber-500/20 bg-amber-500/10 p-3 text-sm text-amber-300"
        >
          <Info size={18} className="mt-0.5 shrink-0" />
          Epic Games profile and library integration will be available after the
          backend authentication and synchronization endpoints are implemented.
        </div>
      </div>
    </div>
  );
}
