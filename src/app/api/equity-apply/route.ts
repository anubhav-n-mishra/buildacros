import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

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
      applicantName,
      applicantEmail,
      ideaDescription,
      market,
      stage,
      commitmentLevel,
      equityWillingness,
      websiteUrl,
      pitchDeckUrl,
      additionalNotes,
    } = body;

    // Validate required fields
    if (!applicantName || !applicantEmail || !ideaDescription || !market || !equityWillingness) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const { data: application, error } = await supabase
      .from("equity_applications")
      .insert({
        user_id: user.id,
        applicant_name: applicantName,
        applicant_email: applicantEmail,
        idea_description: ideaDescription,
        market,
        stage: stage || "idea",
        commitment_level: commitmentLevel || "full_time",
        equity_willingness: equityWillingness,
        website_url: websiteUrl || null,
        pitch_deck_url: pitchDeckUrl || null,
        additional_notes: additionalNotes || null,
        status: "under_review",
      })
      .select()
      .single();

    if (error) {
      console.error("Equity application error:", error);
      return NextResponse.json(
        { error: "Failed to submit application" },
        { status: 500 }
      );
    }

    return NextResponse.json({ applicationId: application.id });
  } catch (error) {
    console.error("Equity application error:", error);
    return NextResponse.json(
      { error: "Failed to submit application" },
      { status: 500 }
    );
  }
}
