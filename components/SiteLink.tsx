"use client";

import type { ComponentProps } from "react";
import { Link, usePathname } from "@/i18n/navigation";
import ScrollLink from "@/components/ScrollLink";

type Props = Omit<ComponentProps<"a">, "href"> & { href: string };

export default function SiteLink({ href, children, ...rest }: Props) {
  const pathname = usePathname();
  const onHome = pathname === "/";

  if (onHome && href === "/") return <ScrollLink to="top" {...rest}>{children}</ScrollLink>;
  if (onHome && href.startsWith("/#")) return <ScrollLink to={href.slice(2)} {...rest}>{children}</ScrollLink>;

  return (
    <Link href={href} {...rest}>
      {children}
    </Link>
  );
}