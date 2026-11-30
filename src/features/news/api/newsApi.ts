import api from "@/api/axios";

export type NewsCategory = "Important" | "Release" | "Maintenance";

type NewsPostType = "Announcement" | "Release" | "Maintenance";

type NewsListItemDto = {
  slug: string;
  type: NewsPostType;
  coverImageUrl: string | null;
  title: string;
  excerpt: string;
  publishedAt: string | null;
};

type NewsDetailsDto = NewsListItemDto & {
  bodyHtml: string;
};

type NewsPageDto = {
  items: NewsListItemDto[];
  nextCursor: string | null;
};

export type NewsItem = {
  slug: string;
  category: NewsCategory;
  coverImageUrl: string | null;
  title: string;
  excerpt: string;
  publishedAt: string | null;
};

export type NewsArticle = NewsItem & {
  bodyHtml: string;
};

export type NewsPageResponse = {
  items: NewsItem[];
  nextCursor: string | null;
};

export type NewsUnreadCountResponse = {
  count: number;
};

const mapNewsItem = (item: NewsListItemDto): NewsItem => ({
  slug: item.slug,
  category: item.type === "Announcement" ? "Important" : item.type,
  coverImageUrl: item.coverImageUrl,
  title: item.title,
  excerpt: item.excerpt,
  publishedAt: item.publishedAt,
});

export const newsApi = {
  async getNews(cursor?: string): Promise<NewsPageResponse> {
    const response = await api.get<NewsPageDto>("/news", {
      params: cursor ? { cursor } : undefined,
    });

    return {
      items: response.data.items.map(mapNewsItem),
      nextCursor: response.data.nextCursor,
    };
  },

  async getArticle(slug: string): Promise<NewsArticle> {
    const response = await api.get<NewsDetailsDto>(
      `/news/${encodeURIComponent(slug)}`,
    );

    return {
      ...mapNewsItem(response.data),
      bodyHtml: response.data.bodyHtml,
    };
  },

  async getUnreadCount(): Promise<NewsUnreadCountResponse> {
    const response = await api.get<NewsUnreadCountResponse>(
      "/news/unread-count",
    );

    return response.data;
  },

  async markAllRead(): Promise<void> {
    await api.post<void>("/news/mark-all-read");
  },
};
