import type { Metadata } from 'next';
import './globals.css';
import { StoreProvider } from '../context/StoreContext';

export const metadata: Metadata = {
  title: 'HarborHomeRugs | Hand-Knotted Oushak & Luxury Handmade Carpets',
  description: 'Comfort • Style • Timeless — Rugs That Make A Home. Shop authentic hand-knotted Turkish Oushak rugs, vintage floral medallions, and custom runners crafted in India.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Inter:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-[#faf8f5] text-[#1c1917] selection:bg-[#996535] selection:text-white">
        <StoreProvider>
          {children}
        </StoreProvider>
      </body>
    </html>
  );
}
