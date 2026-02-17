import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { getPaymentProvider, type ProviderName } from "@/lib/payments";

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const {
      projectId,
      milestoneId,
      provider: providerName = "stripe",
    } = body as {
      projectId: string;
      milestoneId: string;
      provider?: ProviderName;
    };

    // Get milestone details
    const { data: milestone, error: msError } = await supabase
      .from("milestones")
      .select("*")
      .eq("id", milestoneId)
      .eq("project_id", projectId)
      .single();

    if (msError || !milestone) {
      return NextResponse.json({ error: "Milestone not found" }, { status: 404 });
    }

    // Get project details
    const { data: project, error: projError } = await supabase
      .from("projects")
      .select("*")
      .eq("id", projectId)
      .eq("user_id", user.id)
      .single();

    if (projError || !project) {
      return NextResponse.json({ error: "Project not found" }, { status: 404 });
    }

    // Get user profile
    const { data: profile } = await supabase
      .from("profiles")
      .select("full_name, email")
      .eq("id", user.id)
      .single();

    const origin = request.headers.get("origin") || process.env.NEXT_PUBLIC_SITE_URL || "";

    const provider = getPaymentProvider(providerName);
    const session = await provider.createSession({
      amount: milestone.amount,
      currency: "inr",
      projectId,
      milestoneId,
      customerEmail: profile?.email || user.email || "",
      customerName: profile?.full_name || "",
      description: `${project.name} — ${milestone.title}`,
      successUrl: `${origin}/dashboard/projects/${projectId}?payment=success`,
      cancelUrl: `${origin}/dashboard/projects/${projectId}?payment=cancelled`,
      metadata: {
        user_id: user.id,
      },
    });

    // Record payment intent
    await supabase.from("payments").insert({
      project_id: projectId,
      milestone_id: milestoneId,
      amount: milestone.amount,
      provider: providerName,
      provider_session_id: session.sessionId,
      status: "pending",
    });

    return NextResponse.json(session);
  } catch (error) {
    console.error("Checkout error:", error);
    return NextResponse.json(
      { error: "Failed to create checkout session" },
      { status: 500 }
    );
  }
}
