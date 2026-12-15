import { initialItems } from "@/data/yarns_database";
import Header from "@/components/Header/Header";
import FavoriteList from "@/components/FavoriteList/FavoriteList";

export default function FavoritesPage() {

  return (
    <>
      <Header totalCount={initialItems.length} />
      <main>
        <h1>Favorites list</h1>

        <div>
          <FavoriteList favs={['6', '8', '10']} />
        </div>
      </main>
    </>
  )
}