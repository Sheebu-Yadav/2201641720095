// src/App.jsx
import { Routes, Route } from "react-router-dom";
// import Navbar from "./Components/Navbar";
// import ShortenerPage from "./Pages/ShortenerPage";
import StatsPage from "./Pages/StatsPage";
import ShortenerPage from "./Pages/ShortnerPage";
import Navbar from "./Components/Navabar";

export default function App() {
  return (
    <div className="">
      <Navbar />
      <main className="">
        <Routes>
          <Route path="/" element={<ShortenerPage />} />
          <Route path="/stats" element={<StatsPage />} />
        </Routes>
      </main>
    </div>
  );
}
