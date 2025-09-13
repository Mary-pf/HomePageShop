'use client';
import { useParams } from 'next/navigation';
import { useEffect } from 'react';

export default function RedirectPage() {
  const params = useParams();
  const token = params.token;

  useEffect(() => {
    if (token) {
      window.location.href = `https://app.braintest.ir/record/0?token=${token}`;
    }
  }, [token]);

  return (
    <div>
      <p>در حال انتقال...</p>
    </div>
  );
}