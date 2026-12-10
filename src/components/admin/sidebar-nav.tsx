"use client";

import { BellRing, Inbox, LayoutDashboard, UserCog, Users, UsersRound } from "lucide-react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";

import type { Role } from "@/lib/lead-meta";
import { cn } from "@/lib/utils";

type Counts = { fresh: number; due: number; unassigned: number } | null;

/** Admin navigation: a column in the sidebar, a scrolling row of pills on phones. */
export function SidebarNav({
  role,
  counts,
  layout,
}: {
  role: Role;
  counts: Counts;
  layout: "column" | "row";
}) {
  const pathname = usePathname();
  const search = useSearchParams();
  const leadsQuery = search.toString();

  const items = [
    { href: "/admin/", label: "Dashboard", icon: LayoutDashboard, active: pathname === "/admin/" },
    {
      href: "/admin/leads/",
      label: role === "admin" ? "All leads" : "My leads",
      icon: Users,
      active: pathname.startsWith("/admin/leads") && leadsQuery === "",
    },
    {
      href: "/admin/leads/?status=new",
      label: "New",
      icon: Inbox,
      badge: counts?.fresh,
      active: pathname === "/admin/leads/" && leadsQuery === "status=new",
    },
    {
      href: "/admin/leads/?followUp=due",
      label: "Follow-ups due",
      icon: BellRing,
      badge: counts?.due,
      urgent: true,
      active: pathname === "/admin/leads/" && leadsQuery === "followUp=due",
    },
    ...(role === "admin"
      ? [
          {
            href: "/admin/leads/?assigned=none",
            label: "Unassigned",
            icon: UsersRound,
            badge: counts?.unassigned,
            active: pathname === "/admin/leads/" && leadsQuery === "assigned=none",
          },
          {
            href: "/admin/team/",
            label: "Team",
            icon: UserCog,
            active: pathname.startsWith("/admin/team"),
          },
        ]
      : []),
  ];

  const column = layout === "column";
  return (
    <nav
      aria-label="Admin"
      className={cn(column ? "flex flex-col gap-0.5" : "flex gap-1.5 overflow-x-auto")}
    >
      {items.map(({ href, label, icon: Icon, active, badge, urgent }) => (
        <Link
          key={href}
          href={href}
          aria-current={active ? "page" : undefined}
          className={cn(
            "flex shrink-0 items-center gap-3 text-sm font-medium whitespace-nowrap transition-colors",
            column ? "rounded-xl px-3 py-2.5" : "rounded-full px-3.5 py-2",
            active ? "bg-brand-500 text-white" : "text-ink-soft hover:bg-ink/5 hover:text-ink",
          )}
        >
          <Icon className="size-4 shrink-0" aria-hidden />
          <span className={cn(column && "flex-1")}>{label}</span>
          {badge ? (
            <span
              className={cn(
                "min-w-6 rounded-full px-1.5 py-0.5 text-center text-xs font-semibold tabular-nums",
                active
                  ? "bg-white/20 text-white"
                  : urgent
                    ? "bg-saffron-500 text-ink"
                    : "bg-ink/8 text-ink",
              )}
            >
              {badge > 999 ? "999+" : badge}
            </span>
          ) : null}
        </Link>
      ))}
    </nav>
  );
}
