"use client";

import { use, useEffect, useState } from "react";
import { ProjectForm } from "@/components/admin/project-form";
import { ErrorState, LoadingState, PageHeader } from "@/components/admin/ui";
import { adminFetch } from "@/lib/admin/client";
import type { AdminProject } from "@/lib/admin/types";

export default function EditProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const [project, setProject] = useState<AdminProject | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    adminFetch<{ data: AdminProject }>(`/projects/${slug}`)
      .then((res) => setProject(res.data))
      .catch((e: Error) => setError(e.message));
  }, [slug]);

  return (
    <div className="space-y-6">
      <PageHeader title={project ? `Edit ${project.name}` : "Edit project"} />
      {error ? <ErrorState message={error} /> : !project ? <LoadingState /> : <ProjectForm project={project} />}
    </div>
  );
}
