import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import {
  calculateQuote,
  validateSelection,
} from "@/lib/engine/calculator";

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
    const { categoryId, tierId, moduleIds, prepay = false } = body;

    // Validate selection
    const { valid, missingDeps } = validateSelection(moduleIds, tierId);
    if (!valid) {
      return NextResponse.json({ errors: missingDeps }, { status: 400 });
    }

    // Calculate quote
    const quote = calculateQuote({ category: categoryId, tier: tierId, selectedModules: moduleIds });
    if (!quote) {
      return NextResponse.json({ error: "Invalid configuration" }, { status: 400 });
    }

    const milestones = quote.milestones;
    const totalAmount = prepay ? quote.prepayTotal : quote.adjustedTotal;

    // Create project in database
    const { data: project, error: projError } = await supabase
      .from("projects")
      .insert({
        user_id: user.id,
        name: `${categoryId} — ${tierId}`,
        category: categoryId,
        tier: tierId,
        modules: moduleIds,
        total_amount: totalAmount,
        status: "pending_payment",
      })
      .select()
      .single();

    if (projError || !project) {
      return NextResponse.json({ error: "Failed to create project" }, { status: 500 });
    }

    // Create milestones
    const milestoneInserts = milestones.map((ms, i) => ({
      project_id: project.id,
      title: ms.title,
      description: ms.description || `Phase ${i + 1}: ${ms.title}`,
      amount: ms.amount,
      status: "pending" as const,
      order_index: i,
      due_date: null,
    }));

    await supabase.from("milestones").insert(milestoneInserts);

    // Create project_modules entries
    const moduleInserts = moduleIds.map((modId: string) => ({
      project_id: project.id,
      module_id: modId,
    }));

    await supabase.from("project_modules").insert(moduleInserts);

    return NextResponse.json({
      projectId: project.id,
      quote,
      milestones,
    });
  } catch (error) {
    console.error("Project creation error:", error);
    return NextResponse.json(
      { error: "Failed to create project" },
      { status: 500 }
    );
  }
}
