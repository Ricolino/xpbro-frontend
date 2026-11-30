import type { UserSummary } from "@/types";
import { EmptyState } from "../common/EmptyState";

interface UserTableProps {
  users: UserSummary[];

  onEnable: (id: string) => void;
  onDisable: (id: string) => void;
  onDelete: (id: string) => void;

  onManageRoles: (
    user: UserSummary
  ) => void;

  onResetPassword: (
    user: UserSummary
  ) => void;
}

export const UserTable = ({
  users,
  onEnable,
  onDisable,
  onDelete,
  onManageRoles,
  onResetPassword,
}: UserTableProps) => {
  if (users.length === 0) {
    return (
      <div className="rounded-xl border border-slate-800 bg-slate-950/50">
        <EmptyState
          title="No users found"
          message="No users match the current filters."
        />
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-xl border border-slate-800">
      <table className="min-w-full text-sm">
        <thead>
          <tr className="bg-slate-950/80 text-left text-xs uppercase tracking-wider text-slate-400">
            <th className="whitespace-nowrap px-4 py-3 font-semibold">
              Email
            </th>

            <th className="whitespace-nowrap px-4 py-3 font-semibold">
              First Name
            </th>

            <th className="whitespace-nowrap px-4 py-3 font-semibold">
              Last Name
            </th>

            <th className="whitespace-nowrap px-4 py-3 font-semibold">
              Active
            </th>

            <th className="whitespace-nowrap px-4 py-3 font-semibold">
              Email Confirmed
            </th>

            <th className="whitespace-nowrap px-4 py-3 font-semibold">
              Roles
            </th>

            <th className="whitespace-nowrap px-4 py-3 font-semibold">
              Actions
            </th>
          </tr>
        </thead>

        <tbody className="divide-y divide-slate-800">
          {users.map((user) => (
            <tr key={user.id} className="bg-slate-900/40 transition-colors hover:bg-slate-900/80">
              <td className="max-w-[18rem] whitespace-nowrap px-4 py-3 font-medium text-slate-200">
                {user.email}
              </td>

              <td className="whitespace-nowrap px-4 py-3 text-slate-300">
                {user.firstName}
              </td>

              <td className="whitespace-nowrap px-4 py-3 text-slate-300">
                {user.lastName}
              </td>

              <td className="whitespace-nowrap px-4 py-3">
                <span
                  className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${
                    user.isActive
                      ? "bg-emerald-500/10 text-emerald-300"
                      : "bg-slate-700/50 text-slate-400"
                  }`}
                >
                  {user.isActive ? "Active" : "Disabled"}
                </span>
              </td>

              <td className="whitespace-nowrap px-4 py-3 text-slate-300">
                {user.emailConfirmed ? "Confirmed" : "Pending"}
              </td>

              <td className="min-w-[10rem] px-4 py-3 text-slate-300">
                {user.roles.length > 0 ? user.roles.join(", ") : "No roles"}
              </td>

              <td className="px-4 py-3">
                <div className="flex flex-wrap gap-2">
                  {user.isActive ? (
                    <button
                      type="button"
                      onClick={() =>
                        onDisable(
                          user.id
                        )
                      }
                      className="min-h-9 rounded-lg border border-amber-500/30 bg-amber-500/10 px-3 py-1.5 text-xs font-semibold text-amber-300 transition hover:bg-amber-500/20"
                    >
                      Disable
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() =>
                        onEnable(
                          user.id
                        )
                      }
                      className="min-h-9 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 text-xs font-semibold text-emerald-300 transition hover:bg-emerald-500/20"
                    >
                      Enable
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() =>
                      onManageRoles(
                        user
                      )
                    }
                    className="min-h-9 rounded-lg border border-indigo-500/30 bg-indigo-500/10 px-3 py-1.5 text-xs font-semibold text-indigo-300 transition hover:bg-indigo-500/20"
                  >
                    Roles
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      onResetPassword(
                        user
                      )
                    }
                    className="min-h-9 rounded-lg border border-violet-500/30 bg-violet-500/10 px-3 py-1.5 text-xs font-semibold text-violet-300 transition hover:bg-violet-500/20"
                  >
                    Reset Password
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      onDelete(
                        user.id
                      )
                    }
                    className="min-h-9 rounded-lg border border-rose-500/30 bg-rose-500/10 px-3 py-1.5 text-xs font-semibold text-rose-300 transition hover:bg-rose-500/20"
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
