import { apiClient } from "@/lib/api-client";
import type { SavedPaymentMethod } from "@/types/billing";

type PaymentMethodsResponse = {
  status: string;
  data: SavedPaymentMethod[];
};

export async function listPaymentMethods(): Promise<SavedPaymentMethod[]> {
  const response =
    await apiClient.get<PaymentMethodsResponse>("/api/user/payment-methods");
  return response.data.data ?? [];
}

export async function getDefaultPaymentMethodId(): Promise<number | null> {
  const methods = await listPaymentMethods();
  return methods.find((method) => method.is_default)?.id ?? methods[0]?.id ?? null;
}

export function describePaymentMethod(method: SavedPaymentMethod): string {
  if (method.type === "wallet") {
    return method.wallet_email || method.wallet_phone || method.provider || "Wallet";
  }

  const suffix = method.last4 ? `**** ${method.last4}` : method.provider || "Carte";
  const expiry =
    method.exp_month && method.exp_year
      ? `Exp ${method.exp_month}/${method.exp_year}`
      : "";

  return [suffix, expiry].filter(Boolean).join(" · ");
}
