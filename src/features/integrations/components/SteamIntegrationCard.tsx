import { useMemo, useState } from "react";
import { isAxiosError } from "axios";
import {
  AlertCircle,
  CheckCircle2,
  Clock3,
  Gamepad2,
  Library,
  Link2,
  Loader2,
  RefreshCw,
  XCircle,
} from "lucide-react";

import type {
  SyncSteamLibraryResponse,
  TestSteamConnectionResponse,
} from "@/features/integrations/api/SteamApi";

type Props = {
  initialSteamId?: string;
  initialConnected?: boolean;
  initialConnection: TestSteamConnectionResponse;
  lastSyncAt?: string | null;
  onConnect: () => Promise<void>;
  onTestConnection: () => Promise<TestSteamConnectionResponse>;
  onSyncLibrary: () => Promise<SyncSteamLibraryResponse>;
};

export default function SteamIntegrationCard({
  initialSteamId = "",
  initialConnected = false,
  initialConnection,
  lastSyncAt = null,
  onConnect,
  onTestConnection,
  onSyncLibrary,
}: Props) {
  const [isConnecting, setIsConnecting] = useState(false);
  const [isTesting, setIsTesting] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);
  const [error, setError] = useState("");
  const connection = initialConnection;

  const lastSyncLabel = useMemo(
    () => (lastSyncAt ? new Date(lastSyncAt).toLocaleString() : "Never"),
    [lastSyncAt],
  );
  const gameCountsMatch =
    connection.success &&
    connection.gamesCount === connection.importedGamesCount;
  const syncStatus = isSyncing
    ? {
        label: "Syncing...",
        description: "Your library is being updated.",
        className: "text-slate-300",
      }
    : !initialConnected
      ? {
          label: "Not connected",
          description: "Connect Steam to check your library.",
          className: "text-slate-300",
        }
      : !connection.success
        ? {
            label: "Library unavailable",
            description: "The Steam library may be private or unavailable.",
            className: "text-amber-400",
          }
        : !lastSyncAt
          ? {
              label: "Never synced",
              description: "No successful sync recorded.",
              className: "text-slate-300",
            }
          : gameCountsMatch
            ? {
                label: "Synced",
                description: "Steam and XPBRO game counts match.",
                className: "text-emerald-400",
              }
            : {
                label: "Out of sync",
                description: `${connection.gamesCount} in Steam vs ${connection.importedGamesCount} in XPBRO.`,
                className: "text-amber-400",
              };
  const hasSteamProfileDetails = Boolean(
    connection.personaName ||
      connection.avatarUrl ||
      connection.profileUrl ||
      connection.visibility != null,
  );

  const handleConnect = async () => {
    try {
      setError("");
      setIsConnecting(true);
      await onConnect();
    } catch (connectError) {
      setError(
        isAxiosError(connectError) && connectError.response?.status === 503
          ? "Steam account linking is not configured on the server yet."
          : "Could not start Steam account connection.",
      );
      setIsConnecting(false);
    }
  };

  const handleTest = async () => {
    if (!initialConnected) {
      return;
    }

    try {
      setError("");
      setIsTesting(true);
      const result = await onTestConnection();

      if (!result.success) {
        setError("Steam is linked, but its game library is unavailable.");
      }
    } catch {
      setError("Unable to load your Steam profile and library.");
    } finally {
      setIsTesting(false);
    }
  };

  const handleSync = async () => {
    try {
      setError("");
      setIsSyncing(true);
      await onSyncLibrary();
    } catch {
      setError("Unable to sync your Steam library.");
    } finally {
      setIsSyncing(false);
    }
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/70 backdrop-blur">
      <div className="border-b border-slate-800 p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-600 to-slate-700 shadow-lg shadow-sky-500/20">
              <span className="text-xs font-bold tracking-wider text-white">
                STEAM
              </span>
            </div>

            <div className="min-w-0">
              <h3 className="text-lg font-semibold text-white">Steam</h3>
              <p className="mt-1 text-sm text-slate-400">
                Link Steam and sync your public game library.
              </p>
              {initialConnected && (
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  {initialSteamId && (
                    <div className="rounded-full border border-sky-500/20 bg-sky-500/10 px-3 py-1 text-xs font-medium text-sky-300">
                      SteamID64: {initialSteamId}
                    </div>
                  )}
                  <div className="flex items-center gap-1 rounded-full border border-slate-700 bg-slate-800/80 px-3 py-1 text-xs text-slate-400">
                    <Clock3 size={12} />
                    Last sync: {lastSyncLabel}
                  </div>
                </div>
              )}
            </div>
          </div>

          <div
            className={
              initialConnected
                ? "rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-400"
                : "rounded-full border border-amber-500/20 bg-amber-500/10 px-3 py-1 text-xs font-semibold text-amber-300"
            }
          >
            {initialConnected ? "Account Linked" : "Not Connected"}
          </div>
        </div>
      </div>

      <div className="grid gap-3 border-b border-slate-800 p-4 md:grid-cols-3">
        <div className="rounded-xl border border-slate-800 bg-slate-950/50 p-3">
          <div className="flex items-center gap-2 text-slate-400">
            <Library size={14} />
            <span className="text-xs uppercase tracking-wider">Steam Library</span>
          </div>
          <div className="mt-1.5 text-xl font-bold text-white">
            {connection.success ? connection.gamesCount : "—"}
          </div>
          <div className="text-xs text-slate-500">
            {connection.success ? "Games found" : "Check library availability"}
          </div>
        </div>

        <div className="rounded-xl border border-slate-800 bg-slate-950/50 p-3">
          <div className="flex items-center gap-2 text-slate-400">
            <Gamepad2 size={14} />
            <span className="text-xs uppercase tracking-wider">XPBRO Library</span>
          </div>
          <div className="mt-1.5 text-xl font-bold text-white">
            {connection.success ? connection.importedGamesCount : "—"}
          </div>
          <div className="text-xs text-slate-500">
            {connection.success ? "Steam games in XPBRO" : "Check library availability"}
          </div>
        </div>

        <div className="rounded-xl border border-slate-800 bg-slate-950/50 p-3">
          <div className="flex items-center gap-2 text-slate-400">
            <RefreshCw size={14} />
            <span className="text-xs uppercase tracking-wider">Sync Status</span>
          </div>
          <div className={`mt-1.5 text-base font-semibold ${syncStatus.className}`}>
            {syncStatus.label}
          </div>
          <div className="text-xs text-slate-500">{syncStatus.description}</div>
        </div>
      </div>

      {hasSteamProfileDetails && (
        <div className="flex items-center gap-3 border-b border-slate-800 px-4 py-3">
          {connection.avatarUrl && (
            <img
              src={connection.avatarUrl}
              alt=""
              className="h-12 w-12 rounded-lg object-cover"
            />
          )}
          <div className="min-w-0 flex-1">
            {connection.personaName && (
              <div className="truncate font-semibold text-white">
                {connection.personaName}
              </div>
            )}
            {connection.profileUrl && (
              <a
                href={connection.profileUrl}
                target="_blank"
                rel="noreferrer"
                className="block truncate text-xs text-sky-300 hover:underline"
              >
                {connection.profileUrl}
              </a>
            )}
            {connection.visibility != null && (
              <div className="text-xs text-slate-400">
                Profile visibility: {getVisibilityLabel(connection.visibility)}
              </div>
            )}
          </div>
        </div>
      )}

      <div className="p-6">
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={handleConnect}
            disabled={isConnecting}
            className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-sky-600 to-slate-700 px-5 py-2.5 text-sm font-medium text-white shadow-lg shadow-sky-500/20 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40"
          >
            {isConnecting ? (
              <>
                <Loader2 size={16} className="animate-spin" />
                Redirecting to Steam...
              </>
            ) : (
              <>
                <Link2 size={16} />
                {initialConnected ? "Reconnect Steam Account" : "Connect Steam Account"}
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleTest}
            disabled={!initialConnected || isTesting || isSyncing}
            className="flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-800/50 px-5 py-2.5 text-sm font-medium text-slate-200 transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-40"
          >
            {isTesting ? (
              <>
                <Loader2 size={16} className="animate-spin" />
                Checking...
              </>
            ) : (
              <>
                <RefreshCw size={16} />
                Check Library
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleSync}
            disabled={
              !initialConnected ||
              !connection.success ||
              isSyncing ||
              isTesting
            }
            className="flex items-center gap-2 rounded-xl border border-sky-500/20 bg-sky-500/10 px-5 py-2.5 text-sm font-medium text-sky-300 transition hover:bg-sky-500/20 disabled:cursor-not-allowed disabled:opacity-40"
          >
            {isSyncing ? (
              <>
                <Loader2 size={16} className="animate-spin" />
                Syncing...
              </>
            ) : (
              <>
                <RefreshCw size={16} />
                Sync Library
              </>
            )}
          </button>
        </div>

        {initialConnected && (
          <div className="mt-6 rounded-xl border border-slate-800 bg-slate-950/40 p-4">
            <div className="mb-4 text-xs font-semibold uppercase tracking-wider text-slate-500">
              Library access
            </div>
            <div className="space-y-3">
              <VerificationItem
                label="Steam account linked"
                success={initialConnected}
              />
              <VerificationItem
                label="Steam API reachable"
                success={connection.apiReachable}
              />
              <VerificationItem
                label="Game library accessible"
                success={connection.success}
              />
            </div>
          </div>
        )}

        {connection.success && (
          <div className="mt-4 flex items-center gap-2 rounded-xl border border-emerald-500/20 bg-emerald-500/10 p-3 text-sm text-emerald-400">
            <CheckCircle2 size={18} />
            Steam account verified and library ready to sync.
          </div>
        )}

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

function getVisibilityLabel(visibility: number) {
  switch (visibility) {
    case 1:
      return "Private";
    case 2:
      return "Friends only";
    case 3:
      return "Public";
    default:
      return `Unknown (${visibility})`;
  }
}

function VerificationItem({
  label,
  success,
}: {
  label: string;
  success: boolean;
}) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span className="text-sm text-slate-300">{label}</span>
      {success ? (
        <CheckCircle2 size={18} className="shrink-0 text-emerald-400" />
      ) : (
        <XCircle size={18} className="shrink-0 text-red-400" />
      )}
    </div>
  );
}
