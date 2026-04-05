'use client';

import React, { use } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, ArrowRight, CheckCircle2, ChevronLeft, ShoppingCart, Trash2, Tag } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useStore } from '@/store/useStore';

export default function ClassSelectionPage({ params }: { params: Promise<{ tenant: string }> }) {
  const { tenant } = use(params);
  const router = useRouter();
  const { 
    subjects, 
    selectedClass, 
    selectedSubjects, 
    toggleSubject, 
    totalPrice, 
    discount 
  } = useStore();

  // Filter subjects based on selected class from store
  const filteredSubjects = subjects.filter(s => s.level === selectedClass);

  const handleCheckout = () => {
    if (selectedSubjects.length === 0) return;
    router.push(`/${tenant}/checkout`);
  };

  return (
    <div style={{ padding: '120px 48px', minHeight: '100vh', display: 'grid', gridTemplateColumns: '1fr 400px', gap: '48px', maxWidth: '1400px', margin: '0 auto' }}>
      
      {/* Left Column: Subject Selection */}
      <div>
        <header style={{ marginBottom: '48px' }}>
          <Link href={`/${tenant}/courses`} style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', color: 'var(--primary)', fontWeight: 700, marginBottom: '24px', fontSize: '14px' }}>
            <ChevronLeft size={18} /> Kembali ke Jenjang
          </Link>
          <h1 style={{ fontSize: '3.5rem', fontWeight: 900, marginBottom: '16px' }}>Pilih <span style={{ color: 'var(--primary)' }}>Mata Pelajaran.</span></h1>
          <p style={{ opacity: 0.5, fontSize: '1.1rem' }}>Pilih minimal 1 subjek untuk jenjang {selectedClass || 'Pilihan'}.</p>
        </header>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '20px' }}>
          <AnimatePresence mode="popLayout">
            {filteredSubjects.map((subject, i) => {
              const isSelected = selectedSubjects.some(s => s.id === subject.id);
              return (
                <motion.div
                  key={subject.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={() => toggleSubject(subject)}
                  className="glass-card"
                  style={{ 
                    padding: '32px', 
                    cursor: 'pointer', 
                    border: isSelected ? '2px solid var(--primary)' : '1px solid rgba(255,255,255,0.05)',
                    background: isSelected ? 'rgba(var(--primary-rgb), 0.1)' : 'rgba(255,255,255,0.02)',
                    position: 'relative',
                    transition: 'all 0.3s ease'
                  }}
                >
                  {isSelected && (
                    <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} style={{ position: 'absolute', top: '16px', right: '16px', color: 'var(--primary)' }}>
                      <CheckCircle2 size={24} />
                    </motion.div>
                  )}
                  <h3 style={{ fontSize: '1.25rem', fontWeight: 800, marginBottom: '8px' }}>{subject.name}</h3>
                  <p style={{ fontSize: '13px', opacity: 0.5, marginBottom: '24px' }}>{subject.category}</p>
                  <p style={{ fontSize: '1.25rem', fontWeight: 800 }}>Rp {subject.price.toLocaleString('id-ID')}</p>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>

      {/* Right Column: Cart Summary */}
      <div style={{ position: 'sticky', top: '120px', height: 'fit-content' }}>
        <div className="glass-card" style={{ padding: '40px', border: '1px solid rgba(255,255,255,0.1)' }}>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '32px', display: 'flex', alignItems: 'center', gap: '12px' }}>
            <ShoppingCart size={24} /> Ringkasan Pendaftaran
          </h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', marginBottom: '32px' }}>
            {selectedSubjects.length === 0 ? (
              <p style={{ opacity: 0.4, textAlign: 'center', padding: '40px 0', border: '1px dashed rgba(255,255,255,0.1)', borderRadius: '16px' }}>
                Belum ada subjek terpilih
              </p>
            ) : (
              selectedSubjects.map((s) => (
                <motion.div 
                  key={s.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
                >
                  <div style={{ fontSize: '14px', fontWeight: 600 }}>{s.name}</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <span style={{ fontSize: '14px', fontWeight: 700 }}>Rp {s.price.toLocaleString('id-ID')}</span>
                    <button onClick={() => toggleSubject(s)} style={{ background: 'none', border: 'none', color: '#f43f5e', opacity: 0.5, cursor: 'pointer' }}><Trash2 size={16} /></button>
                  </div>
                </motion.div>
              ))
            )}
          </div>

          <div style={{ padding: '24px 0', borderTop: '1px solid rgba(255,255,255,0.1)', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', opacity: 0.5, fontSize: '14px' }}>
              <span>Subtotal</span>
              <span>Rp {(totalPrice + discount).toLocaleString('id-ID')}</span>
            </div>
            {discount > 0 && (
              <div style={{ display: 'flex', justifyContent: 'space-between', color: '#10b981', fontSize: '14px', fontWeight: 700 }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><Tag size={14} /> Diskon Bundling</span>
                <span>- Rp {discount.toLocaleString('id-ID')}</span>
              </div>
            )}
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.5rem', fontWeight: 900, marginTop: '8px' }}>
              <span>Total</span>
              <span>Rp {totalPrice.toLocaleString('id-ID')}</span>
            </div>
          </div>

          <button 
            disabled={selectedSubjects.length === 0}
            onClick={handleCheckout}
            className="btn-premium" 
            style={{ width: '100%', marginTop: '32px', padding: '20px', opacity: selectedSubjects.length === 0 ? 0.3 : 1 }}
          >
            Lanjut ke Pembayaran <ArrowRight size={20} />
          </button>
          
          <p style={{ textAlign: 'center', fontSize: '11px', opacity: 0.4, marginTop: '20px' }}>
            *Diskon 10% untuk 3+ subjek, 20% untuk 5+ subjek.
          </p>
        </div>
      </div>
    </div>
  );
}
