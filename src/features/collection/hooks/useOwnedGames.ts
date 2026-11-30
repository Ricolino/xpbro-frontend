import { useQuery } from "@tanstack/react-query";

import { collectionApi } from "@/features/collection/api/collectionApi";

export const useOwnedGames = () => {
  return useQuery({
    queryKey: ["owned-games"],
    queryFn: () => collectionApi.getOwnedGames(),
  });
};
