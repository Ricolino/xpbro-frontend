import { useEffect, useMemo, useRef, useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Clock3,
  Gamepad2,
  Info,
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
  initialGamesCount?: number;
  initialImportedGamesCount?: number;
  lastSyncAt?: string | null;
  initialPersonaName?: string | null;
  initialAvatarUrl?: string | null;
  initialProfileUrl?: string | null;
  initialVisibility?: number | null;
  onSave: (steamId: string) => Promise<void>;
  onTestConnection: () => Promise<TestSteamConnectionResponse>;
  onSyncLibrary: () => Promise<SyncSteamLibraryResponse>;
};

export default function SteamIntegrationCard({
  initialSteamId = "",
  initialConnected = false,
  initialGamesCount = 0,
  initialImportedGamesCount = 0,
  lastSyncAt = null,
  initialPersonaName,
  initialAvatarUrl,
  initialProfileUrl,
  initialVisibility,
  onSave,
  onTestConnection,
  onSyncLibrary,
}: Props) {
  const [steamId, setSteamId] = useState(initialSteamId);
  const [savedSteamId, setSavedSteamId] = useState(initialSteamId);
  const [isTesting, setIsTesting] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);
  const [showSteamIdHelp, setShowSteamIdHelp] = useState(false);
  const [steamIdTouched, setSteamIdTouched] = useState(false);
  const steamIdHelpRef = useRef<HTMLDivElement>(null);
  const [error, setError] = useState("");
  const [lastSync, setLastSync] = useState(lastSyncAt);
  const [connection, setConnection] = useState<TestSteamConnectionResponse>({
    success: initialConnected,
    userExists: initialConnected,
    profileAccessible: initialConnected,
    apiReachable: initialConnected,
    gamesCount: initialGamesCount,
    importedGamesCount: initialImportedGamesCount,
    personaName: initialPersonaName,
    avatarUrl: initialAvatarUrl,
    profileUrl: initialProfileUrl,
    visibility: initialVisibility,
  });
  const [previousInitialProfile, setPreviousInitialProfile] = useState({
    steamId: initialSteamId,
    connected: initialConnected,
    gamesCount: initialGamesCount,
    importedGamesCount: initialImportedGamesCount,
    lastSyncAt,
    personaName: initialPersonaName,
    avatarUrl: initialAvatarUrl,
    profileUrl: initialProfileUrl,
    visibility: initialVisibility,
  });
  const [isSaving, setIsSaving] = useState(false);

  if (
    previousInitialProfile.steamId !== initialSteamId ||
    previousInitialProfile.connected !== initialConnected ||
    previousInitialProfile.gamesCount !== initialGamesCount ||
    previousInitialProfile.importedGamesCount !== initialImportedGamesCount ||
    previousInitialProfile.lastSyncAt !== lastSyncAt ||
    previousInitialProfile.personaName !== initialPersonaName ||
    previousInitialProfile.avatarUrl !== initialAvatarUrl ||
    previousInitialProfile.profileUrl !== initialProfileUrl ||
    previousInitialProfile.visibility !== initialVisibility
  ) {
    setPreviousInitialProfile({
      steamId: initialSteamId,
      connected: initialConnected,
      gamesCount: initialGamesCount,
      importedGamesCount: initialImportedGamesCount,
      lastSyncAt,
      personaName: initialPersonaName,
      avatarUrl: initialAvatarUrl,
      profileUrl: initialProfileUrl,
      visibility: initialVisibility,
    });
    setSteamId(initialSteamId);
    setSavedSteamId(initialSteamId);
    setSteamIdTouched(false);
    setLastSync(lastSyncAt);
    setConnection({
      success: initialConnected,
      userExists: initialConnected,
      profileAccessible: initialConnected,
      apiReachable: initialConnected,
      gamesCount: initialGamesCount,
      importedGamesCount: initialImportedGamesCount,
      personaName: initialPersonaName,
      avatarUrl: initialAvatarUrl,
      profileUrl: initialProfileUrl,
      visibility: initialVisibility,
    });
  }

  const configured = savedSteamId.trim().length > 0;
  const hasChanges = steamId.trim() !== savedSteamId.trim();
  const validSteamId = /^\d{17}$/.test(steamId.trim());
  const steamIdValidationMessage = steamIdTouched
    ? !steamId.trim()
      ? "SteamID64 is required."
      : !validSteamId
        ? "SteamID64 must be exactly 17 digits."
        : ""
    : "";

  const status = useMemo(() => {
    if (connection.success) {
      return {
        label: "Connected",
        className: "border-emerald-500/20 bg-emerald-500/10 text-emerald-400",
      };
    }

    if (configured) {
      return {
        label: "Configured",
        className: "border-amber-500/20 bg-amber-500/10 text-amber-400",
      };
    }

    return {
      label: "Not Configured",
      className: "border-slate-700 bg-slate-800/80 text-slate-400",
    };
  }, [configured, connection.success]);

  const lastSyncLabel = useMemo(() => {
    if (!lastSync) {
      return "Never";
    }

    return new Date(lastSync).toLocaleString();
  }, [lastSync]);
  const gameCountsMatch =
    connection.success &&
    connection.gamesCount === connection.importedGamesCount;
  const syncStatus = isSyncing
    ? {
        label: "Syncing...",
        description: "Your library is being updated.",
        className: "text-slate-300",
      }
    : !connection.success
      ? {
          label: "Connection unavailable",
          description: "Verify your Steam connection to check sync status.",
          className: "text-slate-300",
        }
      : !lastSync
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

  useEffect(() => {
    if (!showSteamIdHelp) {
      return;
    }

    const handleOutsidePointerDown = (event: PointerEvent) => {
      if (
        event.target instanceof Node &&
        !steamIdHelpRef.current?.contains(event.target)
      ) {
        setShowSteamIdHelp(false);
      }
    };

    document.addEventListener("pointerdown", handleOutsidePointerDown);

    return () => {
      document.removeEventListener("pointerdown", handleOutsidePointerDown);
    };
  }, [showSteamIdHelp]);

  const handleSave = async () => {
    const value = steamId.trim();

    if (!validSteamId || !hasChanges) {
      return;
    }

    try {
      setError("");
      setIsSaving(true);
      await onSave(value);
      setSavedSteamId(value);
      setConnection({
        success: false,
        userExists: false,
        profileAccessible: false,
        apiReachable: false,
        gamesCount: 0,
        importedGamesCount: 0,
      });
      setLastSync(null);
    } catch {
      setError("Could not save your Steam ID.");
      return;
    } finally {
      setIsSaving(false);
    }

    try {
      setIsTesting(true);
      const result = await onTestConnection();
      setConnection(result);

      if (!result.success) {
        setError("Steam ID saved, but connection verification failed.");
      }
    } catch {
      setError("Steam ID saved, but Steam profile details could not be loaded.");
    } finally {
      setIsTesting(false);
    }
  };

  const handleTest = async () => {
    if (!configured || hasChanges) {
      return;
    }

    try {
      setError("");
      setIsTesting(true);

      const result = await onTestConnection();
      setConnection(result);

      if (!result.success) {
        setError("Connection verification failed.");
      }
    } catch {
      setError("Unable to verify your Steam account.");
    } finally {
      setIsTesting(false);
    }
  };

  const handleSync = async () => {
    try {
      setError("");
      setIsSyncing(true);

      const result = await onSyncLibrary();
      setConnection((current) => ({
        ...current,
        success: true,
        gamesCount: result.gamesCount,
        importedGamesCount: result.importedGamesCount,
      }));
      setLastSync(result.lastSyncAt);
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

            <div>
              <h3 className="text-lg font-semibold text-white">Steam</h3>
              <p className="mt-1 text-sm text-slate-400">
                Connect and sync your Steam game library.
              </p>

              {configured && (
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <div className="rounded-full border border-sky-500/20 bg-sky-500/10 px-3 py-1 text-xs font-medium text-sky-300">
                    SteamID64: {savedSteamId}
                  </div>

                  <div className="flex items-center gap-1 rounded-full border border-slate-700 bg-slate-800/80 px-3 py-1 text-xs text-slate-400">
                    <Clock3 size={12} />
                    Last sync: {lastSyncLabel}
                  </div>
                </div>
              )}
            </div>
          </div>

          <div
            className={`rounded-full border px-3 py-1 text-xs font-semibold ${status.className}`}
          >
            {status.label}
          </div>
        </div>
      </div>

      <div className="grid gap-3 border-b border-slate-800 p-4 md:grid-cols-3">
        <div className="rounded-xl border border-slate-800 bg-slate-950/50 p-3">
          <div className="flex items-center gap-2 text-slate-400">
            <Library size={14} />
            <span className="text-xs uppercase tracking-wider">
              Steam Library
            </span>
          </div>
          <div className="mt-1.5 text-xl font-bold text-white">
            {connection.success ? connection.gamesCount : "—"}
          </div>
          <div className="text-xs text-slate-500">
            {connection.success ? "Games found" : "Test connection to load"}
          </div>
        </div>

        <div className="rounded-xl border border-slate-800 bg-slate-950/50 p-3">
          <div className="flex items-center gap-2 text-slate-400">
            <Gamepad2 size={14} />
            <span className="text-xs uppercase tracking-wider">
              XPBRO Library
            </span>
          </div>
          <div className="mt-1.5 text-xl font-bold text-white">
            {connection.success ? connection.importedGamesCount : "—"}
          </div>
          <div className="text-xs text-slate-500">
            {connection.success
              ? "Steam games in XPBRO"
              : "Test connection to load"}
          </div>
        </div>

        <div className="rounded-xl border border-slate-800 bg-slate-950/50 p-3">
          <div className="flex items-center gap-2 text-slate-400">
            <RefreshCw size={14} />
            <span className="text-xs uppercase tracking-wider">
              Sync Status
            </span>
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
      {connection.success && !hasSteamProfileDetails && (
        <div className="border-b border-slate-800 px-4 py-3 text-xs text-slate-400">
          Steam profile details were not returned by the API.
        </div>
      )}

      <div className="p-6">
        <div
          ref={steamIdHelpRef}
          className="relative mb-2 flex items-center gap-2"
        >
          <label
            htmlFor="steam-id"
            className="text-sm font-medium text-slate-300"
          >
            SteamID64
          </label>
          <button
            type="button"
            aria-label={
              showSteamIdHelp
                ? "Hide SteamID64 help"
                : "How to find your SteamID64"
            }
            aria-expanded={showSteamIdHelp}
            aria-controls="steam-id-help-popover"
            onClick={() => setShowSteamIdHelp((visible) => !visible)}
            className="rounded-full text-slate-400 transition hover:text-sky-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
          >
            <Info size={15} aria-hidden="true" />
          </button>
          {showSteamIdHelp && (
            <div
              id="steam-id-help-popover"
              role="note"
              className="absolute left-0 top-full z-10 mt-2 w-72 max-w-full rounded-xl border border-slate-700 bg-slate-900 p-3 text-xs leading-relaxed text-slate-300 shadow-xl"
            >
              Open your profile in the{" "}
              <span className="font-medium text-white">Steam app</span>{" "}
              (right-click the page and select{" "}
              <span className="font-medium text-white">Copy Page URL</span>) or
              in a <span className="font-medium text-white">browser</span>. If
              the URL contains{" "}
              <span className="font-medium text-white">/profiles/</span>{" "}
              followed by 17 digits, that number is your{" "}
              <span className="font-medium text-white">SteamID64</span>. If it
              uses a custom <span className="font-medium text-white">/id/</span>{" "}
              URL, paste the link into a SteamID lookup tool to get your numeric
              ID.
            </div>
          )}
        </div>

        <input
          id="steam-id"
          type="text"
          inputMode="numeric"
          maxLength={17}
          disabled={isSaving || isTesting}
          value={steamId}
          onChange={(event) => {
            setSteamId(event.target.value);
            setSteamIdTouched(true);
          }}
          onBlur={() => setSteamIdTouched(true)}
          placeholder="Enter your 17-digit SteamID64"
          aria-invalid={Boolean(steamIdValidationMessage)}
          aria-describedby={
            steamIdValidationMessage
              ? "steam-id-help steam-id-validation"
              : "steam-id-help"
          }
          className={`
            w-full rounded-xl
            border border-slate-700
            bg-slate-950/50
            px-4 py-3
            text-white
            placeholder:text-slate-500
            outline-none
            transition
            focus:border-sky-500
            focus:ring-2
            focus:ring-sky-500/20
            ${steamIdValidationMessage ? "border-red-500 focus:border-red-500 focus:ring-red-500/20" : ""}
          `}
        />
        <p id="steam-id-help" className="mt-2 text-xs text-slate-500">
          Enter your public 17-digit SteamID64.
        </p>
        {steamIdValidationMessage && (
          <p id="steam-id-validation" className="mt-1 text-sm text-red-400">
            {steamIdValidationMessage}
          </p>
        )}

        <div className="mt-4 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={handleSave}
            disabled={!validSteamId || !hasChanges || isSaving || isTesting}
            className="
              rounded-xl
              bg-gradient-to-r
              from-sky-600
              to-slate-700
              px-5 py-2.5
              text-sm font-medium text-white
              shadow-lg shadow-sky-500/20
              transition
              hover:brightness-110
              disabled:cursor-not-allowed
              disabled:opacity-40
            "
          >
            {isSaving
              ? "Saving..."
              : configured
                ? "Change Steam ID"
                : "Set Steam ID"}
          </button>

          <button
            type="button"
            onClick={handleTest}
            disabled={!configured || hasChanges || isTesting || isSaving}
            className="
              flex items-center gap-2
              rounded-xl
              border border-slate-700
              bg-slate-800/50
              px-5 py-2.5
              text-sm font-medium
              text-slate-200
              transition
              hover:bg-slate-800
              disabled:opacity-40
            "
          >
            {isTesting ? (
              <>
                <Loader2 size={16} className="animate-spin" />
                Testing...
              </>
            ) : (
              <>
                <Link2 size={16} />
                Test Connection
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleSync}
            disabled={!connection.success || isSyncing || isSaving || isTesting}
            className="
              flex items-center gap-2
              rounded-xl
              border border-sky-500/20
              bg-sky-500/10
              px-5 py-2.5
              text-sm font-medium
              text-sky-300
              transition
              hover:bg-sky-500/20
              disabled:opacity-40
            "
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

        {configured && (
          <div className="mt-6 rounded-xl border border-slate-800 bg-slate-950/40 p-4">
            <div className="mb-4 text-xs font-semibold uppercase tracking-wider text-slate-500">
              Verification
            </div>
            <div className="space-y-3">
              <VerificationItem
                label="Steam Account Exists"
                success={connection.userExists}
              />
              <VerificationItem
                label="Profile Accessible"
                success={connection.profileAccessible}
              />
              <VerificationItem
                label="Steam API Reachable"
                success={connection.apiReachable}
              />
            </div>
          </div>
        )}

        {connection.success && (
          <div className="mt-4 flex items-center gap-2 rounded-xl border border-emerald-500/20 bg-emerald-500/10 p-3 text-sm text-emerald-400">
            <CheckCircle2 size={18} />
            Steam account verified and ready to sync.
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
    <div className="flex items-center justify-between">
      <span className="text-sm text-slate-300">{label}</span>

      {success ? (
        <CheckCircle2 size={18} className="text-emerald-400" />
      ) : (
        <XCircle size={18} className="text-red-400" />
      )}
    </div>
  );
}
