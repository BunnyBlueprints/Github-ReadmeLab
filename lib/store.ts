import { create } from "zustand";
import { persist } from "zustand/middleware";

export type HeaderUiOption = "gif-banner" | "typing-svg" | "capsule-wave" | "minimal";
export type AboutUiOption = "bullet-list" | "split-gif" | "code-block" | "minimal";
export type SocialsUiOption = "badges" | "icons-only" | "text-pills";
export type TechUiOption = "categorized-badges" | "skill-icons" | "badge-wall";
export type StatsUiOption = "vertical-stack" | "two-column" | "activity-graph" | "summary-cards";
export type ExtrasUiOption = "standard" | "centered-grid" | "compact";
export type DonateUiOption = "badges" | "branded-cards" | "centered-callout";

export interface LocalGifAsset {
  filename: string;
  dataUrl: string;
  base64: string;
}

export interface FetchedGitHubProfile {
  login: string;
  name: string | null;
  avatar_url: string;
  bio: string | null;
  location: string | null;
  company: string | null;
  blog: string | null;
  twitter_username: string | null;
  public_repos: number;
  followers: number;
  following: number;
  html_url: string;
  topLanguages: string[];
}

export interface ProfileState {
  currentStep: number; // 0 = landing, 1..7 = builder sections, 8 = showcase
  username: string;
  fetchedProfile: FetchedGitHubProfile | null;
  localAssets: Record<string, LocalGifAsset>;
  globalAlign: "left" | "center";

  header: {
    ui: HeaderUiOption;
    greeting: string;
    subtitle: string;
    gifUrl: string;
    gifWidth: number;
    gifFullWidth: boolean;
    typingLines: string;
    typingColor: string;
    capsuleColor: string;
    capsuleText: string;
  };

  about: {
    ui: AboutUiOption;
    content: string;
    sideGifUrl: string;
    sideGifWidth: number;
  };

  socials: {
    ui: SocialsUiOption;
    badgeStyle: "for-the-badge" | "flat" | "flat-square" | "plastic";
    values: Record<string, string>;
  };

  tech: {
    ui: TechUiOption;
    badgeStyle: "for-the-badge" | "flat" | "flat-square" | "plastic";
    skillIconsTheme: "dark" | "light";
    selected: string[]; // array of markdown badge strings from techData
  };

  stats: {
    ui: StatsUiOption;
    theme: string;
    border: boolean;
    lifetimeCommits: boolean;
    privateCommits: boolean;
    showStats: boolean;
    showStreak: boolean;
    showTopLangs: boolean;
    showActivityGraph: boolean;
  };

  extras: {
    ui: ExtrasUiOption;
    trophyEnabled: boolean;
    trophyTheme: string;
    trophyBorder: boolean;
    trophyBackground: boolean;
    visitorsEnabled: boolean;
    visitorsColor: string;
    visitorsIcon: string;
    quoteEnabled: boolean;
    quoteTheme: string;
    quoteLayout: "horizontal" | "vertical";
    topRepoEnabled: boolean;
    topRepoTheme: string;
    dividerGifEnabled: boolean;
    dividerGifUrl: string;
    footerGifEnabled: boolean;
    footerGifUrl: string;
    footerGifWidth: number;
  };

  donate: {
    ui: DonateUiOption;
    buymeacoffee: string;
    paypal: string;
    patreon: string;
    kofi: string;
    githubSponsors: string;
  };

  // Actions
  setStep: (step: number) => void;
  setUsername: (username: string) => void;
  setGlobalAlign: (align: "left" | "center") => void;
  hydrateFromProfile: (profile: FetchedGitHubProfile, autoTechUrls: string[]) => void;
  updateHeader: (patch: Partial<ProfileState["header"]>) => void;
  updateAbout: (patch: Partial<ProfileState["about"]>) => void;
  setSocialValue: (id: string, val: string) => void;
  updateSocialsConfig: (patch: Partial<Omit<ProfileState["socials"], "values">>) => void;
  toggleTech: (url: string) => void;
  updateTechConfig: (patch: Partial<Omit<ProfileState["tech"], "selected">>) => void;
  updateStats: (patch: Partial<ProfileState["stats"]>) => void;
  updateExtras: (patch: Partial<ProfileState["extras"]>) => void;
  updateDonate: (patch: Partial<ProfileState["donate"]>) => void;
  registerLocalAsset: (asset: LocalGifAsset) => void;
  resetBuilder: () => void;
  resetAll: () => void;
}

const initialState = {
  currentStep: 0,
  username: "",
  fetchedProfile: null,
  localAssets: {} as Record<string, LocalGifAsset>,
  globalAlign: "left" as const,

  header: {
    ui: "gif-banner" as HeaderUiOption,
    greeting: "Hi there, I'm",
    subtitle:
      "👀 Passionate about creative and functional programming.\n🌱 A Full-Stack Developer exploring modern web technologies.\n⚡ Code. Build. Innovate. Repeat.",
    gifUrl: "https://media.giphy.com/media/RbDKaczqWovIugyJmW/giphy.gif",
    gifWidth: 600,
    gifFullWidth: true,
    typingLines: "Full Stack Developer;Open Source Contributor;Tech Enthusiast",
    typingColor: "36BCF7",
    capsuleColor: "gradient",
    capsuleText: "",
  },

  about: {
    ui: "bullet-list" as AboutUiOption,
    content: "",
    sideGifUrl: "https://media.giphy.com/media/qgQUggAC3Pfv687qPC/giphy.gif",
    sideGifWidth: 260,
  },

  socials: {
    ui: "badges" as SocialsUiOption,
    badgeStyle: "for-the-badge" as const,
    values: {},
  },

  tech: {
    ui: "categorized-badges" as TechUiOption,
    badgeStyle: "for-the-badge" as const,
    skillIconsTheme: "dark" as const,
    selected: [],
  },

  stats: {
    ui: "vertical-stack" as StatsUiOption,
    theme: "radical",
    border: true,
    lifetimeCommits: false,
    privateCommits: false,
    showStats: true,
    showStreak: true,
    showTopLangs: true,
    showActivityGraph: true,
  },

  extras: {
    ui: "standard" as ExtrasUiOption,
    trophyEnabled: false,
    trophyTheme: "radical",
    trophyBorder: true,
    trophyBackground: false,
    visitorsEnabled: true,
    visitorsColor: "cyan",
    visitorsIcon: "default",
    quoteEnabled: false,
    quoteTheme: "radical",
    quoteLayout: "horizontal" as const,
    topRepoEnabled: false,
    topRepoTheme: "dark",
    dividerGifEnabled: false,
    dividerGifUrl:
      "https://user-images.githubusercontent.com/73097560/115834477-dbab4500-a447-11eb-908a-139a6edaec5c.gif",
    footerGifEnabled: false,
    footerGifUrl: "https://media.giphy.com/media/JIX9t2j0ZTN9S/giphy.gif",
    footerGifWidth: 220,
  },

  donate: {
    ui: "badges" as DonateUiOption,
    buymeacoffee: "",
    paypal: "",
    patreon: "",
    kofi: "",
    githubSponsors: "",
  },
};

export const useProfileStore = create<ProfileState>()(
  persist(
    (set) => ({
      ...initialState,

      setStep: (step) => set({ currentStep: step }),
      setUsername: (username) => set({ username }),
      setGlobalAlign: (globalAlign) => set({ globalAlign }),

      hydrateFromProfile: (profile, autoTechUrls) =>
        set((state) => {
          const displayName = profile.name || profile.login;
          const lines: string[] = [];
          if (profile.bio) lines.push(`💫 ${profile.bio}`);
          if (profile.company) lines.push(`🏢 Working at **${profile.company}**`);
          if (profile.location) lines.push(`📍 Based in **${profile.location}**`);
          if (profile.blog) lines.push(`🌐 Check out my site: ${profile.blog}`);

          const nextSocials = { ...state.socials.values };
          if (profile.twitter_username && !nextSocials.x) {
            nextSocials.x = profile.twitter_username;
          }
          if (profile.blog && !nextSocials.portfolio) {
            nextSocials.portfolio = profile.blog.startsWith("http")
              ? profile.blog
              : `https://${profile.blog}`;
          }

          return {
            username: profile.login,
            fetchedProfile: profile,
            header: {
              ...state.header,
              greeting: `Hi there, I'm ${displayName}`,
              subtitle: profile.bio || state.header.subtitle,
              capsuleText: displayName,
            },
            about: {
              ...state.about,
              content: state.about.content || lines.join("\n"),
            },
            socials: {
              ...state.socials,
              values: nextSocials,
            },
            tech: {
              ...state.tech,
              selected:
                state.tech.selected.length > 0 ? state.tech.selected : autoTechUrls,
            },
          };
        }),

      updateHeader: (patch) =>
        set((state) => ({ header: { ...state.header, ...patch } })),
      updateAbout: (patch) =>
        set((state) => ({ about: { ...state.about, ...patch } })),
      setSocialValue: (id, val) =>
        set((state) => ({
          socials: {
            ...state.socials,
            values: { ...state.socials.values, [id]: val },
          },
        })),
      updateSocialsConfig: (patch) =>
        set((state) => ({ socials: { ...state.socials, ...patch } })),
      toggleTech: (url) =>
        set((state) => {
          const exists = state.tech.selected.includes(url);
          return {
            tech: {
              ...state.tech,
              selected: exists
                ? state.tech.selected.filter((u) => u !== url)
                : [...state.tech.selected, url],
            },
          };
        }),
      updateTechConfig: (patch) =>
        set((state) => ({ tech: { ...state.tech, ...patch } })),
      updateStats: (patch) =>
        set((state) => ({ stats: { ...state.stats, ...patch } })),
      updateExtras: (patch) =>
        set((state) => ({ extras: { ...state.extras, ...patch } })),
      updateDonate: (patch) =>
        set((state) => ({ donate: { ...state.donate, ...patch } })),
      registerLocalAsset: (asset) =>
        set((state) => ({
          localAssets: { ...state.localAssets, [asset.dataUrl]: asset },
        })),
      resetBuilder: () =>
        set((state) => ({
          ...initialState,
          currentStep: 1,
          username: state.username,
          fetchedProfile: state.fetchedProfile,
        })),
      resetAll: () => set(initialState),
    }),
    {
      name: "readmelab-storage",
      partialize: (state) => {
        const { localAssets: _omitted, ...rest } = state;
        return rest;
      },
    }
  )
);
