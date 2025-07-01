import { notFound } from 'next/navigation';
import { tests } from '../data';

export default function TestPage({ params }) {
  const { slug } = params;
  const test = tests.find((t) => t.slug === slug);
  if (!test) {
    notFound(); 
  }

  return (
    <div className="p-4">
      <h1 className="text-2xl mb-2">{test.title}</h1>
      <div className="border p-4 rounded bg-white">
        {test.intro}
      </div>
    </div>
  );
}

export async function generateStaticParams() {
  return tests.map((t) => ({ slug: t.slug }));
}
