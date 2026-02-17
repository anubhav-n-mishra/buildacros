import Stripe from "stripe";
import type {
  PaymentProvider,
  PaymentSessionParams,
  PaymentSessionResult,
  WebhookEvent,
} from "./types";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2026-01-28.clover",
});

export class StripeProvider implements PaymentProvider {
  async createSession(params: PaymentSessionParams): Promise<PaymentSessionResult> {
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      payment_method_types: ["card"],
      customer_email: params.customerEmail,
      line_items: [
        {
          price_data: {
            currency: params.currency,
            unit_amount: params.amount,
            product_data: {
              name: params.description,
              metadata: {
                project_id: params.projectId,
                milestone_id: params.milestoneId,
              },
            },
          },
          quantity: 1,
        },
      ],
      metadata: {
        project_id: params.projectId,
        milestone_id: params.milestoneId,
        ...params.metadata,
      },
      success_url: params.successUrl,
      cancel_url: params.cancelUrl,
    });

    return {
      sessionId: session.id,
      url: session.url!,
      provider: "stripe",
    };
  }

  async verifyWebhook(request: Request): Promise<WebhookEvent | null> {
    const body = await request.text();
    const signature = request.headers.get("stripe-signature");

    if (!signature) return null;

    let event: Stripe.Event;
    try {
      event = stripe.webhooks.constructEvent(
        body,
        signature,
        process.env.STRIPE_WEBHOOK_SECRET!
      );
    } catch {
      return null;
    }

    switch (event.type) {
      case "checkout.session.completed": {
        const session = event.data.object as Stripe.Checkout.Session;
        return {
          type: "payment.completed",
          provider: "stripe",
          sessionId: session.id,
          amount: session.amount_total ?? 0,
          currency: session.currency ?? "inr",
          metadata: (session.metadata ?? {}) as Record<string, string>,
          raw: event,
        };
      }
      case "checkout.session.expired": {
        const session = event.data.object as Stripe.Checkout.Session;
        return {
          type: "payment.failed",
          provider: "stripe",
          sessionId: session.id,
          amount: session.amount_total ?? 0,
          currency: session.currency ?? "inr",
          metadata: (session.metadata ?? {}) as Record<string, string>,
          raw: event,
        };
      }
      default:
        return null;
    }
  }
}
