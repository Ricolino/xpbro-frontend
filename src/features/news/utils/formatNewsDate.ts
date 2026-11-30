const newsDateFormatter = new Intl.DateTimeFormat("en-US", {
  dateStyle: "long",
});

export const formatNewsDate = (publishedAt: string): string => {
  const date = new Date(publishedAt);

  return Number.isNaN(date.getTime())
    ? publishedAt
    : newsDateFormatter.format(date);
};
