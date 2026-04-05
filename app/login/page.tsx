'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { Shield, Lock, Mail, ArrowRight, Sparkles } from 'lucide-react';
import { useStore } from '@/store/useStore';
import '../globals.css';

export default function LoginPage() {
  const [email, setEmail] = useState('admin@luma.com');
  const [password, setPassword] = useState('password123');
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const login = useStore((state) => state.login);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Dummy Authentication Logic
    setTimeout(() => {
      if (email.includes('super')) {
        login({ id: '1', email, role: 'super_admin' });
        router.push('/admin');
      } else {
        login({ id: '2', email, role: 'tenant_admin', tenant_id: 'luma' });
        router.push('/dashboard');
      }
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="landing-container flex-center" style={{ minHeight: '100vh', flexDirection: 'column' }}>
      <div className="mesh-bg" />
      <div className="glow-blob" style={{ top: '10%', left: '10%' }} />
      <div className="glow-blob" style={{ bottom: '10%', right: '10%', opacity: 0.5 }} />

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="glass-card"
        style={{ width: '100%', maxWidth: '440px', padding: '48px', textAlign: 'center' }}
      >
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '32px' }}>
          <div style={{ width: '64px', height: '64px', borderRadius: '16px', background: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white' }}>
            <Shield size={32} />
          </div>
        </div>

        <h1 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '8px' }}>Bimbel Luma OS</h1>
        <p style={{ opacity: 0.6, marginBottom: '40px' }}>Masuk untuk mengelola platform bimbingan belajar Anda.</p>

        <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '20px', textAlign: 'left' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label style={{ fontSize: '13px', fontWeight: 600, opacity: 0.6 }}>Email Address</label>
            <div style={{ position: 'relative' }}>
              <Mail size={18} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', opacity: 0.4 }} />
              <input 
                required
                type="email" 
                placeholder="admin@luma.com" 
                className="input-field"
                style={{ width: '100%', padding: '14px 14px 14px 48px', borderRadius: '12px', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--surface-border)', color: 'white' }}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label style={{ fontSize: '13px', fontWeight: 600, opacity: 0.6 }}>Password</label>
            <div style={{ position: 'relative' }}>
              <Lock size={18} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', opacity: 0.4 }} />
              <input 
                required
                type="password" 
                placeholder="••••••••" 
                style={{ width: '100%', padding: '14px 14px 14px 48px', borderRadius: '12px', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--surface-border)', color: 'white' }}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>

          <button type="submit" disabled={loading} className="btn-premium" style={{ width: '100%', marginTop: '12px' }}>
            {loading ? 'Authenticating...' : 'Sign In Now'} <ArrowRight size={18} />
          </button>
        </form>

        <div style={{ marginTop: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', opacity: 0.4, fontSize: '12px' }}>
          <Sparkles size={14} />
          <span>Lupa password? Hubungi Super Admin</span>
        </div>
      </motion.div>

      <div style={{ marginTop: '40px', opacity: 0.3, textAlign: 'center' }}>
        <p style={{ fontSize: '12px' }}>Hint: Use "super@admin.com" for Super Admin access.</p>
      </div>
    </div>
  );
}
