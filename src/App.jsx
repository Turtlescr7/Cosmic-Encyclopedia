import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import NavBar from "./components/NavBar";
import HomePage from "./pages/HomePage";
import ContentPage from "./pages/ContentPage";
import CategoryPage from "./pages/CategoryPage";

export default function App() {
  return (
    <Router>
      <NavBar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/:type" element={<CategoryPage />} />
        <Route path="/object/:id" element={<ContentPage />} />
      </Routes>
    </Router>
  );
}
