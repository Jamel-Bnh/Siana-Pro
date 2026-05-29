export type ReservationStatus =
  | "pending"
  | "confirmed"
  | "in_progress"
  | "completed"
  | "cancelled";

export type ReservationPaymentStatus = "pending" | "paid" | "failed";

export type OrderFlowType = "reservation" | "quote";

export type OrderQuoteStatus =
  | "none"
  | "requested"
  | "offered"
  | "accepted"
  | "rejected";

export interface OrderUserBrief {
  id: number;
  username: string;
  name: string;
  avatar: string;
}

export interface ReservationOrder {
  id: number;
  customer_id: number;
  customer?: OrderUserBrief;
  partner_id: number;
  partner?: OrderUserBrief;
  service_id: number;
  service_label: string;
  flow_type: OrderFlowType;
  status: ReservationStatus;
  address: string;
  geo_location: string;
  notes: string;
  scheduled_at: number;
  completed_at: number;
  total_price: number;
  requested_budget: number;
  quote_status: OrderQuoteStatus;
  quote_images: string[];
  quote_response: string;
  quote_responded_at: number;
  payment_status: ReservationPaymentStatus;
  payment_method: string;
  payment_reference: string;
  paid_at: number;
  invoice_number: string;
  created_at: number;
  updated_at: number;
}

export interface ReservationInvoice {
  order_id: number;
  invoice_number: string;
  service_id: number;
  service_label: string;
  flow_type: OrderFlowType;
  amount: number;
  payment_status: ReservationPaymentStatus;
  payment_method: string;
  payment_reference: string;
  paid_at: number;
  issued_at: number;
  address: string;
  notes: string;
  scheduled_at: number;
}

export interface KonnectPaymentSession {
  order: ReservationOrder;
  pay_url?: string;
  payment_ref?: string;
  payment_status?: ReservationPaymentStatus;
}

export interface KonnectPaymentSessionResponse {
  status: string;
  data: KonnectPaymentSession;
}
