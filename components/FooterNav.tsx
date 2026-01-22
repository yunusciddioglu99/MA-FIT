"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type FooterNavProps = {
  role?: string | null;
};

export function FooterNav({ role }: FooterNavProps) {
  const pathname = usePathname();

  if (!role) return null;

  if (role === "admin") {
    const links = [
      {
        href: "/admin/content",
        label: "Content",
        subtitle: "Quotes & Challenges",
      },
      {
        href: "/admin/check-ins",
        label: "Check-ins",
        subtitle: "Pijlers",
      },
      {
        href: "/admin/journal",
        label: "Journal",
        subtitle: "Overzicht",
      },
      {
        href: "/logout",
        label: "Uitloggen",
        subtitle: "Session sluiten",
      },
    ];

    return (
      <nav className="flex flex-1 justify-between gap-2">
        {links.map((link) => {
          const isActive =
            pathname === link.href || pathname.startsWith(link.href + "/");

          return (
            <Link
              key={link.href}
              href={link.href}
              className={`flex flex-1 flex-col items-center gap-0.5 rounded-md px-2 py-1 hover:bg-slate-900 ${
                isActive ? "bg-slate-900 text-primary" : "text-slate-200"
              }`}
            >
              <span className="font-medium">{link.label}</span>
              <span className="text-[10px] text-slate-500">{link.subtitle}</span>
            </Link>
          );
        })}
      </nav>
    );
  }

  const links = [
    {
      href: "/dashboard",
      label: "Dashboard",
      subtitle: "Pijlers & Quote",
    },
    {
      href: "/challenges",
      label: "Challenges",
      subtitle: "Uitdagingen",
    },
    {
      href: "/journal",
      label: "Journal",
      subtitle: "Schrijf je gedachten",
    },
    {
      href: "/logout",
      label: "Uitloggen",
      subtitle: "Session sluiten",
    },
  ];

  return (
    <nav className="flex flex-1 justify-between gap-2">
      {links.map((link) => {
        const isActive = pathname === link.href || pathname.startsWith(link.href + "/");

        return (
          <Link
            key={link.href}
            href={link.href}
            className={`flex flex-1 flex-col items-center gap-0.5 rounded-md px-2 py-1 hover:bg-slate-900 ${
              isActive ? "bg-slate-900 text-primary" : "text-slate-200"
            }`}
          >
            <span className="font-medium">{link.label}</span>
            <span className="text-[10px] text-slate-500">{link.subtitle}</span>
          </Link>
        );
      })}
    </nav>
  );
}
