import { useId, useMemo, useState } from "react";
import { ChevronDown, ChevronUp, Newspaper, Search } from "lucide-react";

import { ErrorMessage } from "@/components/common/ErrorMessage";
import { EmptyState } from "@/components/common/EmptyState";
import { Loading } from "@/components/common/Loading";
import type { NewsItem } from "@/features/news/api/newsApi";
import { useNews } from "@/features/news/hooks/useNews";
import { formatNewsDate } from "@/features/news/utils/formatNewsDate";
import { getErrorMessage } from "@/utils/api-error";

export const AdminNewsSection = () => {
  const [search, setSearch] = useState("");
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState<
    "Announcement" | "Release" | "Maintenance"
  >("Announcement");
  const [excerpt, setExcerpt] = useState("");
  const [bodyHtml, setBodyHtml] = useState("");
  const [coverImageUrl, setCoverImageUrl] = useState("");
  const [newsExpanded, setNewsExpanded] = useState(true);
  const newsContentId = useId();

  const {
    data,
    error,
    fetchNextPage,
    hasNextPage,
    isError,
    isFetchingNextPage,
    isLoading,
  } = useNews();

  const articles = useMemo(() => {
    const uniqueArticles = new Map<string, NewsItem>();

    for (const article of data?.pages.flatMap((page) => page.items) ?? []) {
      uniqueArticles.set(article.slug, article);
    }

    return Array.from(uniqueArticles.values());
  }, [data]);

  const filteredArticles = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) {
      return articles;
    }

    return articles.filter((article) =>
      [article.title, article.excerpt, article.category, article.slug].some(
        (value) => value.toLowerCase().includes(query),
      ),
    );
  }, [articles, search]);

  return (
    <section
      aria-labelledby="news-administration-heading"
      className="min-w-0 rounded-2xl border border-slate-800/80 bg-slate-900/60 p-4 backdrop-blur-sm sm:p-6"
    >
      <h2 id="news-administration-heading">
        <button
          type="button"
          aria-expanded={newsExpanded}
          aria-controls={newsContentId}
          onClick={() => setNewsExpanded((expanded) => !expanded)}
          className="flex w-full items-center justify-between gap-3 rounded-xl p-3 text-left transition hover:bg-slate-800/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-indigo-400"
        >
          <span className="flex min-w-0 items-center gap-3">
            <span className="rounded-xl bg-indigo-500/10 p-2.5">
              <Newspaper aria-hidden="true" className="h-5 w-5 text-indigo-400" />
            </span>
            <span className="min-w-0">
              <span className="block text-lg font-semibold text-white sm:text-xl">
                News Administration
              </span>
              <span className="block text-sm font-normal text-slate-400">
                Manage announcements and new publications
              </span>
            </span>
          </span>
          {newsExpanded ? (
            <ChevronUp aria-hidden="true" className="h-5 w-5 shrink-0 text-slate-400" />
          ) : (
            <ChevronDown aria-hidden="true" className="h-5 w-5 shrink-0 text-slate-400" />
          )}
        </button>
      </h2>

      {newsExpanded && (
      <div id={newsContentId} className="mt-5 grid min-w-0 grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1.55fr)_minmax(18rem,.75fr)]">
        <div className="min-w-0">
          <label className="relative mb-4 block">
            <span className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-400">
              Search news
            </span>
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute bottom-3.5 left-3 h-4 w-4 text-slate-500"
            />
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Title, category or slug"
              className="min-h-11 w-full rounded-lg border border-slate-700 bg-slate-950/70 py-2.5 pl-10 pr-3 text-sm text-white outline-none placeholder:text-slate-500 focus:border-indigo-500/70 focus:ring-2 focus:ring-indigo-500/20"
            />
          </label>

          {isLoading ? (
            <Loading title="Loading news" message="Fetching announcements..." />
          ) : isError ? (
            <ErrorMessage message={getErrorMessage(error)} />
          ) : filteredArticles.length === 0 ? (
            <EmptyState
              title="No news found"
              message="No articles match the current search."
            />
          ) : (
            <div className="overflow-x-auto rounded-xl border border-slate-800">
              <table className="min-w-[46rem] w-full text-sm">
                <thead>
                  <tr className="bg-slate-950/80 text-left text-xs uppercase tracking-wider text-slate-400">
                    <th className="px-4 py-3 font-semibold">Title</th>
                    <th className="px-4 py-3 font-semibold">Category</th>
                    <th className="px-4 py-3 font-semibold">Published</th>
                    <th className="px-4 py-3 font-semibold">Slug</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800">
                  {filteredArticles.map((article) => (
                    <tr
                      key={article.slug}
                      className="bg-slate-900/40 transition-colors hover:bg-slate-900/80"
                    >
                      <td className="max-w-[22rem] px-4 py-3">
                        <p className="truncate font-medium text-slate-200">
                          {article.title}
                        </p>
                        <p className="mt-1 max-w-[22rem] truncate text-xs text-slate-500">
                          {article.excerpt}
                        </p>
                      </td>
                      <td className="whitespace-nowrap px-4 py-3">
                        <span className="inline-flex rounded-full bg-indigo-500/10 px-2.5 py-1 text-xs font-semibold text-indigo-300">
                          {article.category}
                        </span>
                      </td>
                      <td className="whitespace-nowrap px-4 py-3 text-slate-400">
                        {article.publishedAt
                          ? formatNewsDate(article.publishedAt)
                          : "Draft"}
                      </td>
                      <td className="max-w-[14rem] truncate px-4 py-3 text-slate-500">
                        {article.slug}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {hasNextPage && (
            <button
              type="button"
              onClick={() => void fetchNextPage()}
              disabled={isFetchingNextPage}
              className="mt-4 min-h-11 rounded-lg border border-slate-700 px-4 py-2 text-sm font-medium text-slate-200 transition hover:border-indigo-500/50 hover:bg-slate-800 disabled:cursor-wait disabled:opacity-60"
            >
              {isFetchingNextPage ? "Loading..." : "Load more"}
            </button>
          )}
        </div>

        <aside className="min-w-0 rounded-xl border border-slate-800 bg-slate-950/50 p-4">
          <h3 className="text-base font-semibold text-white">
            Publish a news article
          </h3>
          <p className="mt-1 text-xs text-slate-500">
            Publishing becomes available when the administrative news API is
            implemented.
          </p>

          <form className="mt-4 space-y-4">
            <label className="block">
              <span className="mb-2 block text-xs font-semibold text-slate-300">
                Title
              </span>
              <input
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                placeholder="Article title"
                className="min-h-11 w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-white outline-none placeholder:text-slate-500 focus:border-indigo-500/70"
              />
            </label>

            <label className="block">
              <span className="mb-2 block text-xs font-semibold text-slate-300">
                Category
              </span>
              <select
                value={category}
                onChange={(event) =>
                  setCategory(
                    event.target.value as
                      | "Announcement"
                      | "Release"
                      | "Maintenance",
                  )
                }
                className="min-h-11 w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-white outline-none focus:border-indigo-500/70"
              >
                <option value="Announcement">Announcement</option>
                <option value="Release">Release</option>
                <option value="Maintenance">Maintenance</option>
              </select>
            </label>

            <label className="block">
              <span className="mb-2 block text-xs font-semibold text-slate-300">
                Excerpt
              </span>
              <textarea
                value={excerpt}
                onChange={(event) => setExcerpt(event.target.value)}
                rows={3}
                placeholder="Short summary"
                className="w-full resize-y rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-white outline-none placeholder:text-slate-500 focus:border-indigo-500/70"
              />
            </label>

            <label className="block">
              <span className="mb-2 block text-xs font-semibold text-slate-300">
                Cover image URL
              </span>
              <input
                type="url"
                value={coverImageUrl}
                onChange={(event) => setCoverImageUrl(event.target.value)}
                placeholder="https://..."
                className="min-h-11 w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-white outline-none placeholder:text-slate-500 focus:border-indigo-500/70"
              />
            </label>

            <label className="block">
              <span className="mb-2 block text-xs font-semibold text-slate-300">
                Content
              </span>
              <textarea
                value={bodyHtml}
                onChange={(event) => setBodyHtml(event.target.value)}
                rows={8}
                placeholder="Article content"
                className="w-full resize-y rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-white outline-none placeholder:text-slate-500 focus:border-indigo-500/70"
              />
            </label>

            <button
              type="submit"
              disabled
              title="Requires an administrative create-news backend endpoint"
              className="min-h-11 w-full cursor-not-allowed rounded-lg bg-slate-700 px-4 py-2 text-sm font-semibold text-slate-400"
            >
              Publish
            </button>
          </form>
        </aside>
      </div>
      )}
    </section>
  );
};
