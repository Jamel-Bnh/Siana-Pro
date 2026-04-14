export type PaymentMethodType = "card" | "wallet";

export interface SavedPaymentMethod {
  id: number;
  user_id: number;
  type: PaymentMethodType;
  provider: string;
  label: string;
  last4: string;
  exp_month: string;
  exp_year: string;
  wallet_email: string;
  wallet_phone: string;
  is_default: boolean;
  created_at: number;
  updated_at: number;
}
