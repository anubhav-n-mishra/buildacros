import { NextRequest, NextResponse } from "next/server";
import { getPaymentProvider } from "@/lib/payments";
import { createClient } from "@supabase/supabase-js";
import type { Database } from "@/types/database";

// Use service role for webhook processing (no user context)
function createAdminClient() {
  return createClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  );
}

export async function POST(request: NextRequest) {
  try {
    const provider = getPaymentProvider("stripe");
    const event = await provider.verifyWebhook(request);

    if (!event) {
      return NextResponse.json({ error: "Invalid webhook" }, { status: 400 });
    }

    const supabase = createAdminClient();

    switch (event.type) {
      case "payment.completed": {
        // Update payment record
        await supabase
          .from("payments")
          .update({
            status: "completed",
            paid_at: new Date().toISOString(),
          })
          .eq("provider_session_id", event.sessionId);

        // Update milestone status
        const milestoneId = event.metadata.milestone_id;
        if (milestoneId) {
          await supabase
            .from("milestones")
            .update({ status: "in_progress" })
            .eq("id", milestoneId)
            .eq("status", "pending");
        }
        break;
      }
      case "payment.failed": {
        await supabase
          .from("payments")
          .update({ status: "failed" })
          .eq("provider_session_id", event.sessionId);
        break;
      }
    }

    return NextResponse.json({ received: true });
  } catch (error) {
    console.error("Webhook error:", error);
    return NextResponse.json(
      { error: "Webhook processing failed" },
      { status: 500 }
    );
  }
}
