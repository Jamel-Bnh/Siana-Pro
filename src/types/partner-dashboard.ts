export type PartnerDashboardVerificationStatus = "pending" | "approved" | "rejected";

export type PartnerDashboardMenuIconKey =
  | "layout-grid"
  | "briefcase"
  | "file-text"
  | "calendar"
  | "shield-check"
  | "message-square"
  | "user-circle"
  | "history"
  | "bar-chart-3"
  | "scale"
  | "wallet"
  | "bell";

export interface PartnerDashboardMenuItem {
  label: string;
  href: string;
  icon_key: PartnerDashboardMenuIconKey;
}

export interface PartnerDashboardSidebar {
  brand_title: string;
  brand_subtitle: string;
  availability_text: string;
  availability_href: string;
  help_text: string;
  help_href: string;
  logout_text: string;
  menu: PartnerDashboardMenuItem[];
}

export interface PartnerDashboardSummary {
  monthly_revenue_eur: number;
  completed_interventions: number;
  performance_score: number;
  reviews_count: number;
  monthly_goal: number;
  monthly_goal_progress: number;
  urgent_missions_count: number;
  zone_status: string;
}

export interface PartnerDashboardScheduleItem {
  order_id: number;
  time_label: string;
  duration_label: string;
  type_label: string;
  client_name: string;
  title: string;
  address: string;
  urgent: boolean;
}

export interface PartnerDashboardTodoItem {
  order_id: number;
  badge_label: string;
  title: string;
  client_name: string;
  action_label: string;
  action_href: string;
  is_new: boolean;
}

export interface PartnerDashboardData {
  greeting_name: string;
  date_label: string;
  verification_status: PartnerDashboardVerificationStatus;
  summary: PartnerDashboardSummary;
  today_schedule: PartnerDashboardScheduleItem[];
  todo_items: PartnerDashboardTodoItem[];
  promotion_title: string;
  promotion_text: string;
  promotion_cta_label: string;
  promotion_cta_href: string;
  sidebar: PartnerDashboardSidebar;
}
