import { useEffect, useState } from "react";
import { BadgeCheck, Mail, Shield } from "lucide-react";

import { useAuth } from "@/auth/useAuth";
import { useLocation } from "react-router-dom";

import BggIntegrationCard from "@/features/integrations/components/BggIntegrationCard";
import { bggApi } from "@/features/integrations/api/BggApi";
import BgStatsImportCard from "@/features/integrations/components/BgStatsImportCard";
import SteamIntegrationCard from "@/features/integrations/components/SteamIntegrationCard";
import XboxIntegrationCard from "@/features/integrations/components/XboxIntegrationCard";
import EpicIntegrationCard from "@/features/integrations/components/EpicIntegrationCard";
import {
  steamApi,
  type TestSteamConnectionResponse,
  type SteamProfileResponse,
} from "@/features/integrations/api/SteamApi";
import {
  xboxApi,
  type XboxProfileResponse,
} from "@/features/integrations/api/XboxApi";

export const UserProfilePage = () => {
  const { user } = useAuth();
  const location = useLocation();
  const [bggProfile, setBggProfile] = useState({
    username: "",
    connected: false,
    collectionCount: 0,
    importedGamesCount: 0,
  });
  const [bggProfileError, setBggProfileError] = useState("");
  const [steamProfile, setSteamProfile] = useState<SteamProfileResponse>({
    steamId: "",
    configured: false,
    connected: false,
    gamesCount: 0,
    importedGamesCount: 0,
    lastSyncAt: null,
  });
  const [steamProfileError, setSteamProfileError] = useState("");
  const [steamConnection, setSteamConnection] =
    useState<TestSteamConnectionResponse>({
      success: false,
      userExists: false,
      profileAccessible: false,
      apiReachable: false,
      gamesCount: 0,
      importedGamesCount: 0,
    });
  const [xboxProfile, setXboxProfile] = useState<XboxProfileResponse>({
    gamertag: "",
    configured: false,
    connected: false,
  });
  const [xboxProfileError, setXboxProfileError] = useState("");

  useEffect(() => {
    if (!user) {
      return;
    }

    let active = true;

    const loadBgg = async () => {
      try {
        const profile = await bggApi.getProfile();

        if (!active) {
          return;
        }

        setBggProfile({
          username: profile.username,
          connected: false,
          collectionCount: 0,
          importedGamesCount: 0,
        });
        setBggProfileError("");

        if (!profile.configured) {
          return;
        }

        try {
          const connection = await bggApi.testConnection();

          if (active) {
            setBggProfile({
              username: profile.username,
              connected: connection.success,
              collectionCount: connection.collectionCount,
              importedGamesCount: connection.importedGamesCount,
            });
            setBggProfileError(
              connection.success
                ? ""
                : "Could not verify your BoardGameGeek account.",
            );
          }
        } catch {
          if (active) {
            setBggProfileError(
              "Could not load your BoardGameGeek collection details.",
            );
          }
        }
      } catch {
        if (active) {
          setBggProfileError("Could not load your BGG integration settings.");
        }
      }
    };

    void loadBgg();

    return () => {
      active = false;
    };
  }, [user, location.key]);

  useEffect(() => {
    if (!user) {
      return;
    }

    let active = true;

    const loadSteamProfile = async () => {
      try {
        const profile = await steamApi.getProfile();

        if (active) {
          setSteamProfile(profile);
          setSteamConnection({
            success: false,
            userExists: false,
            profileAccessible: false,
            apiReachable: false,
            gamesCount: profile.gamesCount,
            importedGamesCount: profile.importedGamesCount,
            personaName: profile.personaName,
            avatarUrl: profile.avatarUrl,
            profileUrl: profile.profileUrl,
            visibility: profile.visibility,
          });
          const steamStatus = new URLSearchParams(location.search).get("steam");
          setSteamProfileError(
            steamStatus === "cancelled"
              ? "Steam account connection was cancelled."
              : steamStatus === "already-linked"
                ? "This Steam account is already linked to another XPBRO account."
                : steamStatus === "error"
                  ? "Could not verify your Steam account. Please try again."
                  : "",
          );
        }

        if (!active || !profile.configured) {
          return;
        }

        try {
          const connection = await steamApi.testConnection();

          if (active) {
            setSteamConnection(connection);
            setSteamProfile((current) => ({
              ...current,
              connected: current.connected,
              personaName: connection.personaName ?? current.personaName,
              avatarUrl: connection.avatarUrl ?? current.avatarUrl,
              profileUrl: connection.profileUrl ?? current.profileUrl,
              visibility: connection.visibility ?? current.visibility,
            }));
            setSteamProfileError(
              connection.success
                ? ""
                : "Could not access your Steam library. Check its privacy settings.",
            );
          }
        } catch {
          if (active) {
            setSteamProfileError(
              "Could not load your Steam profile details.",
            );
          }
        }
      } catch {
        if (active) {
          setSteamProfileError(
            "Could not load your Steam integration settings.",
          );
        }
      }
    };

    void loadSteamProfile();

    return () => {
      active = false;
    };
  }, [user, location.search]);

  useEffect(() => {
    if (!user) {
      return;
    }

    let active = true;

    const loadXboxProfile = async () => {
      try {
        const profile = await xboxApi.getProfile();

        if (active) {
          setXboxProfile(profile);
          const xboxStatus = new URLSearchParams(location.search).get("xbox");
          setXboxProfileError(
            xboxStatus === "cancelled"
              ? "Xbox account connection was cancelled."
              : xboxStatus === "already-linked"
                ? "This Xbox account is already linked to another XPBRO account."
              : xboxStatus === "error"
                ? "Could not verify your Xbox account. Please try again."
                : "",
          );
        }
      } catch {
        if (active) {
          setXboxProfileError("Could not load your Xbox integration settings.");
        }
      }
    };

    void loadXboxProfile();

    return () => {
      active = false;
    };
  }, [user, location.search]);

  if (!user) {
    return null;
  }

  const initials = (
    user.firstName?.[0] ??
    user.email?.[0] ??
    "U"
  ).toUpperCase();

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Hero */}
      <section
        className="
          relative
          overflow-hidden
          rounded-3xl
          border
          border-slate-800/80
          bg-gradient-to-br
          from-slate-900/90
          to-slate-950/80
          p-5
          shadow-2xl
          sm:p-6
          lg:p-8
        "
      >
        <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-indigo-600/10 blur-3xl" />

        <div className="relative z-10 flex flex-col gap-6 sm:flex-row sm:items-center">
          <div
            className="
              flex
              h-24
              w-24
              items-center
              justify-center
              rounded-3xl
              bg-gradient-to-tr
              from-indigo-600
              to-purple-500
              text-3xl
              font-bold
              text-white
              shadow-lg
              shadow-indigo-500/20
            "
          >
            {initials}
          </div>

          <div>
            <div
              className="
                mb-3
                inline-flex
                items-center
                gap-2
                rounded-full
                border
                border-indigo-500/20
                bg-indigo-500/10
                px-3
                py-1.5
                text-xs
                font-medium
                text-indigo-400
              "
            >
              <BadgeCheck className="h-3.5 w-3.5" />
              XPBRO Member
            </div>

            <h1 className="text-2xl font-bold text-white sm:text-3xl">
              {user.firstName} {user.lastName}
            </h1>

            <p className="mt-2 text-slate-400">
              Manage your account and connected services.
            </p>
          </div>
        </div>
      </section>

      {/* Profile Info */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Picture */}
        <div
          className="
            rounded-2xl
            border
            border-slate-800/80
            bg-slate-900/60
            p-5
            backdrop-blur-sm
          "
        >
          <h2 className="mb-6 text-lg font-semibold text-white">
            Profile Picture
          </h2>

          <div className="flex flex-col items-center gap-5">
            <div
              className="
                flex
                h-28
                w-28
                items-center
                justify-center
                rounded-full
                bg-gradient-to-tr
                from-indigo-600
                to-purple-500
                text-4xl
                font-bold
                text-white
              "
            >
              {initials}
            </div>

            <button
              type="button"
              disabled
              className="
                rounded-xl
                border
                border-slate-700
                bg-slate-950/50
                px-4
                py-2
                text-sm
                text-slate-500
              "
            >
              Coming Soon
            </button>
          </div>
        </div>

        {/* Account Information */}
        <div
          className="
            lg:col-span-2
            rounded-2xl
            border
            border-slate-800/80
            bg-slate-900/60
            p-5
            backdrop-blur-sm
            sm:p-6
          "
        >
          <h2 className="mb-6 text-lg font-semibold text-white">
            Account Information
          </h2>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <InfoCard label="First Name" value={user.firstName} />

            <InfoCard label="Last Name" value={user.lastName} />

            <InfoCard label="Email" value={user.email} />

            <InfoCard
              label="Email Confirmed"
              value={user.emailConfirmed ? "Yes" : "No"}
            />

            <InfoCard label="Account Type" value="Standard" />

            <InfoCard label="Login Method" value="Username / Password" />

            <InfoCard label="Roles" value={user.roles.join(", ")} />

            <div
              className="
                rounded-xl
                border
                border-slate-800
                bg-slate-950/50
                p-4
              "
            >
              <div className="mb-1 text-sm text-slate-500">User ID</div>

              <div className="break-all font-medium text-white">{user.id}</div>
            </div>
          </div>
        </div>
      </section>

      {/* Security */}
      <section
        className="
          rounded-2xl
          border
          border-slate-800/80
          bg-slate-900/60
          p-5
          backdrop-blur-sm
          sm:p-6
        "
      >
        <div className="mb-6 flex items-center gap-3">
          <Shield className="h-5 w-5 text-indigo-400" />

          <h2 className="text-lg font-semibold text-white">Security</h2>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <FeatureCard
            title="Change Password"
            description="Manage your account password."
          />

          <FeatureCard
            title="Active Sessions"
            description="View and manage connected devices."
          />
        </div>
      </section>

      {/* Connected Services */}
      <section
        className="
          rounded-2xl
          border
          border-slate-800/80
          bg-slate-900/60
          p-5
          backdrop-blur-sm
          sm:p-6
        "
      >
        <div className="mb-6 flex items-center gap-3">
          <Mail className="h-5 w-5 text-purple-400" />

          <h2 className="text-lg font-semibold text-white">
            Connected Services
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <SteamIntegrationCard
            initialSteamId={steamProfile.steamId}
            initialConnected={steamProfile.connected}
            initialConnection={steamConnection}
            lastSyncAt={steamProfile.lastSyncAt}
            onConnect={async () => {
              const { authorizationUrl } = await steamApi.beginConnect();
              window.location.assign(authorizationUrl);
            }}
            onTestConnection={async () => {
              const result = await steamApi.testConnection();

              setSteamConnection(result);
              setSteamProfile((current) => ({
                ...current,
                gamesCount: result.gamesCount,
                importedGamesCount: result.importedGamesCount,
                personaName: result.personaName,
                avatarUrl: result.avatarUrl,
                profileUrl: result.profileUrl,
                visibility: result.visibility,
              }));
              setSteamProfileError("");

              return result;
            }}
            onSyncLibrary={async () => {
              const result = await steamApi.syncLibrary();

              setSteamConnection((current) => ({
                ...current,
                success: true,
                gamesCount: result.gamesCount,
                importedGamesCount: result.importedGamesCount,
              }));
              setSteamProfile((current) => ({
                ...current,
                connected: true,
                gamesCount: result.gamesCount,
                importedGamesCount: result.importedGamesCount,
                lastSyncAt: result.lastSyncAt,
              }));

              return result;
            }}
          />
          <BggIntegrationCard
            initialUsername={bggProfile.username}
            initialConnected={bggProfile.connected}
            initialCollectionCount={bggProfile.collectionCount}
            initialImportedGamesCount={bggProfile.importedGamesCount}
            lastSyncAt={null}
            onSave={async (username) => {
              await bggApi.saveUsername(username);

              setBggProfile({
                username,
                connected: false,
                collectionCount: 0,
                importedGamesCount: 0,
              });
              setBggProfileError("");
            }}
            onTestConnection={async () => {
              const result = await bggApi.testConnection();

              setBggProfile((current) => ({
                ...current,
                connected: result.success,
                collectionCount: result.collectionCount,
                importedGamesCount: result.importedGamesCount,
              }));
              setBggProfileError(
                result.success
                  ? ""
                  : "Could not verify your BoardGameGeek account.",
              );

              return result;
            }}
          />

          <ServiceCard
            title="Board Game Arena"
            description="Connect your BGA account."
          />
          <EpicIntegrationCard />
          <XboxIntegrationCard
            initialGamertag={xboxProfile.gamertag}
            initialConnected={xboxProfile.connected}
            onConnect={async () => {
              const { authorizationUrl } = await xboxApi.beginConnect();
              window.location.assign(authorizationUrl);
            }}
          />
          <BgStatsImportCard />
        </div>
        {bggProfileError && (
          <p role="alert" className="mt-4 text-sm text-red-400">
            {bggProfileError}
          </p>
        )}
        {steamProfileError && (
          <p role="alert" className="mt-4 text-sm text-red-400">
            {steamProfileError}
          </p>
        )}
        {xboxProfileError && (
          <p role="alert" className="mt-4 text-sm text-red-400">
            {xboxProfileError}
          </p>
        )}
      </section>

      {/* Future Features */}
      <section
        className="
          rounded-2xl
          border
          border-slate-800/80
          bg-slate-900/60
          p-5
          backdrop-blur-sm
          sm:p-6
        "
      >
        <h2 className="mb-6 text-lg font-semibold text-white">
          Future Features
        </h2>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {[
            "Achievements",
            "Activity History",
            "Last Seen",
            "Premium Membership",
            "Collection Statistics",
            "User Badges",
          ].map((feature) => (
            <div
              key={feature}
              className="
                rounded-xl
                border
                border-slate-800
                bg-slate-950/50
                p-4
                text-slate-300
              "
            >
              {feature}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

type InfoCardProps = {
  label: string;
  value: string;
};

const InfoCard = ({ label, value }: InfoCardProps) => (
  <div
    className="
      rounded-xl
      border
      border-slate-800
      bg-slate-950/50
      p-4
    "
  >
    <div className="mb-1 text-sm text-slate-500">{label}</div>

    <div className="font-medium text-white">{value}</div>
  </div>
);

type FeatureCardProps = {
  title: string;
  description: string;
};

const FeatureCard = ({ title, description }: FeatureCardProps) => (
  <div
    className="
      rounded-xl
      border
      border-slate-800
      bg-slate-950/50
      p-5
    "
  >
    <h3 className="font-medium text-white">{title}</h3>

    <p className="mt-2 text-sm text-slate-400">{description}</p>

    <button
      type="button"
      disabled
      className="
        mt-4
        rounded-xl
        border
        border-slate-700
        px-4
        py-2
        text-sm
        text-slate-500
      "
    >
      Coming Soon
    </button>
  </div>
);

type ServiceCardProps = {
  title: string;
  description: string;
};

const ServiceCard = ({ title, description }: ServiceCardProps) => (
  <div
    className="
      rounded-xl
      border
      border-slate-800
      bg-slate-950/50
      p-5
    "
  >
    <h3 className="font-medium text-white">{title}</h3>

    <p className="mt-2 text-sm text-slate-400">{description}</p>

    <p className="mt-4 text-xs text-slate-500">
      Connection is unavailable until backend support is implemented.
    </p>
  </div>
);
