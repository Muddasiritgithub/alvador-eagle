import { ProjectForm } from "@/components/admin/project-form";
import { PageHeader } from "@/components/admin/ui";

export const metadata = { title: "New project" };

export default function NewProjectPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="New project" description="Add a project to the portfolio on your website." />
      <ProjectForm />
    </div>
  );
}
