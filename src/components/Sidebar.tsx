"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu } from "lucide-react";

const NAV = [
  { label: "Dashboard", href: "/" },
  { label: "Clients", href: "/clients" },
  { label: "Subscription Plans", href: "/subscription-plans" },
  { label: "Leads", href: "/leads" },
  { label: "Reports & Analytic", href: "/reports" },
  { label: "Billing & Payments", href: "/billing" },
  { label: "Revenue", href: "/revenue" },
  { label: "Maintenance & Tickets", href: "/maintenance" },
  { label: "User & Role Management", href: "/users" },
  { label: "Setting", href: "/settings" },
  { label: "Profile", href: "/profile" },
];

export default function Sidebar() {
  const [open, setOpen] = useState(true);
  const pathname = usePathname();
  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href + "/");

  return (
    <aside
      className="h-screen sticky top-0 flex-shrink-0"
      style={{ width: open ? 270 : 76, transition: "width .2s ease" }}
    >
      <div
        className="h-full flex flex-col sidebar"
        style={{
          background: "linear-gradient(180deg,#8CC0FF 0%, #316BFF 100%)",
          color: "inherit",
        }}
      >
        {/* Brand + toggle */}
        <div className="px-5 py-5 flex items-start justify-between">
          <div className="flex items-start gap-3">
            {/* Compact logo to match Figma proportion */}
            <div
              className="w-8 h-8 rounded-2xl flex items-center justify-center shadow-sm"
              style={{
                background: "linear-gradient(180deg,#BBD6FF 0%, #2F66FF 100%)",
              }}
              aria-hidden="true"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path d="M6.5 12a5.5 5.5 0 1 1 11 0" stroke="#fff" strokeWidth="2.2" strokeLinecap="round"/>
                <circle cx="12" cy="12" r="1.6" fill="#fff"/>
              </svg>
            </div>
            <div className="leading-tight">
              <div className="text-[18px] font-semibold text-[#0F172A]">Zoho</div>
              <div className="text-[26px] font-extrabold text-[#0F172A] -mt-1">CRM</div>
            </div>
          </div>
          <div />
        </div>

        {/* Nav list */}
        <nav className="px-5 mt-1">
          <ul className="space-y-4">
            {NAV.map((item) => {
              const active = isActive(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    title={item.label}
                    aria-current={active ? "page" : undefined}
                    className={[
                      "nav-link",
                      active ? "nav-link-active" : "nav-link-idle",
                      open ? "" : "text-center",
                    ].join(" ")}
                  >
                    {open ? item.label : item.label.charAt(0)}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </aside>
  );
}
