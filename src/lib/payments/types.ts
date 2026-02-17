export interface PaymentSessionParams {
  amount: number; // in smallest currency unit (paise/cents)
  currency: string;
  projectId: string;
  milestoneId: string;
  customerEmail: string;
  customerName: string;
  description: string;
  successUrl: string;
  cancelUrl: string;
  metadata?: Record<string, string>;
}

export interface PaymentSessionResult {
  sessionId: string;
  url: string; // redirect URL
  provider: "stripe" | "razorpay";
}

export interface WebhookEvent {
  type: "payment.completed" | "payment.failed" | "payment.refunded";
  provider: "stripe" | "razorpay";
  sessionId: string;
  amount: number;
  currency: string;
  metadata: Record<string, string>;
  raw: unknown;
}

export interface PaymentProvider {
  createSession(params: PaymentSessionParams): Promise<PaymentSessionResult>;
  verifyWebhook(request: Request): Promise<WebhookEvent | null>;
}
