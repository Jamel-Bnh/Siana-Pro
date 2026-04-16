export type NotificationKey = "reservation" | "messages" | "offers";
export type NotificationChannel = "email" | "sms" | "push";

export type NotificationState = Record<
  NotificationKey,
  Record<NotificationChannel, boolean>
>;

export interface SelectOption {
  label: string;
  value: string;
}

export interface ParamUserProfile {
  id: number;
  username: string;
  email: string;
  names: string;
  provider?: string;
  role?: { id: number; name: string };
  status?: string;
  delegation?: {
    id: number;
    name: string;
    district?: { id: number; name: string };
  };
}
