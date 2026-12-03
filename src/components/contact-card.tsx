"use client";

import Link from "next/link";
import React from "react";
import { ArrowUpRight } from "lucide-react";
import { SpotlightCard } from "@/components/fx/spotlight-card";
import { cn } from "@/lib/utils";

interface ContactCardProps {
  Icon: React.ElementType;
  title: string;
  value: string;
  href: string;
  className?: string;
}

export function ContactCard({ Icon, title, value, href, className }: ContactCardProps) {
  const isExternal = href.startsWith("http");
  const isAnchor = href.startsWith("#");

  const content = (
    <SpotlightCard
      className={cn(
        "flex h-full items-center gap-4 p-5 transition-transform duration-500 ease-out group-hover:-translate-y-1 md:p-6",
        className
      )}
    >
      <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-primary/20 to-primary/[0.04] text-primary shadow-[0_0_30px_-8px_rgba(245,130,31,0.6)] ring-1 ring-inset ring-primary/25 transition-transform duration-500 group-hover:scale-110">
        <Icon className="h-6 w-6" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-sm text-muted-foreground">{title}</span>
        <span className="mt-1 block truncate font-medium text-white">
          <bdi>{value}</bdi>
        </span>
      </span>
      <ArrowUpRight className="h-5 w-5 shrink-0 text-white/30 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:text-primary rtl:-scale-x-100" />
    </SpotlightCard>
  );

  if (isAnchor) {
    return (
      <a href={href} className="group block h-full rounded-3xl">
        {content}
      </a>
    );
  }

  return (
    <Link
      href={href}
      {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="group block h-full rounded-3xl"
    >
      {content}
    </Link>
  );
}
