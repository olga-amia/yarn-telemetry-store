import { initialItems } from "@/data/yarns_database";
import YarnCard from "../YarnCard/YarnCard";

export default function FavoriteList(props) {
  const favoriteYarns = props.favs
    .map((id) => initialItems.find((yarn) => String(yarn.id) === String(id)))
    .filter(Boolean);

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
        gap: "12px",
        marginTop: "16px",
      }}
    >
      {favoriteYarns.map((yarn) => (
        <YarnCard key={yarn.id} yarn={yarn} />
      ))}
    </div>
  );
}