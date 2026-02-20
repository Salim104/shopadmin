import { Sidebar } from "@/components/admin/layout/Sidebar";
import { Navbar } from "@/components/admin/layout/Navbar";
import { ConvexClientProvider } from "../ConvexClientProvider";

export default function AdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <Navbar />
        <main className="flex-1 p-6 overflow-y-auto">{children}</main>
      </div>
    </div>
  );
}
