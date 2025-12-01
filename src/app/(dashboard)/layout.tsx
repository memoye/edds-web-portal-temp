import { AppSidebar } from "@/app/components/AppSidebar";
import { SidebarInset, SidebarProvider } from "@/components/ui/Sidebar";

export default function DashboardLayout({ children }: LayoutProps<"/">) {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset className="mx-5">{children}</SidebarInset>
    </SidebarProvider>
  );
}
