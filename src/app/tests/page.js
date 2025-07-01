'use client';
import Link from 'next/link';
import { tests } from './data';

export default function TestsPage() {
  return (
    <div className="p-4">
      <h1 className="text-2xl mb-4">لیست آزمون‌ها</h1>
      <ul className="space-y-2">
        {tests.map((t) => (
          <li key={t.slug}>
            <Link
              href={`/tests/${t.slug}`}
              className="text-blue-600 hover:underline"
            >
              {t.title}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
