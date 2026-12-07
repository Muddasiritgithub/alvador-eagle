import { AdminSidebar } from "@/components/admin/sidebar";

// Every page inside (panel) gets the sidebar. The login page sits outside this group.
export default function AdminPanelLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="lg:flex">
      <AdminSidebar />
      <main className="min-w-0 flex-1 px-6 py-8 lg:px-10 lg:py-10">{children}</main>
    </div>
  );
}
