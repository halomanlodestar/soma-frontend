import type { SomaMembershipMode } from "@/gql/graphql";

export interface Soma {
  id: string;
  name: string;
  slug: string;
  description: string;
  memberCount: number;
  membershipMode?: SomaMembershipMode;
  weeklyVisitorCount: number;
  coverUrl?: string;
}
