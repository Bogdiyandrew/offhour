import { setRequestLocale } from "next-intl/server";
import NotFound from "../not-found";

export const instant = false;

export default async function CatchAllPage({
  params,
}: {
  params: Promise<{ locale: string; rest: string[] }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return <NotFound />;
}