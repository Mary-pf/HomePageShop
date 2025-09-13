'use client';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function RedirectPage() {
  const router = useRouter();

  useEffect(() => {
    window.location.href = `https://app.braintest.ir/`;
  });

  return (
    <div>
      <p>در حال انتقال...</p>
    </div>
  );
}