import { createClient } from "@/lib/supabase/server";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import {
  FolderKanban,
  Clock,
  DollarSign,
  ArrowRight,
} from "lucide-react";

export default async function DashboardPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  // Fetch user's projects
  const { data: projects } = await supabase
    .from("projects")
    .select("*")
    .eq("user_id", user!.id)
    .order("created_at", { ascending: false })
    .limit(5);

  // Fetch profile
  const { data: profile } = await supabase
    .from("profiles")
    .select("full_name")
    .eq("id", user!.id)
    .single();

  const projectCount = projects?.length || 0;
  const activeProjects =
    projects?.filter((p) => p.status === "in_progress").length || 0;

  return (
    <div>
      {/* Greeting */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold tracking-tight">
          Welcome back, {profile?.full_name?.split(" ")[0] || "there"}
        </h1>
        <p className="text-text-secondary text-sm mt-1">
          Here&apos;s an overview of your projects and activity.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <div className="p-5 rounded-xl border border-border bg-bg-secondary/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="h-8 w-8 rounded-lg bg-accent/10 flex items-center justify-center">
              <FolderKanban className="h-4 w-4 text-accent" />
            </div>
            <span className="text-sm text-text-muted">Total Projects</span>
          </div>
          <p className="text-2xl font-bold text-text-primary">{projectCount}</p>
        </div>

        <div className="p-5 rounded-xl border border-border bg-bg-secondary/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="h-8 w-8 rounded-lg bg-emerald-500/10 flex items-center justify-center">
              <Clock className="h-4 w-4 text-emerald-400" />
            </div>
            <span className="text-sm text-text-muted">Active</span>
          </div>
          <p className="text-2xl font-bold text-text-primary">{activeProjects}</p>
        </div>

        <div className="p-5 rounded-xl border border-border bg-bg-secondary/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="h-8 w-8 rounded-lg bg-purple-500/10 flex items-center justify-center">
              <DollarSign className="h-4 w-4 text-purple-400" />
            </div>
            <span className="text-sm text-text-muted">Completed</span>
          </div>
          <p className="text-2xl font-bold text-text-primary">
            {projects?.filter((p) => p.status === "completed").length || 0}
          </p>
        </div>
      </div>

      {/* Recent Projects */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold">Recent Projects</h2>
          <Link
            href="/dashboard/projects"
            className="text-sm text-accent hover:underline flex items-center gap-1"
          >
            View all <ArrowRight className="h-3 w-3" />
          </Link>
        </div>

        {projects && projects.length > 0 ? (
          <div className="space-y-3">
            {projects.map((project) => (
              <Link
                key={project.id}
                href={`/dashboard/projects/${project.id}`}
                className="block p-4 rounded-xl border border-border bg-bg-secondary/30 hover:border-accent/20 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-medium text-text-primary">
                      {project.name}
                    </h3>
                    <p className="text-xs text-text-muted mt-1">
                      {project.category} · {project.tier}
                    </p>
                  </div>
                  <Badge
                    variant={
                      project.status === "completed"
                        ? "success"
                        : project.status === "in_progress"
                        ? "accent"
                        : "default"
                    }
                  >
                    {project.status.replace("_", " ")}
                  </Badge>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="py-12 text-center border border-dashed border-border rounded-xl">
            <FolderKanban className="h-10 w-10 text-text-muted mx-auto mb-3" />
            <p className="text-text-muted text-sm mb-4">
              No projects yet. Start your first build.
            </p>
            <Link
              href="/configure"
              className="text-sm text-accent hover:underline"
            >
              Configure a build &rarr;
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
