import { initialItems } from "@/data/yarns_database";
import YarnCard from "../YarnCard/YarnCard";

export default function FavoriteList(props) {
  const favoriteYarns = props.favs
    .map((id) => initialItems.find((yarn) => String(yarn.id) === String(id)))
    .filter(Boolean);

  return (
    <div>
      {favoriteYarns.map((yarn) => (
        <YarnCard key={yarn.id} yarn={yarn} />
      ))}
    </div>
  );
}