import { createContext } from "react";

import type {
  CurrentUser,
  LoginRequest,
} from "@/types";

export interface AuthContextValue {
  user: CurrentUser | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (request: LoginRequest) => Promise<void>;
  logout: () => Promise<void>;
  refreshUser: () => Promise<void>;
  authenticate: (accessToken: string) => Promise<void>;
  clearAuthentication: () => void;
}

export const AuthContext =
  createContext<AuthContextValue | null>(null);
