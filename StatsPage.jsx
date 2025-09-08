// src/pages/StatsPage.jsx
import { useEffect, useState } from "react";
import api from "../Utils/api";
import UrlTable from "../Components/UrlTable";
import ErrorMessage from "../Components/ErrorMessage";

export default function StatsPage() {
  const [urls, setUrls] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchStats = async () => {
      try {
        setError("");
        const response = await api.get("/stats");
        setUrls(response.data.urls || []);
      } catch (err) {
        setError("Failed to load statistics. Please try again.");
      }
    };

    fetchStats();
  }, []);

  return (
    <div className="">
      <h2 className="">Shortened URLs Statistics</h2>
      <ErrorMessage message={error} />
      <UrlTable urls={urls} />
    </div>
  );
}
