import Link from "next/link";
import { notFound } from "next/navigation"; // TODO: check?
import { initialItems } from "@/data/yarns_database";
import { FavoriteButton } from "@/components/FavoriteButton/FavoriteButton";

// TODO: check lections 3/4
export default async function ItemDetailsPage({ params }) {
  const { id } = await params;
  const yarn = initialItems.find((item) => item.id === id);

  if (!yarn) {
    notFound();
  }

  return (
    <main style={{ padding: "24px" }}>
      <h1>{yarn.company}</h1>
      <p>ID: {yarn.id}</p>
      <p>Color: {yarn.color}</p>
      <p>Price: {yarn.price}</p>
      <FavoriteButton/>
      <Link href="/">Return to Catalog</Link>
    </main>
  );
}