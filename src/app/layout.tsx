import "./globals.css";
import Sidebar from "@/components/Sidebar";
import Topbar from "@/components/Topbar";

export const metadata = { title: "CRM" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen">
        <div className="flex min-h-screen">
          {/* LEFT: Sidebar (fixed width) */}
          <aside className="w-[260px] shrink-0">
            <Sidebar />
          </aside>

          {/* RIGHT: Topbar + Page content */}
          <div className="flex-1 flex flex-col">
            <Topbar />
            <main className="flex-1">{children}</main>
          </div>
        </div>
      </body>
    </html>
  );
}
