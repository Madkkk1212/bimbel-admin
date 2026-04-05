'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Layout, ArrowRight, Sparkles, Zap, Smartphone, Globe, Layers, Activity } from 'lucide-react';
import Link from 'next/link';
import './globals.css';

export default function PlatformHome() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  };

  return (
    <div className="landing-container" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', color: 'white', fontFamily: 'Inter, sans-serif' }}>
      <div className="mesh-bg" style={{ opacity: 0.4 }} />
      <div className="glow-blob" style={{ top: '10%', left: '20%', filter: 'blur(100px)' }} />
      <div className="glow-blob" style={{ bottom: '10%', right: '20%', opacity: 0.3 }} />
      
      {/* Platform Header */}
      <nav style={{ padding: '32px 64px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', zIndex: 10 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '1.25rem', fontWeight: 900, letterSpacing: '-0.02em' }}>
          <div style={{ padding: '8px', borderRadius: '8px', background: 'var(--primary)', color: 'white' }}>
            <Layers size={20} />
          </div>
          Bimbel Luma OS
        </div>
        <div style={{ display: 'flex', gap: '32px', fontSize: '14px', fontWeight: 600, opacity: 0.6 }}>
          <span>Marketplace</span>
          <span>Enterprise</span>
          <span>API Docs</span>
        </div>
      </nav>

      <main style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '64px' }}>
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          style={{ textAlign: 'center', maxWidth: '1000px', zIndex: 1 }}
        >
          <motion.div variants={itemVariants} style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '8px 16px', borderRadius: '20px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', marginBottom: '32px', fontSize: '12px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.1em' }}>
            <Activity size={14} color="var(--primary)" />
            Core Infrastructure v2.4 Active
          </motion.div>
          
          <motion.h1 variants={itemVariants} style={{ fontSize: 'clamp(3rem, 8vw, 5.5rem)', lineHeight: 0.9, marginBottom: '32px', fontWeight: 950, letterSpacing: '-0.05em' }}>
            The Operating System for <br />
            <span style={{ color: 'var(--primary)' }}>Modern Education.</span>
          </motion.h1>
          
          <motion.p variants={itemVariants} style={{ fontSize: '1.25rem', opacity: 0.5, marginBottom: '64px', maxWidth: '700px', margin: '0 auto 64px', lineHeight: 1.6 }}>
            Kelola ribuan lembaga bimbingan belajar dalam satu infrastruktur terpadu. Arsitektur multi-tenant dengan branding dinamis dan manajemen inventaris cerdas.
          </motion.p>

          <motion.div variants={itemVariants} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '24px' }}>
            <Link href="/admin">
              <div className="glass-card" style={{ padding: '48px', textAlign: 'left', cursor: 'pointer', border: '1px solid rgba(255,255,255,0.05)', transition: 'all 0.3s' }}>
                <div style={{ width: '56px', height: '56px', borderRadius: '16px', background: 'rgba(var(--primary-rgb), 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '32px', color: 'var(--primary)' }}>
                  <Shield size={28} />
                </div>
                <h3 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '16px' }}>Super Admin Center</h3>
                <p style={{ fontSize: '15px', opacity: 0.5, marginBottom: '32px', lineHeight: 1.6 }}>Kontrol penuh atas seluruh ekosistem. Kelola tenant, pantau pendapatan global, dan konfigurasi sistem.</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: 'var(--primary)', fontWeight: 700, fontSize: '14px' }}>
                  Open Command Center <ArrowRight size={18} />
                </div>
              </div>
            </Link>

            <Link href="/luma">
              <div className="glass-card" style={{ padding: '48px', textAlign: 'left', cursor: 'pointer', border: '1px solid rgba(var(--primary-rgb), 0.3)', background: 'rgba(var(--primary-rgb), 0.03)', transition: 'all 0.3s' }}>
                <div style={{ width: '56px', height: '56px', borderRadius: '16px', background: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '32px', color: 'white' }}>
                  <Globe size={28} />
                </div>
                <h3 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '16px' }}>Demo Storefront</h3>
                <p style={{ fontSize: '15px', opacity: 0.5, marginBottom: '32px', lineHeight: 1.6 }}>Lihat implementasi branding dinamis pada tenant 'Luma Academy'. Rasakan pengalaman siswa secara langsung.</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: 'white', fontWeight: 700, fontSize: '14px' }}>
                  Explore Luma Academy <ArrowRight size={18} />
                </div>
              </div>
            </Link>
          </motion.div>

          {/* Footer Metadata */}
          <motion.div variants={itemVariants} style={{ marginTop: '80px', display: 'flex', justifyContent: 'center', gap: '64px', opacity: 0.3 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '13px', fontWeight: 600 }}>
              <Zap size={16} /> Ultra Fast Serverless
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '13px', fontWeight: 600 }}>
              <Smartphone size={16} /> Native-feel Mobile
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '13px', fontWeight: 600 }}>
              <Layout size={16} /> Dynamic Branding
            </div>
          </motion.div>
        </motion.div>
      </main>

      <footer style={{ padding: '48px', textAlign: 'center', opacity: 0.2, fontSize: '11px', fontWeight: 700, letterSpacing: '0.1em' }}>
        POWERED BY ANTIGRAVITY ENGINE © 2026. ALL RIGHTS RESERVED.
      </footer>
    </div>
  );
}
