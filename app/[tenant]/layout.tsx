import React from 'react';
import { Metadata } from 'next';
import BrandProvider from '@/components/BrandProvider';
import Navbar from '@/components/Navbar';
import BottomNav from '@/components/BottomNav';
import '../globals.css';

interface Props {
  children: React.ReactNode;
  params: Promise<{ tenant: string }>;
}

export async function generateMetadata({ params }: { params: Promise<{ tenant: string }> }): Promise<Metadata> {
  const { tenant } = await params;
  return {
    title: `${tenant.toUpperCase()} | Premium Tutoring Platform`,
    description: `Daftar bimbingan belajar terbaik di ${tenant.toUpperCase()}. Pengalaman belajar sinematik dan efektif.`,
  };
}

export default async function TenantLayout({ children, params }: Props) {
  // Unwrap params in Server Component
  const { tenant: tenantSlug } = await params;

  return (
    <BrandProvider tenantSlug={tenantSlug}>
      <div className="mesh-bg" />
      <div className="glow-blob" style={{ top: '10%', left: '10%' }} />
      <div className="glow-blob" style={{ bottom: '10%', right: '10%', opacity: 0.5 }} />
      
      <Navbar />
      
      <main style={{ minHeight: '100vh', position: 'relative', zIndex: 1 }}>
        {children}
      </main>

      <BottomNav tenant={tenantSlug} />
    </BrandProvider>
  );
}
