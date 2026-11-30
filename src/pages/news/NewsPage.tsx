import { useEffect, useMemo, useRef } from "react";
import { Link } from "react-router-dom";

import { ErrorMessage } from "@/components/common/ErrorMessage";
import { Loading } from "@/components/common/Loading";
import type { NewsItem } from "@/features/news/api/newsApi";
import { NewsCard } from "@/features/news/components/NewsCard";
import {
  useMarkAllNewsRead,
  useNews,
  useNewsUnreadCount,
} from "@/features/news/hooks/useNews";
import { getErrorMessage } from "@/utils/api-error";

export const NewsPage = () => {
  const {
    data,
    error,
    fetchNextPage,
    hasNextPage,
    isError,
    isFetchingNextPage,
    isFetchNextPageError,
    isLoading,
  } = useNews();
  const unreadCount = useNewsUnreadCount(true);
  const markAllRead = useMarkAllNewsRead();
  const sentinelRef = useRef<HTMLDivElement>(null);

  const articles = useMemo(() => {
    const uniqueArticles = new Map<string, NewsItem>();

    for (const article of data?.pages.flatMap((page) => page.items) ?? []) {
      uniqueArticles.set(article.slug, article);
    }

    return Array.from(uniqueArticles.values());
  }, [data]);

  useEffect(() => {
    const sentinel = sentinelRef.current;

    if (
      !sentinel ||
      !hasNextPage ||
      isFetchingNextPage ||
      isFetchNextPageError ||
      typeof IntersectionObserver === "undefined"
    ) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          void fetchNextPage();
        }
      },
      { rootMargin: "240px" },
    );

    observer.observe(sentinel);

    return () => observer.disconnect();
  }, [
    fetchNextPage,
    hasNextPage,
    isFetchNextPageError,
    isFetchingNextPage,
  ]);

  if (isLoading) {
    return <Loading title="Loading news" message="Please wait." />;
  }

  if (isError) {
    return (
      <section className="mx-auto w-full max-w-4xl py-8">
        <ErrorMessage message={getErrorMessage(error)} />
      </section>
    );
  }

  return (
    <section className="mx-auto w-full max-w-4xl py-4 sm:py-8">
      <header className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-300">
            XPBRO
          </p>
          <h1 className="mt-2 text-3xl font-black text-white sm:text-4xl">
            News
          </h1>
          <p className="mt-2 max-w-2xl text-slate-400">
            Announcements, releases, and important updates from XPBRO.
          </p>
        </div>
        {(unreadCount.data?.count ?? 0) > 0 && (
          <button
            type="button"
            onClick={() => markAllRead.mutate()}
            disabled={markAllRead.isPending}
            className="min-h-11 rounded-lg border border-slate-700 px-4 py-2 text-sm font-medium text-slate-200 transition-colors hover:border-indigo-400/50 hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {markAllRead.isPending
              ? "Updating..."
              : "Mark all as read"}
          </button>
        )}
      </header>

      {markAllRead.isError && (
        <div className="mb-6">
          <ErrorMessage message={getErrorMessage(markAllRead.error)} />
        </div>
      )}
      {unreadCount.isError && (
        <div className="mb-6">
          <ErrorMessage message={getErrorMessage(unreadCount.error)} />
        </div>
      )}

      {articles.length === 0 ? (
        <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-8 text-center">
          <h2 className="text-lg font-semibold text-white">
            No announcements yet.
          </h2>
        </div>
      ) : (
        <div className="space-y-5">
          {articles.map((article) => (
            <NewsCard key={article.slug} article={article} />
          ))}
        </div>
      )}

      {isFetchNextPageError && (
        <div className="mt-6">
          <ErrorMessage message="Could not load more announcements. Please try again." />
        </div>
      )}

      {hasNextPage ? (
        <div className="mt-8 flex flex-col items-center gap-3">
          <div ref={sentinelRef} aria-hidden="true" className="h-px w-full" />
          <button
            type="button"
            onClick={() => void fetchNextPage()}
            disabled={isFetchingNextPage}
            className="min-h-11 rounded-lg bg-indigo-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-indigo-500 disabled:cursor-wait disabled:opacity-60"
          >
            {isFetchingNextPage ? "Loading..." : "Load more"}
          </button>
        </div>
      ) : (
        <p className="mt-10 border-t border-slate-800 pt-6 text-center text-sm text-slate-400">
          You've reached the end of the announcements.
        </p>
      )}

      <div className="mt-6 text-center">
        <Link
          to="/dashboard"
          className="text-sm text-slate-400 underline decoration-slate-600 underline-offset-4 hover:text-white"
        >
          Back to dashboard
        </Link>
      </div>
    </section>
  );
};
