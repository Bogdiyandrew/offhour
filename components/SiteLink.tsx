"use client";

/**
 * Link pentru meniu, care merge de pe orice pagina:
 * - "/#colectie" pe prima pagina -> deruleaza lin la sectiune (prin ScrollLink)
 * - "/#colectie" de pe alta pagina -> merge pe prima pagina, direct la sectiune
 * - "/" pe prima pagina -> deruleaza sus
 * - "/despre", "/contact" -> link normal catre pagina
 */

import type { ComponentProps } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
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