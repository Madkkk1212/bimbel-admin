'use client';

import React, { use } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Star, MessageSquare, Phone, GraduationCap, Award, BookOpen, Search } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useStore } from '@/store/useStore';

export default function TutorsPage({ params }: { params: Promise<{ tenant: string }> }) {
  const { tenant: tenantSlug } = use(params);
  const { tutors, tenant } = useStore();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  };

  return (
    <div style={{ color: 'white', minHeight: '100vh', padding: '120px 48px', position: 'relative' }}>
      {/* Background Decor */}
      <div style={{ position: 'fixed', top: '-10%', right: '-10%', width: '500px', height: '500px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(var(--primary-rgb), 0.15) 0%, transparent 70%)', filter: 'blur(80px)', pointerEvents: 'none', zIndex: 0 }} />
      <div style={{ position: 'fixed', bottom: '-10%', left: '-10%', width: '600px', height: '600px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(var(--primary-rgb), 0.1) 0%, transparent 70%)', filter: 'blur(100px)', pointerEvents: 'none', zIndex: 0 }} />

      <header style={{ textAlign: 'center', marginBottom: '80px', position: 'relative', zIndex: 1 }}>
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '10px 20px', borderRadius: '30px', background: 'rgba(var(--primary-rgb), 0.1)', border: '1px solid rgba(var(--primary-rgb), 0.2)', color: 'var(--primary)', fontSize: '13px', fontWeight: 800, marginBottom: '32px', letterSpacing: '0.05em', textTransform: 'uppercase' }}>
          <Sparkles size={14} /> Expert Mentors Only
        </motion.div>
        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} style={{ fontSize: 'clamp(2.5rem, 8vw, 4.5rem)', fontWeight: 950, letterSpacing: '-0.04em', lineHeight: 1.1, marginBottom: '24px' }}>
          Meet Your <span style={{ color: 'var(--primary)' }}>Future Mentor.</span>
        </motion.h1>
        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} style={{ opacity: 0.5, fontSize: '1.25rem', maxWidth: '700px', margin: '0 auto', lineHeight: 1.7 }}>
          Kami hanya bekerja dengan 1% edukator terbaik yang memiliki rekam jejak terbukti dalam mensukseskan ribuan siswa meraih mimpi mereka.
        </motion.p>
      </header>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(380px, 1fr))', gap: '32px', maxWidth: '1400px', margin: '0 auto', position: 'relative', zIndex: 1 }}
      >
        {tutors.map((tutor) => (
          <motion.div 
            key={tutor.id}
            variants={itemVariants}
            whileHover={{ y: -10 }}
            className="glass-card" 
            style={{ 
              padding: '0', 
              overflow: 'hidden', 
              border: '1px solid rgba(255,255,255,0.05)',
              background: 'rgba(255,255,255,0.02)',
              backdropFilter: 'blur(20px)',
              borderRadius: '24px'
            }}
          >
            <div style={{ position: 'relative', height: '240px', overflow: 'hidden' }}>
              <Image src={tutor.image} alt={tutor.name} fill style={{ objectFit: 'cover' }} unoptimized />
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, transparent 40%, rgba(2, 6, 23, 0.9) 100%)' }} />
              <div style={{ position: 'absolute', bottom: '24px', left: '24px' }}>
                <span style={{ background: 'var(--primary)', color: 'white', padding: '6px 12px', borderRadius: '8px', fontSize: '11px', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.05em' }}>{tutor.specialty.split('&')[0]}</span>
              </div>
            </div>

            <div style={{ padding: '32px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
                <div>
                  <h3 style={{ fontSize: '1.75rem', fontWeight: 800, marginBottom: '4px' }}>{tutor.name}</h3>
                  <p style={{ opacity: 0.5, fontSize: '14px', fontWeight: 500 }}>{tutor.specialty}</p>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', background: 'rgba(245, 158, 11, 0.1)', color: '#f59e0b', padding: '6px 12px', borderRadius: '12px', fontSize: '14px', fontWeight: 800 }}>
                  <Star size={16} fill="#f59e0b" /> {tutor.rating}
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '32px' }}>
                <div style={{ padding: '16px', borderRadius: '16px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.05)' }}>
                  <p style={{ fontSize: '10px', opacity: 0.4, textTransform: 'uppercase', fontWeight: 800, marginBottom: '4px' }}>Experience</p>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: '4px' }}>
                    <span style={{ fontSize: '20px', fontWeight: 900 }}>{tutor.exp}</span>
                    <span style={{ fontSize: '12px', opacity: 0.5, fontWeight: 700 }}>Years</span>
                  </div>
                </div>
                <div style={{ padding: '16px', borderRadius: '16px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.05)' }}>
                  <p style={{ fontSize: '10px', opacity: 0.4, textTransform: 'uppercase', fontWeight: 800, marginBottom: '4px' }}>Students</p>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: '4px' }}>
                    <span style={{ fontSize: '20px', fontWeight: 900 }}>{tutor.students}+</span>
                    <span style={{ fontSize: '12px', opacity: 0.5, fontWeight: 700 }}>Alumni</span>
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '12px' }}>
                <button className="btn-premium" style={{ flex: 1, padding: '16px', borderRadius: '14px', fontSize: '14px' }}>Daftar Kelas</button>
                <Link href={`https://wa.me/${tenant.whatsapp_number}?text=Halo, saya ingin bertanya tentang kelas dengan ${tutor.name}`} target="_blank">
                  <button className="glass-card" style={{ padding: '16px', borderRadius: '14px', border: '1px solid rgba(255,255,255,0.1)', color: 'white', background: 'rgba(255,255,255,0.05)' }}>
                    <MessageSquare size={20} />
                  </button>
                </Link>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Stats Section */}
      <section style={{ marginTop: '120px', padding: '80px', borderRadius: '40px', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', textAlign: 'center', position: 'relative', zIndex: 1 }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '60px' }}>
          <div>
            <div style={{ width: '48px', height: '48px', borderRadius: '14px', background: 'rgba(var(--primary-rgb), 0.1)', color: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px' }}><Award size={24} /></div>
            <h4 style={{ fontSize: '2.5rem', fontWeight: 900, marginBottom: '8px' }}>98%</h4>
            <p style={{ opacity: 0.4, fontSize: '14px', fontWeight: 600 }}>Kepuasan Siswa</p>
          </div>
          <div>
            <div style={{ width: '48px', height: '48px', borderRadius: '14px', background: 'rgba(var(--primary-rgb), 0.1)', color: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px' }}><GraduationCap size={24} /></div>
            <h4 style={{ fontSize: '2.5rem', fontWeight: 900, marginBottom: '8px' }}>4500+</h4>
            <p style={{ opacity: 0.4, fontSize: '14px', fontWeight: 600 }}>Lulus PTN Favorit</p>
          </div>
          <div>
            <div style={{ width: '48px', height: '48px', borderRadius: '14px', background: 'rgba(var(--primary-rgb), 0.1)', color: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px' }}><BookOpen size={24} /></div>
            <h4 style={{ fontSize: '2.5rem', fontWeight: 900, marginBottom: '8px' }}>120+</h4>
            <p style={{ opacity: 0.4, fontSize: '14px', fontWeight: 600 }}>Modul Spesialis</p>
          </div>
        </div>
      </section>
    </div>
  );
}
