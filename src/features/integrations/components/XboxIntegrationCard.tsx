import { useEffect, useRef, useState } from "react";
import { isAxiosError } from "axios";
import {
  AlertCircle,
  CheckCircle2,
  Gamepad2,
  Info,
  Link2,
  Loader2,
} from "lucide-react";

type Props = {
  initialGamertag?: string;
  initialConnected?: boolean;
  onConnect: () => Promise<void>;
};

export default function XboxIntegrationCard({
  initialGamertag = "",
  initialConnected = false,
  onConnect,
}: Props) {
  const [isConnecting, setIsConnecting] = useState(false);
  const [error, setError] = useState("");
  const [showGamertagHelp, setShowGamertagHelp] = useState(false);
  const gamertagHelpRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!showGamertagHelp) {
      return;
    }

    const handleOutsidePointerDown = (event: PointerEvent) => {
      if (
        event.target instanceof Node &&
        !gamertagHelpRef.current?.contains(event.target)
      ) {
        setShowGamertagHelp(false);
      }
    };

    document.addEventListener("pointerdown", handleOutsidePointerDown);

    return () => {
      document.removeEventListener("pointerdown", handleOutsidePointerDown);
    };
  }, [showGamertagHelp]);

  const handleConnect = async () => {
    try {
      setError("");
      setIsConnecting(true);
      await onConnect();
    } catch (connectError) {
      setError(
        isAxiosError(connectError) && connectError.response?.status === 503
          ? "Xbox account linking is not configured on the server yet."
          : "Could not start Xbox account connection.",
      );
      setIsConnecting(false);
    }
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/70 backdrop-blur">
      <div className="border-b border-slate-800 p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-600 to-green-700 shadow-lg shadow-emerald-500/20">
              <Gamepad2 size={24} className="text-white" />
            </div>

            <div>
              <h3 className="text-lg font-semibold text-white">Xbox</h3>
              <p className="mt-1 text-sm text-slate-400">
                Connect your Xbox account to verify your Gamertag.
              </p>
            </div>
          </div>

          <div
            className={
              initialConnected
                ? "rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-400"
                : "rounded-full border border-amber-500/20 bg-amber-500/10 px-3 py-1 text-xs font-semibold text-amber-300"
            }
          >
            {initialConnected
              ? "Connected"
              : initialGamertag
                ? "Needs Verification"
                : "Not Connected"}
          </div>
        </div>
      </div>

      <div className="p-6">
        <div
          ref={gamertagHelpRef}
          className="relative mb-2 flex items-center gap-2"
        >
          <span className="text-sm font-medium text-slate-300">
            Xbox Gamertag
          </span>
          <button
            type="button"
            aria-label={
              showGamertagHelp
                ? "Hide Xbox Gamertag help"
                : "What is an Xbox Gamertag"
            }
            aria-expanded={showGamertagHelp}
            aria-controls="xbox-gamertag-help-popover"
            onClick={() => setShowGamertagHelp((visible) => !visible)}
            className="rounded-full text-slate-400 transition hover:text-emerald-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
          >
            <Info size={15} aria-hidden="true" />
          </button>
          {showGamertagHelp && (
            <div
              id="xbox-gamertag-help-popover"
              role="note"
              className="absolute left-0 top-full z-10 mt-2 w-72 max-w-full rounded-xl border border-slate-700 bg-slate-900 p-3 text-xs leading-relaxed text-slate-300 shadow-xl"
            >
              Connect your Xbox account to verify its current Gamertag and
              securely resolve its XUID. This does not change how you sign in
              to XPBRO.
            </div>
          )}
        </div>

        <div
          id="xbox-gamertag"
          className="w-full rounded-xl border border-slate-700 bg-slate-950/50 px-4 py-3 text-white"
          aria-live="polite"
        >
          {initialGamertag || "Not connected"}
        </div>
        {initialConnected && (
          <div className="mt-2 flex items-center gap-1.5 text-xs text-emerald-400">
            <CheckCircle2 size={14} />
            Gamertag verified with Xbox
          </div>
        )}

        <div className="mt-4 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={handleConnect}
            disabled={isConnecting}
            className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-600 to-green-700 px-5 py-2.5 text-sm font-medium text-white shadow-lg shadow-emerald-500/20 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40"
          >
            {isConnecting ? (
              <>
                <Loader2 size={16} className="animate-spin" />
                Connecting...
              </>
            ) : (
              <>
                <Link2 size={16} />
                {initialConnected
                  ? "Refresh Xbox Account"
                  : "Connect Xbox Account"}
              </>
            )}
          </button>
        </div>

        {error && (
          <div
            role="alert"
            className="mt-4 flex items-center gap-2 rounded-xl border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-400"
          >
            <AlertCircle size={18} />
            {error}
          </div>
        )}
      </div>
    </div>
  );
}
