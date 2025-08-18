// app/report/[slug]/page.js یا pages/report/[slug].js
'use client';

import React from 'react';
import { useParams } from 'next/navigation';
import { notFound } from 'next/navigation';
import { testsData } from '@/data/testData';
import { Container } from 'react-bootstrap';

const ReportPage = () => {
  const { slug } = useParams();
  const test = testsData.find(t => t.slug === slug);

  if (!test) return notFound();

  return (
    <Container className="py-5" style={{ maxWidth: '800px', direction: 'rtl' }}>
      <h1 className="mb-4">{test.title} - نمونه گزارش</h1>
      
      {/* فرض کن گزارش در test.reportContent ذخیره شده */}
      <div style={{ fontFamily: "'Vazirmatn', sans-serif", lineHeight: 1.6 }}>
        {test.reportContent ? (
          <div dangerouslySetInnerHTML={{ __html: test.reportContent }} />
        ) : (
          <p>گزارشی برای این آزمون موجود نیست.</p>
        )}
      </div>
    </Container>
  );
};

export default ReportPage;
