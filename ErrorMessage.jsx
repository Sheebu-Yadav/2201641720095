// src/components/ErrorMessage.jsx
export default function ErrorMessage({ message }) {
  if (!message) return null;

  return (
    <div className="">
      {message}
    </div>
  );
}
