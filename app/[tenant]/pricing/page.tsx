'use client';

import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { useStore } from '@/store/useStore';
import BottomNav from '@/components/BottomNav';
import { Tag, ShieldCheck, Zap, ArrowRight, X } from 'lucide-react';

export default function PricingPage({ params }: { params: Promise<{ tenant: string }> }) {
  const router = useRouter();
  const { tenant: tenantSlug } = React.use(params);
  const { selectedSubjects, discount, totalPrice, toggleSubject, calculateTotal } = useStore();

  useEffect(() => {
    calculateTotal();
  }, [selectedSubjects, calculateTotal]);

  if (selectedSubjects.length === 0) {
    return (
      <div className="container" style={{ padding: '40px 24px', textAlign: 'center' }}>
        <h1 style={{ fontSize: '2rem', marginBottom: '24px' }}>Keranjang Kosong</h1>
        <button className="btn-premium" onClick={() => router.push(`/${tenantSlug}/courses`)}>
          Kembali ke Pelajaran
        </button>
        <BottomNav tenant={tenantSlug} />
      </div>
    );
  }

  const baseTotal = selectedSubjects.reduce((sum, s) => sum + s.price, 0);

  return (
    <div className="container" style={{ padding: '40px 24px 160px' }}>
      <header style={{ marginBottom: '40px' }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '8px' }}>Ringkasan & Harga</h1>
        <p style={{ opacity: 0.6 }}>Konfirmasi pilihan Anda sebelum melanjutkan ke pembayaran.</p>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '32px' }}>
        {/* Selection List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {selectedSubjects.map((subject) => (
            <div key={subject.id} className="glass-card" style={{ padding: '20px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <h4 style={{ fontSize: '1.1rem' }}>{subject.name}</h4>
                <p style={{ fontSize: '12px', opacity: 0.6 }}>{subject.category}</p>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <span style={{ fontWeight: 600 }}>Rp {subject.price.toLocaleString('id-ID')}</span>
                <button 
                  onClick={() => toggleSubject(subject)}
                  style={{ background: 'none', border: 'none', color: '#f43f5e', cursor: 'pointer', opacity: 0.6 }}
                >
                  <X size={18} />
                </button>
              </div>
            </div>
          ))}
          
          <button 
            onClick={() => router.push(`/${tenantSlug}/courses`)}
            style={{ padding: '16px', borderRadius: '12px', border: '1px dashed var(--surface-border)', background: 'transparent', color: 'white', fontWeight: 600, cursor: 'pointer' }}
          >
            + Tambah Pelajaran Lain
          </button>
        </div>

        {/* Pricing Summary Card */}
        <div className="glass-card" style={{ padding: '40px', height: 'fit-content', border: '1px solid var(--primary)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px', color: 'var(--primary)' }}>
            <Zap size={24} fill="currentColor" />
            <h3 style={{ fontSize: '1.5rem' }}>Total Pembayaran</h3>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '32px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', opacity: 0.7 }}>
              <span>Subtotal</span>
              <span>Rp {baseTotal.toLocaleString('id-ID')}</span>
            </div>
            
            {discount > 0 && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                style={{ display: 'flex', justifyContent: 'space-between', color: '#10b981', fontWeight: 600 }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Tag size={16} />
                  <span>Diskon Paket</span>
                </div>
                <span>- Rp {discount.toLocaleString('id-ID')}</span>
              </motion.div>
            )}

            <div style={{ height: '1px', background: 'var(--surface-border)', margin: '8px 0' }} />
            
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.5rem', fontWeight: 700 }}>
              <span>Total</span>
              <span style={{ color: 'var(--primary)' }}>Rp {totalPrice.toLocaleString('id-ID')}</span>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <button className="btn-premium" style={{ width: '100%' }} onClick={() => router.push(`/${tenantSlug}/checkout`)}>
              Lanjut ke Checkout <ArrowRight size={18} />
            </button>
            
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', opacity: 0.5, fontSize: '12px' }}>
              <ShieldCheck size={14} />
              <span>Pembayaran Aman & Terenkripsi</span>
            </div>
          </div>
        </div>
      </div>

      <BottomNav tenant={tenantSlug} />
    </div>
  );
}
