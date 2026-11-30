import api from "@/api/axios";

export type XboxProfileResponse = {
  gamertag: string;
  configured: boolean;
  connected: boolean;
};

export type XboxConnectResponse = {
  authorizationUrl: string;
};

export const xboxApi = {
  async getProfile(): Promise<XboxProfileResponse> {
    const response = await api.get<XboxProfileResponse>("/xbox/profile");

    return response.data;
  },

  async beginConnect(): Promise<XboxConnectResponse> {
    const response = await api.post<XboxConnectResponse>("/xbox/connect");

    return response.data;
  },
};
