import Link from "next/link";
import { notFound } from "next/navigation";
import { initialItems } from "@/data/yarns_database";
import { FavoriteButton } from "@/components/FavoriteButton/FavoriteButton";
import Header from "@/components/Header/Header";

export default async function ItemDetailsPage({ params }) {
  const { id } = await params;
  const yarn = initialItems.find((item) => item.id === id);

  if (!yarn) {
    notFound();
  }

  return (
    <>
      <Header totalCount={initialItems.length} />
      <main style={{ padding: "24px" }}>
        <h1>{yarn.company}</h1>
        <p>ID: {yarn.id}</p>
        <p>Color: {yarn.color}</p>
        <p>Price: {yarn.price}</p>
        <FavoriteButton />
        <Link href="/">Return to Catalog</Link>
      </main>
    </>
  );
}