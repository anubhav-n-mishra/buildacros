import Razorpay from "razorpay";
import crypto from "crypto";
import type {
  PaymentProvider,
  PaymentSessionParams,
  PaymentSessionResult,
  WebhookEvent,
} from "./types";

let _razorpay: Razorpay | null = null;

function getRazorpay(): Razorpay {
  if (!_razorpay) {
    _razorpay = new Razorpay({
      key_id: process.env.RAZORPAY_KEY_ID!,
      key_secret: process.env.RAZORPAY_KEY_SECRET!,
    });
  }
  return _razorpay;
}

export class RazorpayProvider implements PaymentProvider {
  async createSession(params: PaymentSessionParams): Promise<PaymentSessionResult> {
    const order = await getRazorpay().orders.create({
      amount: params.amount,
      currency: params.currency.toUpperCase(),
      receipt: `${params.projectId}_${params.milestoneId}`,
      notes: {
        project_id: params.projectId,
        milestone_id: params.milestoneId,
        customer_email: params.customerEmail,
        customer_name: params.customerName,
        ...params.metadata,
      },
    });

    // Razorpay uses client-side checkout, so we return the order ID
    // The frontend will handle the Razorpay checkout modal
    return {
      sessionId: order.id,
      url: "", // Razorpay uses client-side modal, no redirect URL
      provider: "razorpay",
    };
  }

  async verifyWebhook(request: Request): Promise<WebhookEvent | null> {
    const body = await request.text();
    const signature = request.headers.get("x-razorpay-signature");

    if (!signature) return null;

    const expectedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_WEBHOOK_SECRET!)
      .update(body)
      .digest("hex");

    if (signature !== expectedSignature) return null;

    const payload = JSON.parse(body);
    const event = payload.event;

    switch (event) {
      case "payment.captured": {
        const payment = payload.payload.payment.entity;
        return {
          type: "payment.completed",
          provider: "razorpay",
          sessionId: payment.order_id,
          amount: payment.amount,
          currency: payment.currency,
          metadata: payment.notes || {},
          raw: payload,
        };
      }
      case "payment.failed": {
        const payment = payload.payload.payment.entity;
        return {
          type: "payment.failed",
          provider: "razorpay",
          sessionId: payment.order_id,
          amount: payment.amount,
          currency: payment.currency,
          metadata: payment.notes || {},
          raw: payload,
        };
      }
      default:
        return null;
    }
  }
}
