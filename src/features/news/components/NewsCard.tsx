import { Link } from "react-router-dom";

import { ErrorMessage } from "@/components/common/ErrorMessage";
import type { NewsItem } from "@/features/news/api/newsApi";
import { NewsArticleBody } from "@/features/news/components/NewsArticleBody";
import { NewsBadge } from "@/features/news/components/NewsBadge";
import { useNewsArticle } from "@/features/news/hooks/useNews";
import { formatNewsDate } from "@/features/news/utils/formatNewsDate";
import { getErrorMessage } from "@/utils/api-error";

interface NewsCardProps {
  article: NewsItem;
}

export const NewsCard = ({ article }: NewsCardProps) => {
  const {
    data: fullArticle,
    error,
    isError,
    isLoading,
  } = useNewsArticle(article.slug);

  return (
    <article className="flex overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/70 shadow-xl shadow-black/10">
      <Link
        to={`/news/${encodeURIComponent(article.slug)}`}
        className="block h-20 w-20 shrink-0 self-start overflow-hidden bg-slate-800 sm:h-32 sm:w-36"
        aria-label={`Read announcement: ${article.title}`}
      >
        {article.coverImageUrl ? (
          <img
            src={article.coverImageUrl}
            alt=""
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.02]"
          />
        ) : (
          <span className="sr-only">No cover image</span>
        )}
      </Link>

      <div className="min-w-0 flex-1 p-5 sm:p-6">
        <div className="mb-4 flex flex-wrap items-center gap-3">
          <NewsBadge category={article.category} />
          {article.publishedAt && (
            <time
              dateTime={article.publishedAt}
              className="ml-auto text-sm text-slate-400"
            >
              {formatNewsDate(article.publishedAt)}
            </time>
          )}
        </div>

        <h2 className="text-xl font-bold text-white sm:text-2xl">
          <Link
            to={`/news/${encodeURIComponent(article.slug)}`}
            className="rounded-sm outline-none transition-colors hover:text-indigo-200 focus-visible:ring-2 focus-visible:ring-indigo-400"
          >
            {article.title}
          </Link>
        </h2>

        {fullArticle ? (
          <NewsArticleBody
            bodyHtml={fullArticle.bodyHtml}
            className="mt-3 text-sm sm:text-base"
          />
        ) : (
          <p className="mt-3 whitespace-pre-line text-sm leading-6 text-slate-300 sm:text-base">
            {article.excerpt}
          </p>
        )}

        {isLoading && (
          <p className="mt-3 text-xs text-slate-500">Loading full article...</p>
        )}
        {isError && (
          <div className="mt-3">
            <ErrorMessage
              message={`Could not load the full article: ${getErrorMessage(error)}`}
            />
          </div>
        )}
      </div>
    </article>
  );
};
