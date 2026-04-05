'use client';

import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { useStore } from '@/store/useStore';
import { CheckCircle2, MessageSquare, ArrowRight, BookOpen } from 'lucide-react';

export default function SuccessPage({ params }: { params: Promise<{ tenant: string }> }) {
  const router = useRouter();
  const { tenant: tenantSlug } = React.use(params);
  const { clearSelection } = useStore();

  useEffect(() => {
    clearSelection();
  }, [clearSelection]);

  return (
    <div className="container flex-center" style={{ minHeight: '90vh', flexDirection: 'column', textAlign: 'center' }}>
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, type: 'spring' }}
      >
        <div style={{ 
          width: '120px', 
          height: '120px', 
          borderRadius: '50%', 
          background: 'rgba(16, 185, 129, 0.1)', 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center', 
          margin: '0 auto 32px',
          color: '#10b981'
        }}>
          <CheckCircle2 size={64} />
        </div>

        <h1 style={{ fontSize: '3rem', marginBottom: '16px' }}>Pendaftaran Berhasil!</h1>
        <p style={{ fontSize: '1.2rem', opacity: 0.7, maxWidth: '500px', margin: '0 auto 40px' }}>
          Selamat! Data Anda telah kami terima. Instruksi aktivasi akun dan detail pembayaran telah dikirim ke WhatsApp Anda.
        </p>

        <div className="flex-center" style={{ gap: '16px', flexDirection: 'column' }}>
          <button 
            className="btn-premium" 
            style={{ width: '100%', maxWidth: '300px', background: '#25D366' }}
            onClick={() => window.open(`https://wa.me/628123456789?text=Halo, saya ingin konfirmasi pendaftaran bimbel.`, '_blank')}
          >
            <MessageSquare size={20} /> Konfirmasi WhatsApp
          </button>
          
          <button 
            className="btn-premium" 
            style={{ width: '100%', maxWidth: '300px', background: 'transparent', border: '1px solid var(--surface-border)', boxShadow: 'none' }}
            onClick={() => router.push(`/${tenantSlug}`)}
          >
            Kembali ke Beranda <ArrowRight size={18} />
          </button>
        </div>
      </motion.div>

      <div style={{ marginTop: '80px', opacity: 0.4 }}>
        <BookOpen size={48} />
      </div>
    </div>
  );
}
