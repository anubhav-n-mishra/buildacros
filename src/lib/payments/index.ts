import type { PaymentProvider } from "./types";
import { StripeProvider } from "./stripe";
import { RazorpayProvider } from "./razorpay";

export type ProviderName = "stripe" | "razorpay";

const providers: Record<ProviderName, PaymentProvider> = {
  stripe: new StripeProvider(),
  razorpay: new RazorpayProvider(),
};

export function getPaymentProvider(name: ProviderName = "stripe"): PaymentProvider {
  return providers[name];
}

export { type PaymentProvider, type PaymentSessionParams, type PaymentSessionResult, type WebhookEvent } from "./types";
