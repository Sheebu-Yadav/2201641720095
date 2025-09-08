// src/pages/ShortenerPage.jsx
import { useState } from "react";
import UrlForm from "../Components/UrlForm";

export default function ShortenerPage() {
  const [shortened, setShortened] = useState(null);

  return (
    <div className="">
      <h2 className="">Shorten Your URL</h2>
      <UrlForm onShortened={(data) => setShortened(data)} />

      {shortened && (
        <div className="">
          <p className="">
            <span className="">Short URL: </span>
            <a
              href={shortened.shortUrl}
              target="_blank"
              rel="noreferrer"
              className=""
            >
              {shortened.shortUrl}
            </a>
          </p>
          <p>
            <span className="">Expiry Date: </span>
            {shortened.expiryDate || "Not provided"}
          </p>
          <p>
            <span className="">Clicks: </span>
            {shortened.clicks ?? 0}
          </p>
        </div>
      )}
    </div>
  );
}
