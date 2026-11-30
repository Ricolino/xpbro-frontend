import api from "@/api/axios";

export type SteamProfileResponse = {
  steamId: string;
  configured: boolean;
  connected: boolean;
  gamesCount: number;
  importedGamesCount: number;
  lastSyncAt: string | null;
  personaName?: string | null;
  avatarUrl?: string | null;
  profileUrl?: string | null;
  visibility?: number | null;
};

export type ConnectSteamResponse = {
  authorizationUrl: string;
};

export type TestSteamConnectionResponse = {
  success: boolean;
  userExists: boolean;
  profileAccessible: boolean;
  apiReachable: boolean;
  gamesCount: number;
  importedGamesCount: number;
  personaName?: string | null;
  avatarUrl?: string | null;
  profileUrl?: string | null;
  visibility?: number | null;
};

export type SyncSteamLibraryResponse = {
  gamesCount: number;
  importedGamesCount: number;
  lastSyncAt: string;
};

export const steamApi = {
  async getProfile(): Promise<SteamProfileResponse> {
    const response = await api.get<SteamProfileResponse>("/steam/profile");

    return response.data;
  },

  async beginConnect(): Promise<ConnectSteamResponse> {
    const response = await api.post<ConnectSteamResponse>("/steam/connect");

    return response.data;
  },

  async testConnection(): Promise<TestSteamConnectionResponse> {
    const response = await api.get<TestSteamConnectionResponse>(
      "/steam/connection-test",
    );

    return response.data;
  },

  async syncLibrary(): Promise<SyncSteamLibraryResponse> {
    const response = await api.post<SyncSteamLibraryResponse>("/steam/sync");

    return response.data;
  },
};
