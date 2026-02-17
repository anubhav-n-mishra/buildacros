"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input, Textarea, Select } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, ArrowRight, AlertCircle, CheckCircle2 } from "lucide-react";

const stages = [
  { value: "idea", label: "Idea Stage" },
  { value: "validation", label: "Validation" },
  { value: "pre_seed", label: "Pre-Seed" },
  { value: "seed", label: "Seed" },
  { value: "series_a", label: "Series A+" },
];

const commitmentLevels = [
  { value: "full_time", label: "Full-Time" },
  { value: "part_time", label: "Part-Time" },
  { value: "exploring", label: "Exploring" },
];

export default function ApplyPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const [form, setForm] = useState({
    startupName: "",
    founderName: "",
    email: "",
    website: "",
    stage: "idea",
    pitchSummary: "",
    problemStatement: "",
    targetMarket: "",
    techRequirements: "",
    commitmentLevel: "full_time",
    hasCofounder: false,
    teamSize: 1,
    pitchDeckUrl: "",
  });

  const update = (field: string, value: string | number | boolean) =>
    setForm((prev) => ({ ...prev, [field]: value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await fetch("/api/equity-apply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Failed to submit application");
      }

      setSuccess(true);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-bg-primary">
        <div className="max-w-lg text-center px-6">
          <div className="h-16 w-16 rounded-full bg-emerald-500/10 flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="h-8 w-8 text-emerald-400" />
          </div>
          <h1 className="text-2xl font-bold tracking-tight mb-3">
            Application Submitted
          </h1>
          <p className="text-text-secondary leading-relaxed mb-8">
            Thank you for your application. Our team reviews equity partnerships
            carefully. If selected, we&apos;ll reach out for a deep-dive conversation
            within 7 business days.
          </p>
          <div className="flex items-center justify-center gap-3">
            <Link href="/">
              <Button variant="secondary">Back to Home</Button>
            </Link>
            <Link href="/dashboard">
              <Button>Go to Dashboard</Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-bg-primary pt-20 pb-16">
      <div className="mx-auto max-w-2xl px-6">
        {/* Header */}
        <Link
          href="/build-with-equity"
          className="text-sm text-text-muted hover:text-text-primary flex items-center gap-1 mb-6"
        >
          <ArrowLeft className="h-3 w-3" />
          Back to Build With Equity
        </Link>

        <Badge variant="success" className="mb-4">
          Equity Partnership Application
        </Badge>
        <h1 className="text-2xl md:text-3xl font-bold tracking-tight mb-2">
          Tell Us About Your Vision
        </h1>
        <p className="text-text-secondary mb-8">
          This application helps us understand your startup and evaluate fit. Be
          honest and specific — we value clarity over polish.
        </p>

        {error && (
          <div className="flex items-center gap-2 p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-sm text-red-400 mb-6">
            <AlertCircle className="h-4 w-4 shrink-0" />
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Founder info */}
          <div className="p-6 rounded-xl border border-border bg-bg-secondary/30 space-y-4">
            <h2 className="text-lg font-semibold">Founder Information</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Full Name *"
                value={form.founderName}
                onChange={(e) => update("founderName", e.target.value)}
                required
              />
              <Input
                label="Email *"
                type="email"
                value={form.email}
                onChange={(e) => update("email", e.target.value)}
                required
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Select
                label="Commitment Level"
                value={form.commitmentLevel}
                onChange={(e) => update("commitmentLevel", e.target.value)}
                options={commitmentLevels}
              />
              <Input
                label="Team Size"
                type="number"
                min={1}
                max={50}
                value={form.teamSize.toString()}
                onChange={(e) => update("teamSize", parseInt(e.target.value) || 1)}
              />
            </div>
            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                id="hasCofounder"
                checked={form.hasCofounder}
                onChange={(e) => update("hasCofounder", e.target.checked)}
                className="rounded border-border"
              />
              <label htmlFor="hasCofounder" className="text-sm text-text-secondary">
                I have a co-founder
              </label>
            </div>
          </div>

          {/* Startup info */}
          <div className="p-6 rounded-xl border border-border bg-bg-secondary/30 space-y-4">
            <h2 className="text-lg font-semibold">Startup Details</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Startup Name *"
                value={form.startupName}
                onChange={(e) => update("startupName", e.target.value)}
                required
              />
              <Input
                label="Website"
                type="url"
                value={form.website}
                onChange={(e) => update("website", e.target.value)}
                placeholder="https://"
              />
            </div>
            <Select
              label="Stage"
              value={form.stage}
              onChange={(e) => update("stage", e.target.value)}
              options={stages}
            />
            <Textarea
              label="Pitch Summary *"
              value={form.pitchSummary}
              onChange={(e) => update("pitchSummary", e.target.value)}
              required
              rows={3}
              placeholder="Describe your startup in 2-3 sentences."
            />
            <Textarea
              label="Problem Statement *"
              value={form.problemStatement}
              onChange={(e) => update("problemStatement", e.target.value)}
              required
              rows={3}
              placeholder="What problem are you solving and for whom?"
            />
            <Textarea
              label="Target Market"
              value={form.targetMarket}
              onChange={(e) => update("targetMarket", e.target.value)}
              rows={2}
              placeholder="Who are your target users/customers?"
            />
          </div>

          {/* Tech requirements */}
          <div className="p-6 rounded-xl border border-border bg-bg-secondary/30 space-y-4">
            <h2 className="text-lg font-semibold">Technical Requirements</h2>
            <Textarea
              label="What Needs to Be Built"
              value={form.techRequirements}
              onChange={(e) => update("techRequirements", e.target.value)}
              rows={4}
              placeholder="Describe the product/platform you need built. Include any specific tech preferences."
            />
            <Input
              label="Pitch Deck URL"
              type="url"
              value={form.pitchDeckUrl}
              onChange={(e) => update("pitchDeckUrl", e.target.value)}
              placeholder="Link to your pitch deck (Google Slides, PDF, etc.)"
            />
          </div>

          {/* Submit */}
          <div className="flex items-center justify-end gap-3">
            <Link href="/build-with-equity">
              <Button variant="ghost" type="button">
                Cancel
              </Button>
            </Link>
            <Button type="submit" disabled={loading} glow>
              {loading ? "Submitting..." : "Submit Application"}
              {!loading && <ArrowRight className="ml-2 h-4 w-4" />}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
