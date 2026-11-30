import api from "@/api/axios";

export type OwnedGame = {
  id: string;
  name: string;
};

export type OwnedGamesPlatformType = "board" | "digital";

export type OwnedGamesPlatform = {
  platformId: string;
  platformName: string;
  platformType: OwnedGamesPlatformType;
  games: OwnedGame[];
};

export type CollectionRank = {
  rank: number | null;
  participantCount: number;
};

export type OwnedGamesRankings = {
  total: CollectionRank;
  board: CollectionRank;
  digital: CollectionRank;
};

export type OwnedGamesCollectionResponse = {
  platforms: OwnedGamesPlatform[];
  rankings?: OwnedGamesRankings;
};

export const collectionApi = {
  async getOwnedGames(): Promise<OwnedGamesCollectionResponse> {
    const response = await api.get<OwnedGamesCollectionResponse>(
      "/games/collection",
    );

    return response.data;
  },
};
