import {
  useInfiniteQuery,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

import { newsApi } from "@/features/news/api/newsApi";

export const newsQueryKeys = {
  all: ["news"] as const,
  unreadCount: ["news", "unread-count"] as const,
  article: (slug: string) => ["news", "article", slug] as const,
};

export const useNews = () => {
  return useInfiniteQuery({
    queryKey: newsQueryKeys.all,
    queryFn: ({ pageParam }) => newsApi.getNews(pageParam ?? undefined),
    initialPageParam: null as string | null,
    getNextPageParam: (lastPage, _allPages, _lastPageParam, allPageParams) =>
      lastPage.nextCursor && !allPageParams.includes(lastPage.nextCursor)
        ? lastPage.nextCursor
        : undefined,
  });
};

export const useNewsArticle = (slug: string) => {
  return useQuery({
    queryKey: newsQueryKeys.article(slug),
    queryFn: () => newsApi.getArticle(slug),
    enabled: Boolean(slug),
  });
};

export const useNewsUnreadCount = (enabled: boolean) => {
  return useQuery({
    queryKey: newsQueryKeys.unreadCount,
    queryFn: () => newsApi.getUnreadCount(),
    enabled,
  });
};

export const useMarkAllNewsRead = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => newsApi.markAllRead(),
    onSuccess: () =>
      queryClient.invalidateQueries({
        queryKey: newsQueryKeys.unreadCount,
      }),
  });
};
