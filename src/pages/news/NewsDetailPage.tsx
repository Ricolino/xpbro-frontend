import { ArrowLeft } from "lucide-react";
import { Link, useParams } from "react-router-dom";

import { ErrorMessage } from "@/components/common/ErrorMessage";
import { Loading } from "@/components/common/Loading";
import { NewsArticleBody } from "@/features/news/components/NewsArticleBody";
import { NewsBadge } from "@/features/news/components/NewsBadge";
import { useNewsArticle } from "@/features/news/hooks/useNews";
import { formatNewsDate } from "@/features/news/utils/formatNewsDate";
import { getErrorMessage } from "@/utils/api-error";

export const NewsDetailPage = () => {
  const { slug = "" } = useParams();
  const { data: article, error, isError, isLoading } = useNewsArticle(slug);

  if (isLoading) {
    return <Loading title="Loading announcement" message="Please wait." />;
  }

  if (isError || !article) {
    return (
      <section className="mx-auto w-full max-w-4xl space-y-5 py-8">
        <ErrorMessage
          message={
            isError
              ? getErrorMessage(error)
              : "The requested announcement could not be found."
          }
        />
        <Link
          to="/news"
          className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-indigo-200 hover:text-white"
        >
          <ArrowLeft size={16} aria-hidden="true" />
          Back to News
        </Link>
      </section>
    );
  }

  return (
    <article className="mx-auto w-full max-w-4xl py-4 sm:py-8">
      <Link
        to="/news"
        className="mb-6 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-indigo-200 hover:text-white"
      >
        <ArrowLeft size={16} aria-hidden="true" />
        Back to News
      </Link>

      <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/70 shadow-xl shadow-black/10">
        {article.coverImageUrl && (
          <img
            src={article.coverImageUrl}
            alt=""
            className="max-h-[28rem] w-full bg-slate-800 object-cover"
          />
        )}

        <div className="p-5 sm:p-8">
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

          <h1 className="text-3xl font-black leading-tight text-white sm:text-4xl">
            {article.title}
          </h1>

          <NewsArticleBody
            bodyHtml={article.bodyHtml}
            className="mt-8 text-base"
          />
        </div>
      </div>
    </article>
  );
};
