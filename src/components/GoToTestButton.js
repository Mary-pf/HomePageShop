// /src/components/GoToTestButton.js

"use client";

import { useRouter } from "next/navigation";

export default function GoToTestButton({ slug, children }) {
  const router = useRouter();

  const handleClick = () => {
    router.push(`/tests/${slug}`);
  };

  return (
    <button
      onClick={handleClick}
      className="btn btn-light btn-sm"
    >
      {children || "معرفی آزمون"}
    </button>
  );
}
