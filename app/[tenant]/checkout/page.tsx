'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { useStore } from '@/store/useStore';
import BottomNav from '@/components/BottomNav';
import { User, Smartphone, Mail, ArrowRight, CheckCircle } from 'lucide-react';

export default function CheckoutPage({ params }: { params: Promise<{ tenant: string }> }) {
  const router = useRouter();
  const { tenant: tenantSlug } = React.use(params);
  const { selectedSubjects, totalPrice, clearSelection } = useStore();
  const [loading, setLoading] = useState(false);

  React.useEffect(() => {
    if (selectedSubjects.length === 0) {
      router.push(`/${tenantSlug}/courses`);
    }
  }, [selectedSubjects, tenantSlug, router]);

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: ''
  });

  if (selectedSubjects.length === 0) {
    return null;
  }

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulate API Call / Midtrans Token Fetch
    setTimeout(() => {
      setLoading(false);
      // In a real app, we'd open Midtrans Snap here.
      // For the demo, we redirect to a success page.
      router.push(`/${tenantSlug}/success`);
    }, 2000);
  };

  return (
    <div className="container" style={{ padding: '40px 24px 160px' }}>
      <header style={{ marginBottom: '40px' }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '8px' }}>Pendaftaran <br /><span>Informasi Siswa</span></h1>
        <p style={{ opacity: 0.6 }}>Isi data diri dengan benar untuk aktivasi akun belajar.</p>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '40px' }}>
        {/* Checkout Form */}
        <form onSubmit={handleCheckout} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <div className="glass-card" style={{ padding: '32px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label style={{ fontSize: '14px', fontWeight: 600, opacity: 0.8 }}>Nama Lengkap</label>
                <div style={{ position: 'relative' }}>
                  <User size={18} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', opacity: 0.4 }} />
                  <input 
                    required
                    type="text" 
                    placeholder="Contoh: Budi Santoso" 
                    style={{ width: '100%', padding: '16px 16px 16px 48px', borderRadius: '12px', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--surface-border)', color: 'white', fontSize: '16px' }}
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label style={{ fontSize: '14px', fontWeight: 600, opacity: 0.8 }}>Nomor WhatsApp</label>
                <div style={{ position: 'relative' }}>
                  <Smartphone size={18} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', opacity: 0.4 }} />
                  <input 
                    required
                    type="tel" 
                    placeholder="Contoh: 08123456789" 
                    style={{ width: '100%', padding: '16px 16px 16px 48px', borderRadius: '12px', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--surface-border)', color: 'white', fontSize: '16px' }}
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  />
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label style={{ fontSize: '14px', fontWeight: 600, opacity: 0.8 }}>Email Aktif</label>
                <div style={{ position: 'relative' }}>
                  <Mail size={18} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', opacity: 0.4 }} />
                  <input 
                    required
                    type="email" 
                    placeholder="Contoh: budi@gmail.com" 
                    style={{ width: '100%', padding: '16px 16px 16px 48px', borderRadius: '12px', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--surface-border)', color: 'white', fontSize: '16px' }}
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>
              </div>
            </div>
          </div>

          <button type="submit" disabled={loading} className="btn-premium" style={{ width: '100%', opacity: loading ? 0.7 : 1 }}>
            {loading ? 'Memproses Pendaftaran...' : 'Lanjut ke Pembayaran'} <ArrowRight size={18} />
          </button>
        </form>

        {/* Order Summary */}
        <div>
          <div className="glass-card" style={{ padding: '32px' }}>
            <h3 style={{ fontSize: '1.25rem', marginBottom: '24px' }}>Order Ringkasan</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {selectedSubjects.map((subject) => (
                <div key={subject.id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px' }}>
                  <span style={{ opacity: 0.7 }}>{subject.name}</span>
                  <span style={{ fontWeight: 600 }}>Rp {subject.price.toLocaleString('id-ID')}</span>
                </div>
              ))}
              
              <div style={{ height: '1px', background: 'var(--surface-border)', margin: '8px 0' }} />
              
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.25rem', fontWeight: 700 }}>
                <span>Total</span>
                <span style={{ color: 'var(--primary)' }}>Rp {totalPrice.toLocaleString('id-ID')}</span>
              </div>

              <div style={{ background: 'rgba(var(--primary-rgb), 0.1)', border: '1px solid var(--primary)', borderRadius: '12px', padding: '16px', marginTop: '16px' }}>
                <div style={{ display: 'flex', gap: '12px', alignItems: 'center', fontSize: '13px' }}>
                  <CheckCircle size={18} style={{ color: 'var(--primary)' }} />
                  <p>Akses akun belajar akan langsung dikirim via WhatsApp setelah pembayaran berhasil.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <BottomNav tenant={tenantSlug} />
    </div>
  );
}
