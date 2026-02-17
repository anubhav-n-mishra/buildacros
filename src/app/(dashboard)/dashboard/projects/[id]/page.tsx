import { createClient } from "@/lib/supabase/server";
import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  CreditCard,
  FileText,
  MessageSquare,
} from "lucide-react";

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  // Fetch project
  const { data: project, error } = await supabase
    .from("projects")
    .select("*")
    .eq("id", id)
    .eq("user_id", user!.id)
    .single();

  if (error || !project) {
    notFound();
  }

  // Fetch milestones
  const { data: milestones } = await supabase
    .from("milestones")
    .select("*")
    .eq("project_id", id)
    .order("order_index", { ascending: true });

  // Fetch payments
  const { data: payments } = await supabase
    .from("payments")
    .select("*")
    .eq("project_id", id)
    .order("created_at", { ascending: false });

  // Fetch recent messages
  const { data: messages } = await supabase
    .from("messages")
    .select("*")
    .eq("project_id", id)
    .order("created_at", { ascending: false })
    .limit(5);

  // Fetch files
  const { data: files } = await supabase
    .from("files")
    .select("*")
    .eq("project_id", id)
    .order("created_at", { ascending: false })
    .limit(5);

  const statusColors: Record<string, "default" | "accent" | "success" | "warning" | "error"> = {
    pending: "default",
    pending_payment: "warning",
    in_progress: "accent",
    completed: "success",
    cancelled: "error",
  };

  const msStatusColors: Record<string, "default" | "accent" | "success" | "warning"> = {
    pending: "default",
    in_progress: "accent",
    review: "warning",
    completed: "success",
  };

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <Link
          href="/dashboard/projects"
          className="text-sm text-text-muted hover:text-text-primary flex items-center gap-1 mb-4"
        >
          <ArrowLeft className="h-3 w-3" />
          Back to projects
        </Link>
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">{project.name}</h1>
            <p className="text-text-secondary text-sm mt-1">
              {project.category} · {project.tier} · Created{" "}
              {new Date(project.created_at).toLocaleDateString()}
            </p>
          </div>
          <Badge variant={statusColors[project.status] || "default"}>
            {project.status.replace("_", " ")}
          </Badge>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Milestones / Timeline */}
          <div className="p-6 rounded-xl border border-border bg-bg-secondary/30">
            <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <Clock className="h-4 w-4 text-accent" />
              Timeline
            </h2>
            {milestones && milestones.length > 0 ? (
              <div className="space-y-4">
                {milestones.map((ms, i) => (
                  <div
                    key={ms.id}
                    className="flex items-start gap-4 p-4 rounded-lg bg-bg-primary/50"
                  >
                    <div
                      className={`shrink-0 h-8 w-8 rounded-full flex items-center justify-center text-xs font-medium ${
                        ms.status === "completed"
                          ? "bg-emerald-500/20 text-emerald-400"
                          : ms.status === "in_progress"
                          ? "bg-accent/20 text-accent"
                          : "bg-border text-text-muted"
                      }`}
                    >
                      {ms.status === "completed" ? (
                        <CheckCircle2 className="h-4 w-4" />
                      ) : (
                        i + 1
                      )}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <h3 className="text-sm font-medium text-text-primary">
                          {ms.title}
                        </h3>
                        <Badge variant={msStatusColors[ms.status] || "default"}>
                          {ms.status.replace("_", " ")}
                        </Badge>
                      </div>
                      {ms.description && (
                        <p className="text-xs text-text-muted mt-1">
                          {ms.description}
                        </p>
                      )}
                      <p className="text-xs text-text-muted mt-1">
                        ₹{(ms.amount / 100).toLocaleString("en-IN")}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-text-muted">No milestones yet.</p>
            )}
          </div>

          {/* Recent messages */}
          <div className="p-6 rounded-xl border border-border bg-bg-secondary/30">
            <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <MessageSquare className="h-4 w-4 text-accent" />
              Recent Messages
            </h2>
            {messages && messages.length > 0 ? (
              <div className="space-y-3">
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className="p-3 rounded-lg bg-bg-primary/50 text-sm"
                  >
                    <p className="text-text-primary">{msg.content}</p>
                    <p className="text-xs text-text-muted mt-1">
                      {new Date(msg.created_at).toLocaleString()}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-text-muted">No messages yet.</p>
            )}
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Payment summary */}
          <div className="p-6 rounded-xl border border-border bg-bg-secondary/30">
            <h2 className="text-sm font-medium text-text-muted uppercase tracking-wider mb-4 flex items-center gap-2">
              <CreditCard className="h-4 w-4" />
              Payments
            </h2>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-text-muted">Total</span>
                <span className="text-text-primary font-medium">
                  ₹{(project.total_price / 100).toLocaleString("en-IN")}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-muted">Paid</span>
                <span className="text-emerald-400 font-medium">
                  ₹
                  {(
                    (payments
                      ?.filter((p) => p.status === "completed")
                      .reduce((sum, p) => sum + p.amount, 0) || 0) / 100
                  ).toLocaleString("en-IN")}
                </span>
              </div>
            </div>
          </div>

          {/* Files */}
          <div className="p-6 rounded-xl border border-border bg-bg-secondary/30">
            <h2 className="text-sm font-medium text-text-muted uppercase tracking-wider mb-4 flex items-center gap-2">
              <FileText className="h-4 w-4" />
              Recent Files
            </h2>
            {files && files.length > 0 ? (
              <div className="space-y-2">
                {files.map((file) => (
                  <div
                    key={file.id}
                    className="flex items-center gap-2 text-sm p-2 rounded-lg hover:bg-white/5"
                  >
                    <FileText className="h-4 w-4 text-text-muted shrink-0" />
                    <span className="text-text-primary truncate">{file.file_name}</span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-text-muted">No files shared yet.</p>
            )}
          </div>

          {/* Project info */}
          <div className="p-6 rounded-xl border border-border bg-bg-secondary/30">
            <h2 className="text-sm font-medium text-text-muted uppercase tracking-wider mb-4">
              Details
            </h2>
            <div className="space-y-3 text-sm">
              <div>
                <span className="text-text-muted">Project ID</span>
                <p className="text-text-primary font-mono text-xs mt-0.5">
                  {project.id}
                </p>
              </div>
              <div>
                <span className="text-text-muted">Category</span>
                <p className="text-text-primary mt-0.5">{project.category}</p>
              </div>
              <div>
                <span className="text-text-muted">Tier</span>
                <p className="text-text-primary mt-0.5">{project.tier}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
