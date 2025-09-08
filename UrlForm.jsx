// src/components/UrlForm.jsx
import { useState } from "react";
import api from "../Utils/api";
import ErrorMessage from "./ErrorMessage";

export default function UrlForm({ onShortened }) {
  const [url, setUrl] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!url.trim()) {
      setError("Please enter a valid URL.");
      return;
    }

    try {
      const response = await api.post("/shorten", { url });
      onShortened(response.data);
      setUrl("");
    } catch (err) {
      setError("Failed to shorten URL. Please try again.");
    }
  };

  return (
    <div className="">
      <form onSubmit={handleSubmit} className="">
        <input
          type="url"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="Enter a long URL"
          className=""
        />
        <button
          type="submit"
          className=""
        >
          Shorten
        </button>
      </form>
      <ErrorMessage message={error} />
    </div>
  );
}
