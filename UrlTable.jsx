// src/components/UrlTable.jsx
export default function UrlTable({ urls }) {
  if (!urls || urls.length === 0) {
    return <p className="">No shortened URLs yet.</p>;
  }

  return (
    <div className="">
      <table className="">
        <thead className="">
          <tr>
            <th className="">Original URL</th>
            <th className="">Short URL</th>
            <th className="">Expiry</th>
            <th className="">Clicks</th>
            <th className="">Last Location</th>
          </tr>
        </thead>
        <tbody>
          {urls.map((u, i) => (
            <tr key={i} className="">
              <td className="">{u.originalUrl}</td>
              <td className="">
                <a href={u.shortUrl} target="_blank" rel="noreferrer">
                  {u.shortUrl}
                </a>
              </td>
              <td className="">{u.expiryDate}</td>
              <td className="">{u.clicks}</td>
              <td className="">{u.lastLocation}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
