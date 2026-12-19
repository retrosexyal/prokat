import Link from "next/link";
import { Suspense } from "react";
import { getServerSession } from "next-auth/next";
import { CatalogSearch } from "@/components/CatalogSearch";
import { CitySelector } from "@/components/CitySelector";
import { getRequestCity } from "@/lib/request-city";
import { isRegionSlug, type RegionSlug } from "@/lib/cities";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";

type LayoutHeaderProps = {
  forcedRegion?: string;
};

export async function LayoutHeader({ forcedRegion }: LayoutHeaderProps = {}) {
  const [requestCity, session] = await Promise.all([
    getRequestCity(),
    getServerSession(authOptions),
  ]);

  const initialRegion: RegionSlug =
    forcedRegion && isRegionSlug(forcedRegion)
      ? forcedRegion
      : requestCity.slug;
  const showGuestBookingsLink = !session?.user?.email;

  return (
    <header className="border-b border-border-subtle bg-header">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-3 gap-y-3 px-4 py-3 text-sm whitespace-nowrap sm:gap-x-5 sm:py-4 min-[1100px]:flex-nowrap">
        <Link href="/" className="mr-auto flex items-center gap-2">
          <span className="grid size-10 place-items-center rounded-full bg-accent text-lg font-bold text-black">
            P
          </span>
          <div className="leading-tight">
            <div className="text-lg font-semibold">Prokatik.by</div>
            <div className="text-[11px] text-zinc-500">
              Товары в аренду<span className="hidden sm:inline"> · Беларусь</span>
            </div>
          </div>
        </Link>

        <div className="order-2 flex w-full min-w-0 items-center gap-2 sm:gap-4 min-[1100px]:order-none min-[1100px]:flex-1">
          <Suspense fallback={<div className="h-10 flex-1 rounded-full bg-zinc-100" />}>
            <CatalogSearch placeholder="Поиск" />
          </Suspense>
          <CitySelector initialRegion={initialRegion} />
        </div>

        <nav
          aria-label="Основная навигация"
          className="order-3 flex w-full items-center justify-evenly gap-1 font-medium max-md:border-t max-md:border-border-subtle max-md:pt-1 md:order-none md:w-auto md:gap-2"
        >
          <Link href="/all" className="rounded-lg px-2 py-2 hover:bg-zinc-100">
            Каталог
          </Link>
          <Link href="/contact" className="rounded-lg px-2 py-2 hover:bg-zinc-100">
            Контакты
          </Link>
          {showGuestBookingsLink && (
            <Link href="/my-bookings" className="rounded-lg px-2 py-2 hover:bg-zinc-100">
              Мои брони
            </Link>
          )}
        </nav>

        <Link
          href="/dashboard"
          className="rounded-full border border-accent-strong bg-accent px-4 py-2.5 font-semibold text-black transition-colors hover:bg-accent-strong"
        >
          <span className="hidden sm:inline">Личный кабинет</span>
          <span className="sm:hidden">Кабинет</span>
        </Link>
      </div>
    </header>
  );
}
