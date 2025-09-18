import { useParams, Link } from "react-router-dom";
import { celestialObjects } from "../data/celestialObjects";

export default function CategoryPage() {
  const { type } = useParams();

  // Filter objects by category type
  const filteredObjects = celestialObjects.filter((obj) => obj.type === type);

  if (filteredObjects.length === 0) {
    return (
      <div className="container">
        <p>No objects found in this category.</p>
      </div>
    );
  }

  // Capitalize first letter for display
  const title = type.charAt(0).toUpperCase() + type.slice(1);

  return (
    <div className="container">
      <h1 className="text-2xl font-bold">{title}</h1>
      <ul className="mt-4 space-y-2">
        {filteredObjects.map((obj) => (
          <li key={obj.id}>
            {/* Updated link to use /object/:id */}
            <Link to={`/object/${obj.id}`} className="text-blue-500 underline">
              {obj.title}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
