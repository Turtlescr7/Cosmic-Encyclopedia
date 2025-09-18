import { useNavigate } from "react-router-dom";

export default function NavigateBackButton() {
  const navigate = useNavigate();
  return (
    <button
      onClick={() => navigate(-1)}
      className="mt-4 px-4 py-2 bg-blue-500 text-white rounded"
    >
      ⬅ Back
    </button>
  );
}
