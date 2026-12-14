import * as v from "valibot";
import { type CatalogFolderDbType } from "api";
import { cardSortByValues, cardSortDirectionValues } from "./card-query.ts";

const stringToNumber = v.pipe(v.string(), v.transform(Number), v.number());

const cardFilterSortBySchema = v.optional(v.picklist(cardSortByValues));
const cardFilterDirectionSchema = v.optional(
  v.picklist(cardSortDirectionValues),
);

const mainRouteSchema = v.object({
  type: v.literal("main"),
});

const leaderboardRouteSchema = v.object({
  type: v.literal("leaderboard"),
});

const deckPreviewRouteSchema = v.object({
  type: v.literal("deckPreview"),
  deckId: v.string(),
});

const deckFormRouteSchema = v.object({
  type: v.literal("deckForm"),
  deckId: v.optional(v.string()),
  folderId: v.optional(v.string()),
  folderName: v.optional(v.string()),
  cardId: v.optional(v.union([stringToNumber, v.literal("new")])),
  sortBy: cardFilterSortBySchema,
  sortDirection: cardFilterDirectionSchema,
  searchText: v.optional(v.string()),
});

const ankiImportRouteSchema = v.object({
  type: v.literal("ankiImport"),
});

const cardListRouteSchema = v.object({
  type: v.literal("cardList"),
  deckId: v.string(),
  sortBy: cardFilterSortBySchema,
  sortDirection: cardFilterDirectionSchema,
  searchText: v.optional(v.string()),
});

const cardListPreviewRouteSchema = v.object({
  type: v.literal("cardListPreview"),
  deckId: v.string(),
  sortBy: cardFilterSortBySchema,
  sortDirection: cardFilterDirectionSchema,
  searchText: v.optional(v.string()),
});

const speakingCardsRouteSchema = v.object({
  type: v.literal("speakingCards"),
  deckId: v.string(),
});

const cardPreviewRouteSchema = v.object({
  type: v.literal("cardPreviewId"),
  cardId: stringToNumber,
  deckId: v.string(),
});

const folderFormRouteSchema = v.object({
  type: v.literal("folderForm"),
  folderId: v.optional(v.string()),
});

const folderPreviewRouteSchema = v.object({
  type: v.literal("folderPreview"),
  folderId: v.string(),
});

const reviewAllRouteSchema = v.object({
  type: v.literal("reviewAll"),
});

const reviewCustomRouteSchema = v.object({
  type: v.literal("reviewCustom"),
});

const deckCatalogRouteSchema = v.object({
  type: v.literal("deckCatalog"),
  availableIn: v.optional(v.string()),
  categoryId: v.optional(v.string()),
});

const plansRouteSchema = v.object({
  type: v.literal("plans"),
  planType: v.literal("pro"),
});

const freezeCardsRouteSchema = v.object({
  type: v.literal("freezeCards"),
});

const dailyCardLimitRouteSchema = v.object({
  type: v.literal("dailyCardLimit"),
});

const notificationsRouteSchema = v.object({
  type: v.literal("notifications"),
});

const userStatisticsRouteSchema = v.object({
  type: v.literal("userStatistics"),
});

const userStatisticsDailyRouteSchema = v.object({
  type: v.literal("userStatisticsDaily"),
});

const teacherStatisticsRouteSchema = v.object({
  type: v.literal("teacherStatistics"),
});

const teacherStatisticsListRouteSchema = v.object({
  type: v.literal("teacherStatisticsList"),
  listType: v.picklist(["students", "decks"]),
});

const browserLoginRouteSchema = v.object({
  type: v.literal("browserLogin"),
});

const userSettingsRouteSchema = v.object({
  type: v.literal("userSettings"),
  index: stringToNumber,
});

const mcpSettingsRouteSchema = v.object({
  type: v.literal("mcpSettings"),
});

const globalSearchRouteSchema = v.object({
  type: v.literal("globalSearch"),
});

const aboutRouteSchema = v.object({
  type: v.literal("about"),
});

const sharedDeckNotFoundRouteSchema = v.object({
  type: v.literal("sharedDeckNotFound"),
});

export const routeSchema = v.union([
  mainRouteSchema,
  leaderboardRouteSchema,
  v.object({ type: v.literal("leaderboardStatistics") }),
  deckPreviewRouteSchema,
  deckFormRouteSchema,
  ankiImportRouteSchema,
  cardListRouteSchema,
  cardListPreviewRouteSchema,
  speakingCardsRouteSchema,
  cardPreviewRouteSchema,
  folderFormRouteSchema,
  folderPreviewRouteSchema,
  reviewAllRouteSchema,
  reviewCustomRouteSchema,
  deckCatalogRouteSchema,
  plansRouteSchema,
  freezeCardsRouteSchema,
  dailyCardLimitRouteSchema,
  notificationsRouteSchema,
  userStatisticsRouteSchema,
  userStatisticsDailyRouteSchema,
  teacherStatisticsRouteSchema,
  teacherStatisticsListRouteSchema,
  browserLoginRouteSchema,
  userSettingsRouteSchema,
  mcpSettingsRouteSchema,
  globalSearchRouteSchema,
  aboutRouteSchema,
  sharedDeckNotFoundRouteSchema,
]);

type RouteWithoutState = v.InferOutput<typeof routeSchema>;

export type Route = RouteWithoutState & {
  state?: {
    folder?: CatalogFolderDbType;
  };
};
export type DeckFormRoute = Extract<Route, { type: "deckForm" }>;

export const authOptionalScreenTypes: Route["type"][] = [
  "about",
  "browserLogin",
];

export const withoutRouteState = (route: Route): RouteWithoutState => {
  const { state: _state, ...routeWithoutState } = route;
  return routeWithoutState as RouteWithoutState;
};
