import { notFound } from "next/navigation";
import { rentals } from "@/lib/rentals";
import { Business, businessMetadata } from "../Business";

type Props = { params: Promise<{ slug: string }> };

async function getRental({ params }: Props) {
  const { slug } = await params;
  return rentals.find((item) => item.slug === slug) ?? notFound();
}

export async function generateMetadata(props: Props) {
  return businessMetadata(await getRental(props));
}

export default async function Page(props: Props) {
  return <Business item={await getRental(props)} />;
}
