export type HelpCenterIconKey =
  | "shield-check"
  | "calendar-clock"
  | "credit-card"
  | "user-cog"
  | "alert-triangle";

export type HelpCenterSupportChannelType = "chat" | "phone" | "email";

export interface HelpCenterCategory {
  title: string;
  description: string;
  articles: number;
  icon: HelpCenterIconKey;
  accent: string;
  badge: string;
  large?: boolean;
}

export interface HelpCenterFaqItem {
  question: string;
  answer: string;
}

export interface HelpCenterStat {
  value: string;
  label: string;
}

export interface HelpCenterSupportChannel {
  type: HelpCenterSupportChannelType;
  title: string;
  description: string;
  action_label: string;
}

export interface HelpCenterResponse {
  categories: HelpCenterCategory[];
  faq_items: HelpCenterFaqItem[];
  stats: HelpCenterStat[];
  support_channels: HelpCenterSupportChannel[];
}