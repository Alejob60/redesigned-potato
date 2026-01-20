'use client';

import React from 'react';
import dynamic from 'next/dynamic';

// Import dinámico para evitar problemas de SSR con componentes que usan window/document
const OmnisienceLayout = dynamic(
  () => import('../components/OmnisienceLayoutV2'),
  { ssr: false }
);

export default function OmnisiencePage() {
  return (
    <div className="h-screen w-screen overflow-hidden">
      <OmnisienceLayout />
    </div>
  );
}