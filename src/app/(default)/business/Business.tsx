import type { Metadata } from "next";
import Link from "next/link";
import { rentals } from "@/lib/rentals";
import { Copy } from "./Copy";

type Rental = (typeof rentals)[number];

export function businessMetadata(item?: Rental): Metadata {
  const url = item ? `/business/${item.slug}` : "/business";
  const title = item
    ? `Где разместить объявление о прокате ${item.subject} | Prokatik.by`
    : "Площадка для пунктов проката в Беларуси | Prokatik.by";
  const description = item
    ? `Как привлечь клиентов в прокат ${item.subject} на Prokatik.by. Пример объявления «${item.example}», советы по фото и приёму заявок.`
    : "Разместите товары своего проката на Prokatik.by и принимайте заявки на аренду. Выберите своё направление и подготовьте первое объявление по примеру.";
  return {
    title, description,
    alternates: { canonical: url },
    openGraph: { title, description, url, images: ["/og.png"], locale: "ru_BY" },
  };
}

const heading = "text-2xl font-bold tracking-tight sm:text-3xl";
const panel = "rounded-3xl border border-border-subtle bg-white p-5 sm:p-7";

export function Business({ item }: { item?: Rental }) {
  const sample = item ?? rentals[4];
  const index = rentals.indexOf(sample);
  const links = item
    ? [1, 2, 3].map((step) => rentals[(index + step) % rentals.length])
    : rentals;
  const steps = [
    ["Добавьте товар", item?.photo ?? "Начните с позиции, о которой чаще всего спрашивают. В кабинете нажмите «Добавить товар», выберите город и категорию, загрузите свои фотографии."],
    ["Укажите условия", `Задайте цену за сутки и количество. ${item ? "Если сдаёте комплект, перечислите его состав." : "Укажите минимальный срок аренды."} Опишите залог и способ передачи. Отправьте товар на модерацию.`],
    ["Проверьте заявку", "После одобрения товар появится в каталоге. В разделе «Бронирования моих товаров» проверьте даты и количество, свяжитесь с клиентом и подтвердите заказ."],
  ];
  return (
    <article className="space-y-8 [overflow-wrap:anywhere] sm:space-y-10">
      <nav aria-label="Хлебные крошки" className="flex flex-wrap gap-2 text-sm text-zinc-600">
        <Link href="/" className="hover:text-black">Главная</Link> /
        {item ? <><Link href="/business" className="hover:text-black">Для бизнеса</Link> / {item.label}</> : "Для бизнеса"}
      </nav>
      <section className="grid items-center gap-8 rounded-[2rem] bg-accent p-5 sm:p-9 lg:grid-cols-[1.25fr_1fr] lg:gap-12 lg:p-12">
        <div>
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-black/25 px-3 py-1 text-xs font-semibold">
            <span className="size-2 rounded-full bg-zinc-900" /> Prokatik.by для бизнеса
          </div>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl lg:leading-[1.08]">
            {item ? `Как привлечь клиентов в прокат ${item.subject}` : "Разместите товары своего проката на Prokatik.by"}
          </h1>
          <p className="mt-5 max-w-xl leading-relaxed text-zinc-800 sm:text-lg">
            {item?.intro ?? "Покажите ассортимент тем, кто ищет вещи в аренду в вашем городе. Клиенты выберут даты в каталоге и оставят заявку с телефоном, а вы сможете подтвердить бронь в кабинете."}
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-5">
            <Link href="/register" className="rounded-full bg-zinc-950 px-6 py-3 font-semibold text-white hover:bg-zinc-800">Создать аккаунт →</Link>
            <Link href="/dashboard" className="text-sm font-semibold hover:text-zinc-600">Войти в кабинет</Link>
          </div>
        </div>
        <div className="relative rounded-3xl bg-white p-5 shadow-[0_8px_0_#18181b] sm:p-7">
          <div className="flex items-center justify-between gap-2 text-xs font-semibold uppercase tracking-wider text-zinc-500">
            Пример объявления
            <svg width="36" height="36" viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth="2" className="shrink-0 rounded-full bg-accent text-black" aria-hidden="true">
              <rect x="9" y="10" width="18" height="17" rx="3" />
              <path d="M9 16h18M14 8v5m8-5v5m-8 8 3 3 5-5" />
            </svg>
          </div>
          <h2 className="mt-3 text-xl font-bold sm:text-2xl">{sample.example}</h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-600 sm:text-base">{sample.description}</p>
          <div className="my-4 border-t border-dashed border-zinc-300 pt-4">
            <strong className="text-xl">{sample.price} BYN</strong> / сутки
            <p className="mt-1 text-xs text-zinc-500">Цена условная. Замените данные на свои.</p>
          </div>
          <Copy text={sample.example + "\n" + sample.description} />
        </div>
      </section>
      <section>
        <h2 className={heading}>{item ? `Как оформить объявление о прокате ${item.subject}` : "От первого товара до бронирования"}</h2>
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          {steps.map(([title, body], i) => (
            <div key={title} className={panel}>
              <span className="grid size-9 place-items-center rounded-full bg-accent font-bold">{i + 1}</span>
              <h3 className="mt-4 text-lg font-semibold">{title}</h3>
              <p className="mt-2 leading-relaxed text-zinc-600">{body}</p>
            </div>
          ))}
        </div>
      </section>
      {item && (
        <section className={panel + " grid gap-4 md:grid-cols-[1fr_1.5fr]"}>
          <h2 className="text-xl font-bold">{item.question}</h2>
          <p className="leading-relaxed text-zinc-600">{item.answer}</p>
        </section>
      )}
      <section>
        <h2 className={heading}>{item ? "Другие направления проката" : "Что вы сдаёте в аренду?"}</h2>
        <div className="my-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {links.map(({ label, slug }) => (
            <Link key={slug} href={`/business/${slug}`} className="flex items-center justify-between gap-3 rounded-2xl border border-border-subtle bg-white p-5 font-semibold transition-colors hover:bg-accent">
              {label}<span aria-hidden="true">↗</span>
            </Link>
          ))}
        </div>
        {item && <Link href="/business" className="font-medium">Все направления →</Link>}
      </section>
      <section className="flex flex-wrap items-center justify-between gap-5 rounded-3xl bg-zinc-900 p-6 text-white sm:p-9">
        <div>
          <h2 className="text-2xl font-bold">Готовы разместить первый товар?</h2>
          <p className="mt-2 text-sm text-zinc-300">Перед публикацией изучите <Link className="border-b" href="/rules">правила размещения</Link>.</p>
        </div>
        <Link href="/dashboard" className="rounded-full bg-accent px-6 py-3 font-semibold text-black hover:bg-accent-strong">Перейти в кабинет →</Link>
      </section>
    </article>
  );
}
