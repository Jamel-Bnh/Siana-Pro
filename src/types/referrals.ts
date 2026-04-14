export type ReferralStatus = "pending" | "completed";

export interface ReferralInviteItem {
  id: number;
  referred_user_id: number;
  name: string;
  email: string;
  status: ReferralStatus;
  reward_amount: number;
  created_at: number;
  completed_at?: number;
}

export interface ReferralDashboard {
  referral_code: string;
  invite_url: string;
  wallet_balance: number;
  total_earned: number;
  pending_count: number;
  completed_count: number;
  invites: ReferralInviteItem[];
}
