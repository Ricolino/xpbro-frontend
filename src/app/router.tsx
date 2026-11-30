import {
  createBrowserRouter,
  Navigate,
} from "react-router-dom";

import {
  AdminUsersPage,
  DashboardPage,
  GoogleCallbackPage,
  Home,
  LoginPage,
  NewsDetailPage,
  NewsPage,
  RegisterPage,
  UserProfilePage,
} from "@/app/lazy-routes";

import { AdminRoute } from "@/auth/AdminRoute";
import { ProtectedRoute } from "@/auth/ProtectedRoute";

import { AppLayout } from "@/components/layouts/AppLayout";
import { PublicLayout } from "@/components/layouts/PublicLayout";

export const router = createBrowserRouter([
  //
  // PUBLIC
  //
  {
    element: <PublicLayout />,

    children: [
      {
        path: "/",
        element: <Home />,
      },

      {
        path: "/login",
        element: <LoginPage />,
      },

      {
        path: "/register",
        element: <RegisterPage />,
      },
    ],
  },

  //
  // GOOGLE CALLBACK
  //
  {
    path: "/auth/callback",
    element: <GoogleCallbackPage />,
  },

  //
  // AUTHENTICATED
  //
  {
    element: <ProtectedRoute />,

    children: [
      {
        element: <AppLayout />,

        children: [
          {
            path: "/dashboard",
            element: <DashboardPage />,
          },

          {
            path: "/profile",
            element: <UserProfilePage />,
          },

          {
            path: "/news",
            element: <NewsPage />,
          },

          {
            path: "/news/:slug",
            element: <NewsDetailPage />,
          },
        ],
      },
    ],
  },

  //
  // ADMIN
  //
  {
    element: <AdminRoute />,

    children: [
      {
        element: <AppLayout />,

        children: [
          {
            path: "/administration/users",
            element: <AdminUsersPage />,
          },
        ],
      },
    ],
  },

  //
  // FALLBACK
  //
  {
    path: "*",
    element: (
      <Navigate
        to="/"
        replace
      />
    ),
  },
]);
