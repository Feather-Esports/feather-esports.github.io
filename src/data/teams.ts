export type PlayerRole = "tank" | "damage" | "support" | "flex"
export type StaffRole = "manager" | "captain" | "headCoach" | "coach"
export type PlatformType = "pc" | "console" | "mixed"

export type TeamPlayer = {
  username: string
  country: string
  role: PlayerRole
  sub?: boolean
  dnp?: boolean
}

export type TeamStaff = {
  username: string
  country: string
  role: StaffRole
}

export type TeamResult = {
  opponent: string
  score: string
  outcome: "win" | "loss"
}

export type Team = {
  id: string
  name: string
  region: string
  color: string
  platform: PlatformType
  skillTier: string
  players: TeamPlayer[]
  staff: TeamStaff[]
}

export type TeamRegion = {
  id: string
  label: string
  icon: string
  color: string
  teams: Team[]
}

export const teamRegions: TeamRegion[] = [
  {
    id: "emea",
    label: "teams.regions.emea",
    icon: "pixel:globe-americas-solid",
    color: "#92E63E",
    teams: [
      {
        id: "skyflock",
        name: "SkyFlock",
        region: "EMEA",
        color: "#FFFFFF",
        platform: "console",
        skillTier: "Open",
        players: [
          { username: "Galaxy", country: "ru", role: "tank" },
          { username: "iceliq", country: "ru", role: "damage" },
          { username: "indra", country: "so", role: "damage" },
          { username: "IZUYA", country: "fr", role: "support" },
          { username: "Arik", country: "ru", role: "support" },
        ],
        staff: [
          { username: "Kepler", country: "dz", role: "manager" },
          { username: "Galaxy", country: "ru", role: "captain" },
        ],
      },
      {
        id: "sugargliders",
        name: "Sugargliders",
        region: "EMEA",
        color: "#FFE2B8",
        platform: "pc",
        skillTier: "Inter",
        players: [
          { username: "ANBou", country: "se", role: "tank" },
          { username: "Hori", country: "gb", role: "damage" },
          { username: "Joopering", country: "gb", role: "damage" },
          { username: "veintidosimon", country: "do", role: "support" },
          { username: "Mashiro", country: "se", role: "support" },
        ],
        staff: [
          { username: "Hori", country: "gb", role: "manager" },
          { username: "Sid", country: "gb", role: "manager" },
          { username: "Hambal", country: "sa", role: "coach" },
        ],
      },
      {
        id: "swift",
        name: "Swift",
        region: "EMEA",
        color: "#D92A2A",
        platform: "pc",
        skillTier: "Open",
        players: [
          { username: "Mojo", country: "gb", role: "tank" },
          { username: "jop", country: "gb", role: "damage" },
          { username: "Snow", country: "es", role: "damage" },
          { username: "Luna", country: "de", role: "support" },
          { username: "Sasha", country: "dk", role: "support", sub: true },
          { username: "Aj", country: "sa", role: "support" },
        ],
        staff: [
          { username: "Luna", country: "de", role: "manager" },
          { username: "Luna", country: "de", role: "captain" },
          { username: "Lampy", country: "no", role: "coach" },
        ],
      },
      {
        id: "penguin",
        name: "Penguin",
        region: "EMEA",
        color: "#77CFE7",
        platform: "pc",
        skillTier: "Open",
        players: [
          { username: "Divine", country: "us", role: "tank" },
          { username: "kay", country: "gb", role: "damage" },
          { username: "pawsome", country: "xx", role: "support" },
          { username: "Violet", country: "de", role: "support" },
          { username: "fifi", country: "pl", role: "flex", sub: true },
        ],
        staff: [
          { username: "Aj", country: "sa", role: "manager" },
          { username: "Divine", country: "us", role: "captain" },
          { username: "Aristophanes", country: "xx", role: "coach" },
        ],
      },
      {
        id: "nightwing",
        name: "Nightwing",
        region: "EMEA",
        color: "#5C33EE",
        platform: "pc",
        skillTier: "Open",
        players: [],
        staff: [
          { username: "Kepler", country: "dz", role: "manager" },
          { username: "yiruzu", country: "de", role: "manager" },
          { username: "Aubstacle", country: "us", role: "coach" },
        ],
      },
      {
        id: "dxf",
        name: "Dystopia x Feather",
        region: "EMEA",
        color: "#1ABC9C",
        platform: "mixed",
        skillTier: "4.2K",
        players: [
          { username: "Kepler", country: "dz", role: "tank" },
          { username: "yiruzu", country: "de", role: "damage" },
          { username: "Note", country: "xx", role: "damage" },
          { username: "Aksar", country: "xx", role: "damage" },
          { username: "Sasha", country: "dk", role: "support" },
          { username: "Invicta", country: "xx", role: "support" },
          { username: "Alchxmist", country: "xx", role: "support" },
          { username: "Ravnge", country: "gb", role: "flex" },
          { username: "Yuri", country: "nl", role: "flex" },
          { username: "Genesis", country: "us", role: "flex" },
        ],
        staff: [
          { username: "Kepler", country: "dz", role: "manager" },
          { username: "Ravnge", country: "gb", role: "manager" },
          { username: "Lampy", country: "no", role: "coach" },
        ],
      },
      {
        id: "robin",
        name: "Robin",
        region: "EMEA",
        color: "#E28DB9",
        platform: "pc",
        skillTier: "4.2K",
        players: [
          { username: "Luna", country: "de", role: "damage" },
          { username: "Kepler", country: "dz", role: "damage" },
          { username: "hori", country: "gb", role: "flex" },
          { username: "Genesis", country: "us", role: "flex" },
          { username: "Sasha", country: "dk", role: "flex" },
          { username: "yiruzu", country: "de", role: "flex" },
          { username: "Aj", country: "sa", role: "flex" },
        ],
        staff: [{ username: "Luna", country: "de", role: "manager" }],
      },
      {
        id: "duck",
        name: "Duck",
        region: "EMEA",
        color: "#F5AC46",
        platform: "mixed",
        skillTier: "3.7K",
        players: [
          { username: "Poikrz", country: "xx", role: "tank" },
          { username: "Callson", country: "xx", role: "damage" },
          { username: "Playback", country: "xx", role: "damage" },
          { username: "ZOOOM", country: "xx", role: "support" },
          { username: "ornatecircle", country: "xx", role: "support" },
        ],
        staff: [
          { username: "Callson", country: "xx", role: "manager" },
          { username: "F9f9", country: "xx", role: "coach" },
          { username: "Sasha", country: "dk", role: "coach" },
        ],
      },
      {
        id: "canary",
        name: "Canary",
        region: "EMEA",
        color: "#CC92E6",
        platform: "pc",
        skillTier: "3.5K",
        players: [
          { username: "joury", country: "xx", role: "tank" },
          { username: "Alex", country: "dk", role: "damage" },
          { username: "Pinkie", country: "dz", role: "support" },
          { username: "isa", country: "se", role: "flex" },
        ],
        staff: [
          { username: "Yuri", country: "nl", role: "manager" },
          { username: "Youseff", country: "ps", role: "coach" },
        ],
      },
      {
        id: "pigeon",
        name: "Pigeon",
        region: "EMEA",
        color: "#C7C7C7",
        platform: "mixed",
        skillTier: "3.3K",
        players: [
          { username: "CDN", country: "ro", role: "damage" },
          { username: "Ari", country: "xx", role: "damage" },
          { username: "Engel", country: "de", role: "support" },
        ],
        staff: [
          { username: "hori", country: "gb", role: "manager" },
          { username: "CDN", country: "ro", role: "captain" },
          { username: "Luna", country: "de", role: "coach" },
          { username: "hori", country: "gb", role: "coach" },
        ],
      },
    ],
  },
  {
    id: "na",
    label: "teams.regions.na",
    icon: "pixel:globe-americas-solid",
    color: "#E75555",
    teams: [
      {
        id: "raven",
        name: "Raven",
        region: "NA",
        color: "#3364EE",
        platform: "pc",
        skillTier: "Inter",
        players: [
          { username: "bryant", country: "us", role: "tank" },
          { username: "oops", country: "us", role: "tank" },
          { username: "Kersite", country: "us", role: "damage" },
          { username: "Alaska", country: "xx", role: "damage" },
          { username: "Eli", country: "us", role: "damage", sub: true },
          { username: "Genesis", country: "us", role: "support" },
          { username: "Starkiller", country: "us", role: "support" },
        ],
        staff: [
          { username: "Genesis", country: "us", role: "manager" },
          { username: "Kepler", country: "dz", role: "manager" },
          { username: "Kersite", country: "us", role: "captain" },
          { username: "Aubstacle", country: "us", role: "coach" },
        ],
      },
      {
        id: "crow",
        name: "Crow",
        region: "NA",
        color: "#7C1AC7",
        platform: "pc",
        skillTier: "Open",
        players: [
          { username: "Crow", country: "xx", role: "tank" },
          { username: "rei", country: "xx", role: "support" },
        ],
        staff: [
          { username: "Spinda", country: "us", role: "manager" },
          { username: "Kepler", country: "dz", role: "manager" },
          { username: "Crow", country: "xx", role: "captain" },
          { username: "Aubstacle", country: "us", role: "coach" },
        ],
      },
      {
        id: "pelican",
        name: "Pelican",
        region: "NA",
        color: "#2C6E51",
        platform: "pc",
        skillTier: "3.5K",
        players: [
          { username: "pizzabot", country: "us", role: "tank", sub: true },
          { username: "MOJO", country: "xx", role: "damage", sub: true },
          { username: "Holly", country: "us", role: "support", sub: true },
          { username: "autumn", country: "us", role: "support", sub: true },
        ],
        staff: [
          { username: "femsick", country: "ie", role: "manager" },
          { username: "pizzabot", country: "us", role: "captain" },
          { username: "Jubs", country: "ca", role: "coach" },
        ],
      },
    ],
  },
  {
    id: "sa",
    label: "teams.regions.sa",
    icon: "pixel:globe-americas-solid",
    color: "#F8B575",
    teams: [],
  },
  {
    id: "oce",
    label: "teams.regions.oce",
    icon: "pixel:globe-americas-solid",
    color: "#50ACF3",
    teams: [],
  },
]
