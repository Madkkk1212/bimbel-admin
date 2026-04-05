'use client';

import React, { use } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight, Star, Globe, MessageSquare, Phone, MapPin, Mail, Smartphone, CheckCircle2 } from 'lucide-react';
import Image from 'next/image';
import { useStore } from '@/store/useStore';

export default function TenantLanding({ params }: { params: Promise<{ tenant: string }> }) {
  const { tenant: tenantSlug } = use(params);
  const { tenant: storeTenant, tutors } = useStore();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  };

  return (
    <div style={{ color: 'white', minHeight: '100vh', position: 'relative', overflow: 'hidden', fontFamily: 'Inter, system-ui, sans-serif' }}>
      {/* Navbar */}
      <nav style={{ 
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100, 
        padding: '24px 48px', display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        backdropFilter: 'blur(20px)', borderBottom: '1px solid rgba(255,255,255,0.05)',
        background: 'rgba(2, 6, 23, 0.3)'
      }}>
        <div style={{ fontSize: '1.5rem', fontWeight: 900, letterSpacing: '-0.04em', display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 20px rgba(var(--primary-rgb), 0.3)' }}>
            <Sparkles size={20} />
          </div>
          {storeTenant?.name || 'Bimbel Luma'}
        </div>
        <div style={{ display: 'flex', gap: '40px', alignItems: 'center', fontSize: '14px', fontWeight: 600 }}>
          <Link href={`/${tenantSlug}/courses`} style={{ opacity: 0.5, transition: 'opacity 0.2s' }}>Program</Link>
          <Link href={`/${tenantSlug}/tutors`} style={{ opacity: 0.5, transition: 'opacity 0.2s' }}>Tentor</Link>
          <Link href={`/${tenantSlug}/pricing`} style={{ opacity: 0.5, transition: 'opacity 0.2s' }}>Biaya</Link>
          <Link href={`/${tenantSlug}/courses`}>
            <button className="btn-premium" style={{ padding: '12px 28px', fontSize: '13px' }}>Mulai Belajar</button>
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section style={{ padding: '220px 48px 140px', textAlign: 'center', position: 'relative' }}>
        <motion.div variants={containerVariants} initial="hidden" animate="visible">
          <motion.div variants={itemVariants} style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '10px 20px', borderRadius: '30px', background: 'rgba(var(--primary-rgb), 0.1)', border: '1px solid rgba(var(--primary-rgb), 0.3)', color: 'var(--primary)', fontSize: '13px', fontWeight: 800, marginBottom: '40px', letterSpacing: '0.05em', textTransform: 'uppercase' }}>
            <Sparkles size={14} /> #1 Premium Learning in Indonesia
          </motion.div>
          
          <motion.h1 variants={itemVariants} style={{ fontSize: 'clamp(3rem, 10vw, 6.5rem)', fontWeight: 950, lineHeight: 0.9, letterSpacing: '-0.05em', marginBottom: '32px' }}>
            Elevate Your <br />
            <span style={{ 
              color: 'transparent',
              WebkitTextStroke: '1px rgba(255,255,255,0.2)',
              backgroundImage: 'linear-gradient(to bottom, var(--primary), white)',
              WebkitBackgroundClip: 'text',
              filter: 'drop-shadow(0 0 30px rgba(var(--primary-rgb), 0.3))'
            }}>Future Experience.</span>
          </motion.h1>
          
          <motion.p variants={itemVariants} style={{ fontSize: '1.25rem', opacity: 0.4, maxWidth: '650px', margin: '0 auto 56px', lineHeight: 1.7, fontWeight: 400 }}>
            Bergabunglah dengan <strong style={{color: 'white'}}>{storeTenant?.name || 'Bimbel Luma'}</strong> dan rasakan transformasi akademis melalui kurikulum adaptif dan bimbingan mentor terbaik pilihan kami.
          </motion.p>
          
          <motion.div variants={itemVariants} style={{ display: 'flex', gap: '24px', justifyContent: 'center' }}>
            <Link href={`/${tenantSlug}/courses`}>
              <button className="btn-premium" style={{ padding: '22px 56px', fontSize: '1.1rem', borderRadius: '16px' }}>
                Daftar Program <ArrowRight size={20} />
              </button>
            </Link>
            <Link href={`/${tenantSlug}/courses`}>
              <button className="glass-card" style={{ padding: '22px 56px', fontSize: '1.1rem', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.1)', color: 'white', background: 'rgba(255,255,255,0.03)' }}>
                Lihat Kurikulum
              </button>
            </Link>
          </motion.div>
        </motion.div>
      </section>

      {/* Featured Tutors Section */}
      <section style={{ padding: '120px 48px', position: 'relative' }}>
        <div style={{ position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)', width: '80%', height: '1px', background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent)' }} />
        
        <div style={{ textAlign: 'center', marginBottom: '80px' }}>
          <h2 style={{ fontSize: '3rem', fontWeight: 900, letterSpacing: '-0.04em', marginBottom: '16px' }}>Mentor Pilihan Terbaik</h2>
          <p style={{ opacity: 0.5, maxWidth: '500px', margin: '0 auto' }}>Belajar langsung dari praktisi dan pendidik berpengalaman di bidangnya.</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '32px', maxWidth: '1400px', margin: '0 auto' }}>
          {tutors.slice(0, 4).map((tutor, i) => (
            <motion.div 
              key={tutor.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-card" 
              style={{ padding: '40px', textAlign: 'center', border: '1px solid rgba(255,255,255,0.05)', position: 'relative' }}
            >
              <div style={{ position: 'relative', width: '140px', height: '140px', borderRadius: '50%', overflow: 'hidden', margin: '0 auto 32px', border: '4px solid rgba(var(--primary-rgb), 0.2)' }}>
                <Image src={tutor.image} alt={tutor.name} fill style={{ objectFit: 'cover' }} unoptimized />
              </div>
              <h3 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '8px' }}>{tutor.name}</h3>
              <p style={{ color: 'var(--primary)', fontWeight: 700, fontSize: '14px', marginBottom: '24px', letterSpacing: '0.02em' }}>{tutor.specialty}</p>
              
              <div style={{ display: 'flex', justifyContent: 'center', gap: '24px', padding: '16px', borderRadius: '12px', background: 'rgba(255,255,255,0.02)' }}>
                <div style={{ textAlign: 'center' }}>
                  <p style={{ fontSize: '10px', opacity: 0.4, textTransform: 'uppercase', fontWeight: 800 }}>Exp</p>
                  <p style={{ fontWeight: 800, fontSize: '16px' }}>{tutor.exp}Y</p>
                </div>
                <div style={{ width: '1px', background: 'rgba(255,255,255,0.05)' }} />
                <div style={{ textAlign: 'center' }}>
                  <p style={{ fontSize: '10px', opacity: 0.4, textTransform: 'uppercase', fontWeight: 800 }}>Rating</p>
                  <p style={{ fontWeight: 800, fontSize: '16px', color: '#f59e0b' }}>{tutor.rating} ★</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer style={{ padding: '120px 48px 60px', borderTop: '1px solid rgba(255,255,255,0.05)', background: 'rgba(2, 6, 23, 0.6)', backdropFilter: 'blur(40px)' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '80px', marginBottom: '80px', maxWidth: '1400px', margin: '0 auto' }}>
          <div>
            <div style={{ fontSize: '1.75rem', fontWeight: 900, marginBottom: '24px', letterSpacing: '-0.04em' }}>{storeTenant?.name || 'Bimbel Luma'}</div>
            <p style={{ opacity: 0.4, lineHeight: 1.8, marginBottom: '40px', fontSize: '15px' }}>Platform bimbingan belajar premium dengan ekosistem digital yang dirancang untuk kesuksesan akademis tanpa batas.</p>
            <div style={{ display: 'flex', gap: '20px' }}>
              <button className="glass-card" style={{ padding: '14px', borderRadius: '14px', border: '1px solid rgba(255,255,255,0.1)' }}><Globe size={20} /></button>
              <button className="glass-card" style={{ padding: '14px', borderRadius: '14px', border: '1px solid rgba(255,255,255,0.1)' }}><MessageSquare size={20} /></button>
              <button className="glass-card" style={{ padding: '14px', borderRadius: '14px', border: '1px solid rgba(255,255,255,0.1)' }}><Phone size={20} /></button>
            </div>
          </div>
          
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px' }}>
            <div>
              <h4 style={{ fontWeight: 800, marginBottom: '32px', fontSize: '14px', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Program</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', opacity: 0.5, fontSize: '14px', fontWeight: 500 }}>
                <Link href="#">Intensif UTBK</Link>
                <Link href="#">Olimpiade Sains</Link>
                <Link href="#">English Mastery</Link>
                <Link href="#">Coding for Kids</Link>
              </div>
            </div>
            <div>
              <h4 style={{ fontWeight: 800, marginBottom: '32px', fontSize: '14px', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Company</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', opacity: 0.5, fontSize: '14px', fontWeight: 500 }}>
                <Link href="#">Tentang Kami</Link>
                <Link href="#">Karir</Link>
                <Link href="#">Press Kit</Link>
                <Link href="#">Hubungi Kami</Link>
              </div>
            </div>
          </div>

          <div>
            <h4 style={{ fontWeight: 800, marginBottom: '32px', fontSize: '14px', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Kantor Pusat</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', opacity: 0.5, fontSize: '14px' }}>
              <div style={{ display: 'flex', gap: '16px' }}><MapPin size={24} style={{ color: 'var(--primary)', flexShrink: 0 }} /> <span>District 8, Treasury Tower Lt. 32, <br />Jakarta Selatan, 12190</span></div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}><Smartphone size={20} style={{ color: 'var(--primary)', flexShrink: 0 }} /> <span>{storeTenant?.whatsapp_number}</span></div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}><Mail size={20} style={{ color: 'var(--primary)', flexShrink: 0 }} /> <span>hello@luma.academy</span></div>
            </div>
          </div>
        </div>
        
        <div style={{ textAlign: 'center', opacity: 0.2, fontSize: '12px', paddingTop: '60px', borderTop: '1px solid rgba(255,255,255,0.05)', fontWeight: 600 }}>
          © 2026 {storeTenant?.name}. MULTI-TENANT SAAS INFRASTRUCTURE. OPERATED BY ANTIGRAVITY OS.
        </div>
      </footer>
    </div>
  );
}
