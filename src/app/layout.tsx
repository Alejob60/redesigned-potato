// Layout Principal - Orbital Prime
// src/app/layout.tsx

import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import clsx from 'clsx';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Orbital Prime - Dashboard de Inteligencia',
  description: 'Sistema de monitoreo inteligente con IA para 450 cámaras',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body className={`${inter.className} bg-zinc-950 text-white overflow-hidden`}>
        {children}
      </body>
    </html>
  );
}