import { useId, useState } from "react";
import {
  ChevronDown,
  ChevronUp,
  Gamepad2,
  Library,
} from "lucide-react";

import { useOwnedGames } from "@/features/collection/hooks/useOwnedGames";
import type {
  CollectionRank,
  OwnedGamesPlatform,
} from "@/features/collection/api/collectionApi";

export const OwnedGamesCollection = () => {
  const { data, isLoading, isError, refetch, isFetching } = useOwnedGames();
  const platforms = data?.platforms ?? [];
  const totalGames = platforms.reduce(
    (total, platform) => total + platform.games.length,
    0,
  );

  return (
    <section
      aria-labelledby="owned-games-heading"
      className="
        min-w-0
        rounded-2xl
        border
        border-slate-800/80
        bg-slate-900/60
        p-4
        backdrop-blur-sm
        sm:p-6
      "
    >
      <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex min-w-0 items-center gap-3">
          <div className="rounded-xl bg-indigo-500/10 p-2.5">
            <Library aria-hidden="true" className="h-5 w-5 text-indigo-400" />
          </div>
          <div className="min-w-0">
            <h2
              id="owned-games-heading"
              className="text-lg font-semibold text-white sm:text-xl"
            >
              Game Collection
            </h2>
            <p className="text-sm text-slate-400">
              {isLoading
                ? "Loading your owned games..."
                : `${totalGames} ${totalGames === 1 ? "game" : "games"} owned`}
            </p>
          </div>
        </div>
        <div className="flex min-w-0 flex-wrap items-center gap-2 sm:justify-end">
          <div className="w-full sm:w-auto">
            <h3 className="mb-1.5 text-xs font-bold uppercase tracking-widest text-indigo-300 sm:text-right">
              XPBRO Rankings
            </h3>
            <p className="mb-1.5 text-[10px] text-slate-500 sm:text-right">
              Rankings recalculate daily between 01:00 and 02:00 UTC.
            </p>
            <div
              aria-label="XPBRO collection rankings"
              className="grid w-full grid-cols-3 gap-2 sm:w-auto"
              role="group"
            >
              <CollectionRankBadge
                label="Total"
                ranking={data?.rankings?.total}
                isLoading={isLoading}
                isError={isError}
              />
              <CollectionRankBadge
                label="Board"
                ranking={data?.rankings?.board}
                isLoading={isLoading}
                isError={isError}
              />
              <CollectionRankBadge
                label="Digital"
                ranking={data?.rankings?.digital}
                isLoading={isLoading}
                isError={isError}
              />
            </div>
          </div>
          {isFetching && !isLoading && (
            <span className="text-xs text-slate-500" role="status">
              Updating...
            </span>
          )}
        </div>
      </div>

      {isLoading ? (
        <div
          className="flex min-h-24 items-center justify-center gap-3 text-sm text-slate-400"
          role="status"
        >
          <span
            aria-hidden="true"
            className="h-5 w-5 animate-spin rounded-full border-2 border-slate-600 border-t-indigo-400"
          />
          Loading your collection...
        </div>
      ) : isError ? (
        <div
          className="flex flex-col items-start gap-3 rounded-xl border border-rose-500/20 bg-rose-500/5 p-4 sm:flex-row sm:items-center sm:justify-between"
          role="alert"
        >
          <p className="text-sm text-rose-300">
            Could not load your game collection.
          </p>
          <button
            type="button"
            onClick={() => void refetch()}
            className="rounded-lg border border-slate-700 px-3 py-2 text-sm font-medium text-slate-200 transition hover:border-indigo-500/50 hover:bg-slate-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400"
          >
            Try again
          </button>
        </div>
      ) : platforms.length === 0 ? (
        <div className="rounded-xl border border-slate-800 bg-slate-950/50 p-5 text-center">
          <Gamepad2
            aria-hidden="true"
            className="mx-auto mb-2 h-6 w-6 text-slate-500"
          />
          <p className="text-sm text-slate-300">No games in your collection yet.</p>
          <p className="mt-1 text-xs text-slate-500">
            Connect a platform and sync your games to see them here.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {platforms.map((platform) => (
            <PlatformGamesSection
              key={platform.platformId}
              platform={platform}
            />
          ))}
        </div>
      )}
    </section>
  );
};

type CollectionRankBadgeProps = {
  label: string;
  ranking: CollectionRank | undefined;
  isLoading: boolean;
  isError: boolean;
};

const CollectionRankBadge = ({
  label,
  ranking,
  isLoading,
  isError,
}: CollectionRankBadgeProps) => {
  const rankLabel =
    typeof ranking?.rank === "number" ? `#${ranking.rank}` : "—";
  const detailLabel = isLoading
    ? "Loading"
    : isError
      ? "Unavailable"
      : ranking?.rank === null
        ? "Not ranked"
        : ranking
          ? `of ${ranking.participantCount}`
          : "—";
  const accessibleLabel =
    typeof ranking?.rank === "number"
      ? `${label} rank ${ranking.rank} of ${ranking.participantCount} XPBRO users`
      : `${label} rank ${detailLabel}`;

  return (
    <div
      aria-label={accessibleLabel}
      className="min-w-0 rounded-lg border border-slate-800 bg-slate-950/60 px-2 py-2 text-center"
      role="group"
      title={accessibleLabel}
    >
      <span className="block truncate text-[10px] font-medium uppercase tracking-wide text-slate-400">
        {label}
      </span>
      <span className="flex items-baseline justify-center gap-1">
        <span className="text-sm font-bold text-indigo-200 sm:text-base">
          {rankLabel}
        </span>
        <span className="text-[9px] font-semibold text-slate-500">XPBRO</span>
      </span>
      <span className="block text-[9px] text-slate-500">{detailLabel}</span>
    </div>
  );
};

type PlatformGamesSectionProps = {
  platform: OwnedGamesPlatform;
};

const PlatformGamesSection = ({ platform }: PlatformGamesSectionProps) => {
  const [isExpanded, setIsExpanded] = useState(true);
  const contentId = useId();
  const gameCount = platform.games.length;

  return (
    <section className="min-w-0 overflow-hidden rounded-xl border border-slate-800 bg-slate-950/50">
      <h3>
        <button
          type="button"
          aria-expanded={isExpanded}
          aria-controls={contentId}
          onClick={() => setIsExpanded((expanded) => !expanded)}
          className="flex w-full min-w-0 items-center justify-between gap-3 p-4 text-left transition hover:bg-slate-800/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-indigo-400"
        >
          <span className="min-w-0 truncate font-medium text-white">
            {platform.platformName}
          </span>
          <span className="flex shrink-0 items-center gap-3">
            <span className="flex items-baseline gap-1.5">
              <span className="text-lg font-bold leading-none text-white sm:text-xl">
                {gameCount}
              </span>
              <span className="text-xs font-semibold text-indigo-300 sm:text-sm">
                {gameCount === 1 ? "game" : "games"}
              </span>
            </span>
            {isExpanded ? (
              <ChevronUp aria-hidden="true" className="h-4 w-4 text-slate-400" />
            ) : (
              <ChevronDown
                aria-hidden="true"
                className="h-4 w-4 text-slate-400"
              />
            )}
          </span>
        </button>
      </h3>

      {isExpanded && (
        <div id={contentId} className="border-t border-slate-800 p-3 sm:p-4">
          {gameCount === 0 ? (
            <p className="px-1 py-2 text-sm text-slate-500">
              No owned games on this platform.
            </p>
          ) : (
            <ul
              aria-label={`${platform.platformName} games`}
              className="max-h-[35rem] min-w-0 space-y-2 overflow-x-hidden overflow-y-auto pb-2 pr-2"
            >
              {platform.games.map((game) => (
                <li
                  key={`${platform.platformId}-${game.id}`}
                  className="
                    flex
                    h-12
                    w-full
                    items-center
                    gap-3
                    rounded-lg
                    border
                    border-slate-800
                    bg-slate-900/70
                    px-3
                  "
                >
                  <Gamepad2
                    aria-hidden="true"
                    className="h-5 w-5 shrink-0 text-indigo-400"
                  />
                  <span className="min-w-0 truncate text-sm font-medium text-slate-200">
                    {game.name}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </section>
  );
};
