import { createClient } from "@/lib/supabase/server";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { FolderKanban, Plus } from "lucide-react";

export default async function ProjectsPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data: projects } = await supabase
    .from("projects")
    .select("*")
    .eq("user_id", user!.id)
    .order("created_at", { ascending: false });

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Projects</h1>
          <p className="text-text-secondary text-sm mt-1">
            Manage and track all your builds.
          </p>
        </div>
        <Link href="/configure">
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            New Build
          </Button>
        </Link>
      </div>

      {projects && projects.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {projects.map((project) => (
            <Link
              key={project.id}
              href={`/dashboard/projects/${project.id}`}
              className="p-6 rounded-xl border border-border bg-bg-secondary/30 hover:border-accent/20 transition-all group"
            >
              <div className="flex items-start justify-between mb-3">
                <h3 className="font-semibold text-text-primary group-hover:text-accent transition-colors">
                  {project.name}
                </h3>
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

              <div className="grid grid-cols-2 gap-2 text-sm">
                <div>
                  <span className="text-text-muted">Category</span>
                  <p className="text-text-primary">{project.category}</p>
                </div>
                <div>
                  <span className="text-text-muted">Tier</span>
                  <p className="text-text-primary">{project.tier}</p>
                </div>
                <div>
                  <span className="text-text-muted">Total</span>
                  <p className="text-text-primary">
                    ₹{(project.total_price / 100).toLocaleString("en-IN")}
                  </p>
                </div>
                <div>
                  <span className="text-text-muted">Created</span>
                  <p className="text-text-primary">
                    {new Date(project.created_at).toLocaleDateString()}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="py-16 text-center border border-dashed border-border rounded-xl">
          <FolderKanban className="h-12 w-12 text-text-muted mx-auto mb-4" />
          <h3 className="text-lg font-medium text-text-primary mb-2">
            No projects yet
          </h3>
          <p className="text-text-muted text-sm mb-6 max-w-sm mx-auto">
            Configure your first build using our PYFP system. Choose features,
            see pricing in real time.
          </p>
          <Link href="/configure">
            <Button glow>
              <Plus className="mr-2 h-4 w-4" />
              Start Your First Build
            </Button>
          </Link>
        </div>
      )}
    </div>
  );
}
