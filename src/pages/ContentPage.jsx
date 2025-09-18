import { useParams } from "react-router-dom";
import { celestialObjects } from "../data/celestialObjects";
import NavigateBackButton from "../components/NavigateBackButton";

export default function ContentPage() {
  const { id } = useParams();
  const object = celestialObjects.find((obj) => obj.id === id);

  if (!object) return <p className="container">Object not found!</p>;

  return (
    <div className="container">
      <h2 className="text-2xl font-bold">{object.title}</h2>
      <p className="mt-2">{object.content}</p>
      <NavigateBackButton />
    </div>
  );
}
