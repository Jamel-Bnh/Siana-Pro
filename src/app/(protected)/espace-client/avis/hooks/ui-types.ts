import type { ReviewStatus } from "./useMesAvis";

export type FilterKey = "all" | ReviewStatus;
export type SortKey = "recent" | "oldest" | "rating_desc" | "rating_asc";

export type EditorState = {
  mode: "create" | "edit";
  reviewId?: string;
  partnerId: number | null;
  rating: number;
  comment: string;
};