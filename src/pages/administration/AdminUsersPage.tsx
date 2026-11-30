import { useId, useMemo, useState } from "react";
import { ChevronDown, ChevronUp, Search, Users } from "lucide-react";

import { Loading } from "@/components/common/Loading";
import { ConfirmDialog } from "@/components/common/ConfirmDialog";
import { ResetPasswordModal } from "@/components/users/ResetPasswordModal";
import { UserRolesModal } from "@/components/users/UserRolesModal";
import { UserTable } from "@/components/users/UserTable";

import { useUsers } from "@/hooks/useUsers";
import { useEnableUser } from "@/hooks/useEnableUser";
import { useDisableUser } from "@/hooks/useDisableUser";
import { useDeleteUser } from "@/hooks/useDeleteUser";

import { showError, showSuccess } from "@/utils/toast";
import { getErrorMessage } from "@/utils/api-error";

import type { UserSummary } from "@/types";
import { ErrorMessage } from "@/components/common/ErrorMessage";
import { AdminNewsSection } from "@/features/news/components/AdminNewsSection";

export const AdminUsersPage = () => {
  const {
    data: users,
    isLoading,
    isError,
    error,
    refetch,
  } = useUsers();
  const [userSearch, setUserSearch] = useState("");
  const [usersExpanded, setUsersExpanded] = useState(true);
  const usersContentId = useId();

  const enableUser = useEnableUser();
  const disableUser = useDisableUser();
  const deleteUser = useDeleteUser();

  const [selectedUser, setSelectedUser] =
    useState<UserSummary | null>(null);

  const [deleteDialogOpen, setDeleteDialogOpen] =
    useState(false);

  const [rolesModalOpen, setRolesModalOpen] =
    useState(false);

  const [
    resetPasswordModalOpen,
    setResetPasswordModalOpen,
  ] = useState(false);

  const handleEnable = async (
    id: string
  ) => {
    try {
      await enableUser.mutateAsync(id);

      showSuccess(
        "User enabled successfully."
      );
    } catch (error) {
      showError(
        getErrorMessage(error)
      );
    }
  };

  const handleDisable = async (
    id: string
  ) => {
    try {
      await disableUser.mutateAsync(id);

      showSuccess(
        "User disabled successfully."
      );
    } catch (error) {
      showError(
        getErrorMessage(error)
      );
    }
  };

  const handleDeleteClick = (
    id: string
  ) => {
    const user =
      users?.find(
        (x) => x.id === id
      ) ?? null;

    setSelectedUser(user);
    setDeleteDialogOpen(true);
  };

  const handleDeleteConfirm =
    async () => {
      if (!selectedUser) {
        return;
      }

      try {
        await deleteUser.mutateAsync(
          selectedUser.id
        );

        showSuccess(
          "User deleted successfully."
        );

        setDeleteDialogOpen(false);
        setSelectedUser(null);
      } catch (error) {
        setDeleteDialogOpen(false);

        showError(
          getErrorMessage(error)
        );
      }
    };

  const handleDeleteCancel = () => {
    setDeleteDialogOpen(false);
    setSelectedUser(null);
  };

  const handleManageRoles = (
    user: UserSummary
  ) => {
    setSelectedUser(user);
    setRolesModalOpen(true);
  };

  const handleResetPassword = (
    user: UserSummary
  ) => {
    setSelectedUser(user);
    setResetPasswordModalOpen(true);
  };

  const filteredUsers = useMemo(() => {
    const query = userSearch.trim().toLowerCase();

    if (!query) {
      return users ?? [];
    }

    return (users ?? []).filter((user) =>
      [
        user.email,
        user.firstName,
        user.lastName,
        user.roles.join(" "),
      ].some((value) => value.toLowerCase().includes(query)),
    );
  }, [userSearch, users]);

  if (isLoading) {
    return (
      <Loading
        title="Loading users"
        message="Fetching users..."
      />
    );
  }

  return (
    <>
      <div className="space-y-6 sm:space-y-8">
        <header>
          <h1 className="text-3xl font-black text-white sm:text-4xl">
            Administration
          </h1>
        </header>

        <section
          aria-labelledby="user-administration-heading"
          className="min-w-0 rounded-2xl border border-slate-800/80 bg-slate-900/60 p-4 backdrop-blur-sm sm:p-6"
        >
          <h2 id="user-administration-heading">
            <button
              type="button"
              aria-expanded={usersExpanded}
              aria-controls={usersContentId}
              onClick={() => setUsersExpanded((expanded) => !expanded)}
              className="flex w-full items-center justify-between gap-3 rounded-xl p-3 text-left transition hover:bg-slate-800/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-indigo-400"
            >
              <span className="flex min-w-0 items-center gap-3">
                <span className="rounded-xl bg-indigo-500/10 p-2.5">
                  <Users aria-hidden="true" className="h-5 w-5 text-indigo-400" />
                </span>
                <span className="min-w-0">
                  <span className="block text-lg font-semibold text-white sm:text-xl">
                    User Administration
                  </span>
                  <span className="block text-sm font-normal text-slate-400">
                    {users?.length ?? 0} {(users?.length ?? 0) === 1 ? "user" : "users"}
                  </span>
                </span>
              </span>
              {usersExpanded ? (
                <ChevronUp aria-hidden="true" className="h-5 w-5 shrink-0 text-slate-400" />
              ) : (
                <ChevronDown aria-hidden="true" className="h-5 w-5 shrink-0 text-slate-400" />
              )}
            </button>
          </h2>

          {usersExpanded && (
            <div id={usersContentId} className="mt-5">
              <div className="mb-5 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-end">
                <label className="relative block w-full lg:max-w-md">
                  <span className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Search users
                  </span>
                  <Search
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-3.5 left-3 h-4 w-4 text-slate-500"
                  />
                  <input
                    type="search"
                    value={userSearch}
                    onChange={(event) => setUserSearch(event.target.value)}
                    placeholder="Email, name or role"
                    className="min-h-11 w-full rounded-lg border border-slate-700 bg-slate-950/70 py-2.5 pl-10 pr-3 text-sm text-white outline-none placeholder:text-slate-500 focus:border-indigo-500/70 focus:ring-2 focus:ring-indigo-500/20"
                  />
                </label>
              </div>

              {isError ? (
                <div className="flex flex-col items-start gap-3 rounded-xl border border-rose-500/20 bg-rose-500/5 p-4 sm:flex-row sm:items-center sm:justify-between">
                  <ErrorMessage message={getErrorMessage(error)} />
                  <button
                    type="button"
                    onClick={() => void refetch()}
                    className="min-h-10 rounded-lg border border-slate-700 px-4 py-2 text-sm font-medium text-slate-200 transition hover:border-indigo-500/50 hover:bg-slate-800"
                  >
                    Try again
                  </button>
                </div>
              ) : (
                <UserTable
                  users={filteredUsers}
                  onEnable={handleEnable}
                  onDisable={handleDisable}
                  onDelete={handleDeleteClick}
                  onManageRoles={handleManageRoles}
                  onResetPassword={handleResetPassword}
                />
              )}
            </div>
          )}
        </section>

        <AdminNewsSection />
      </div>

      <ConfirmDialog
        open={deleteDialogOpen}
        title="Delete User"
        message={`Are you sure you want to delete ${
          selectedUser?.email ??
          "this user"
        }?`}
        confirmText="Delete"
        isLoading={
          deleteUser.isPending
        }
        onConfirm={
          handleDeleteConfirm
        }
        onCancel={
          handleDeleteCancel
        }
      />

      {selectedUser && (
        <>
          <UserRolesModal
            open={rolesModalOpen}
            userId={selectedUser.id}
            userEmail={
              selectedUser.email
            }
            roles={
              selectedUser.roles
            }
            onClose={() =>
              setRolesModalOpen(
                false
              )
            }
          />

          <ResetPasswordModal
            open={
              resetPasswordModalOpen
            }
            userId={selectedUser.id}
            userEmail={
              selectedUser.email
            }
            onClose={() =>
              setResetPasswordModalOpen(
                false
              )
            }
          />
        </>
      )}
    </>
  );
};
