'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function Home() {
  const router = useRouter();
  
  useEffect(() => {
    // Redirigir automáticamente a la versión orbital minimalista
    router.push('/orbital');
  }, [router]);

  return (
    <div className="w-screen h-screen bg-zinc-950 flex items-center justify-center">
      <div className="text-center">
        <div className="w-16 h-16 border-2 border-cyan-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
        <p className="text-zinc-400 font-mono">Cargando Orbital Prime Vision...</p>
      </div>
    </div>
  );
}