interface NewsArticleBodyProps {
  bodyHtml: string;
  className?: string;
}

export const NewsArticleBody = ({
  bodyHtml,
  className = "",
}: NewsArticleBodyProps) => (
  <div
    className={`overflow-x-auto leading-7 text-slate-300 [&_a]:text-indigo-300 [&_a]:underline [&_blockquote]:my-5 [&_blockquote]:border-l-2 [&_blockquote]:border-indigo-400 [&_blockquote]:pl-4 [&_h2]:mb-3 [&_h2]:mt-8 [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-white [&_h3]:mb-2 [&_h3]:mt-6 [&_h3]:text-xl [&_h3]:font-semibold [&_h3]:text-white [&_img]:h-auto [&_img]:max-w-full [&_li]:my-1 [&_ol]:my-4 [&_ol]:list-decimal [&_ol]:pl-6 [&_p]:my-4 [&_table]:w-full [&_ul]:my-4 [&_ul]:list-disc [&_ul]:pl-6 ${className}`}
    dangerouslySetInnerHTML={{ __html: bodyHtml }}
  />
);
