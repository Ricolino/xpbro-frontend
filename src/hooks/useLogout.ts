import { useMutation } from "@tanstack/react-query";

import { useAuth } from "@/auth/useAuth";

export const useLogout = () => {
  const { logout } = useAuth();

  return useMutation({
    mutationFn: () => logout(),
  });
};
