export const StairsViews = {
  WOOD: "WOOD",
  STEEL: "STEEL",
  COMBO: "COMBO",
  ALL: "ALL",
} as const;

export type StairType = (typeof StairsViews)[keyof typeof StairsViews];

export interface Stair {
  id: number | string;
  name: string;
  steps?: string;
  fence?: string;
  time?: string;
  price?: string;
  image?: string[];
  coverImage?: string;
  type: StairType;
}

const STAIRS_API_URL =
  process.env.NEXT_PUBLIC_STAIRS_API_URL ?? "http://localhost:3010/stairs";
const STAIRS_API_ORIGIN = (() => {
  try {
    return new URL(STAIRS_API_URL).origin;
  } catch {
    return "http://localhost:3010";
  }
})();

const toAbsoluteImageUrl = (src: string): string => {
  const trimmed = src.trim();
  if (!trimmed) return trimmed;
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  if (trimmed.startsWith("/stairs-images/")) {
    return `${STAIRS_API_ORIGIN}${trimmed}`;
  }
  if (trimmed.startsWith("/uploads/")) {
    return `${STAIRS_API_ORIGIN}${trimmed}`;
  }
  return trimmed;
};

const isStairType = (value: unknown): value is StairType =>
  typeof value === "string" &&
  (value === StairsViews.WOOD ||
    value === StairsViews.STEEL ||
    value === StairsViews.COMBO ||
    value === StairsViews.ALL);

const normalizeImage = (value: unknown): string[] | undefined => {
  if (Array.isArray(value)) {
    const images = value
      .filter((img): img is string => typeof img === "string")
      .map(toAbsoluteImageUrl);
    return images.length > 0 ? images : undefined;
  }
  if (typeof value === "string") {
    const normalized = toAbsoluteImageUrl(value);
    return normalized ? [normalized] : undefined;
  }
  return undefined;
};

const toText = (value: unknown): string | undefined =>
  typeof value === "string" && value.trim() !== "" ? value : undefined;

const normalizeStair = (item: unknown, index: number): Stair | null => {
  if (!item || typeof item !== "object") return null;
  const stair = item as Record<string, unknown>;

  const id = stair.id ?? index + 1;
  const name = toText(stair.name) ?? `Лестница ${index + 1}`;
  const type = isStairType(stair.type) ? stair.type : StairsViews.ALL;
  const image = normalizeImage(stair.image ?? stair.images);

  return {
    id: typeof id === "number" || typeof id === "string" ? id : index + 1,
    name,
    steps: toText(stair.steps),
    fence: toText(stair.fence),
    time: toText(stair.time),
    price:
      typeof stair.price === "number"
        ? String(stair.price)
        : toText(stair.price),
    image,
    coverImage: image?.[0],
    type,
  };
};

export async function fetchStairs(): Promise<Stair[]> {
  try {
    const response = await fetch(STAIRS_API_URL, {
      method: "GET",
      cache: "no-store",
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch stairs: ${response.status}`);
    }

    const payload: unknown = await response.json();
    if (!Array.isArray(payload)) return [];

    return payload
      .map((item, index) => normalizeStair(item, index))
      .filter((item): item is Stair => item !== null);
  } catch (error) {
    console.error("Failed to load stairs from API", error);
    return [];
  }
}
