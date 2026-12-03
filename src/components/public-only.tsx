"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";

/** Website chrome (header, footer, WhatsApp button) that the staff dashboard doesn't show. */
export function PublicOnly({ children, alsoHideOn }: { children: ReactNode; alsoHideOn?: string }) {
  const path = usePathname() ?? "";
  const hidden = path.startsWith("/admin") || (!!alsoHideOn && path.startsWith(alsoHideOn));
  return hidden ? null : <>{children}</>;
}
