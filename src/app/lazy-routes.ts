import { lazy } from "react";

export const Home = lazy(() => import("@/pages/Home"));
export const LoginPage = lazy(() =>
  import("@/pages/auth/LoginPage").then(({ LoginPage }) => ({
    default: LoginPage,
  })),
);
export const RegisterPage = lazy(() =>
  import("@/pages/auth/RegisterPage").then(({ RegisterPage }) => ({
    default: RegisterPage,
  })),
);
export const GoogleCallbackPage = lazy(() =>
  import("@/pages/auth/GoogleCallbackPage").then(
    ({ GoogleCallbackPage }) => ({
      default: GoogleCallbackPage,
    }),
  ),
);
export const DashboardPage = lazy(() =>
  import("@/pages/dashboard/DashboardPage").then(({ DashboardPage }) => ({
    default: DashboardPage,
  })),
);
export const UserProfilePage = lazy(() =>
  import("@/pages/profile/UserProfilePage").then(({ UserProfilePage }) => ({
    default: UserProfilePage,
  })),
);
export const AdminUsersPage = lazy(() =>
  import("@/pages/administration/AdminUsersPage").then(
    ({ AdminUsersPage }) => ({
      default: AdminUsersPage,
    }),
  ),
);
export const NewsPage = lazy(() =>
  import("@/pages/news/NewsPage").then(({ NewsPage }) => ({
    default: NewsPage,
  })),
);
export const NewsDetailPage = lazy(() =>
  import("@/pages/news/NewsDetailPage").then(({ NewsDetailPage }) => ({
    default: NewsDetailPage,
  })),
);
