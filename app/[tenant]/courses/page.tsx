'use client';

import React, { use } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight, CheckCircle2, ChevronRight, School, BookOpen, GraduationCap, Target, Award, Zap } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useStore } from '@/store/useStore';

export default function CoursesPage({ params }: { params: Promise<{ tenant: string }> }) {
  const { tenant: tenantSlug } = use(params);
  const { subjects, setSelectedClass } = useStore();

  const handleSelectLevel = (level: string) => {
    setSelectedClass(level);
  };

  const levels = [
    { 
      level: 'SD', 
      title: 'Pondasi Dasar', 
      desc: 'Membangun konsep dasar matematika dan sains sejak dini.', 
      icon: <School size={32} />,
      count: subjects.filter(s => s.level === 'SD').length
    },
    { 
      level: 'SMP', 
      title: 'Akselerasi Menengah', 
      desc: 'Persiapan ujian nasional dan olimpiade tingkat SMP.', 
      icon: <BookOpen size={32} />,
      count: subjects.filter(s => s.level === 'SMP').length
    },
    { 
      level: 'SMA', 
      title: 'Mastery Lanjut', 
      desc: 'Strategi lolos PTN impian dan penguasaan subjek kompleks.', 
      icon: <GraduationCap size={32} />,
      count: subjects.filter(s => s.level === 'SMA').length
    },
  ];

  const specialPrograms = [
    {
      title: 'Intensif UTBK 2026',
      desc: 'Program khusus persiapan SBMPTN/SNBT dengan bank soal 10 tahun terakhir.',
      price: 'Rp 2.500.000',
      tag: 'Most Popular',
      icon: <Zap size={24} />
    },
    {
      title: 'Olimpiade Sains (OSN)',
      desc: 'Bimbingan khusus untuk persiapan kompetisi sains tingkat Nasional & Internasional.',
      price: 'Rp 3.000.000',
      tag: 'Prestige',
      icon: <Award size={24} />
    },
    {
      title: 'English Mastery',
      desc: 'Penguasaan Bahasa Inggris dari nol hingga skor TOEFL 550+ / IELTS 7.0.',
      price: 'Rp 1.800.000',
      tag: 'Global Skills',
      icon: <Target size={24} />
    }
  ];

  return (
    <div style={{ color: 'white', minHeight: '100vh', padding: '120px 48px' }}>
      {/* Hero Section */}
      <header style={{ textAlign: 'center', marginBottom: '100px' }}>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '8px 16px', borderRadius: '20px', background: 'rgba(var(--primary-rgb), 0.1)', color: 'var(--primary)', fontSize: '14px', fontWeight: 700, marginBottom: '24px' }}>
          <Sparkles size={16} /> World-Class Education
        </motion.div>
        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} style={{ fontSize: 'clamp(3rem, 10vw, 5rem)', fontWeight: 950, letterSpacing: '-0.04em', marginBottom: '24px' }}>
          Program & <span style={{ color: 'var(--primary)' }}>Kurikulum.</span>
        </motion.h1>
        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} style={{ opacity: 0.5, fontSize: '1.25rem', maxWidth: '700px', margin: '0 auto', lineHeight: 1.7 }}>
          Pilih jenjang pendidikan atau program spesialis yang sesuai dengan target masa depanmu.
        </motion.p>
        
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} style={{ marginTop: '48px' }}>
           <Link href={`/${tenantSlug}/curriculum`}>
             <button className="btn-premium" style={{ padding: '20px 48px', borderRadius: '16px', fontSize: '1.1rem' }}>
               Lihat Detail Kurikulum <ArrowRight size={20} />
             </button>
           </Link>
        </motion.div>
      </header>

      {/* Main Levels Selection */}
      <section style={{ marginBottom: '160px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '60px', maxWidth: '1200px', margin: '0 auto 60px' }}>
          <div>
            <h2 style={{ fontSize: '2.5rem', fontWeight: 900, marginBottom: '12px' }}>Jenjang Pendidikan</h2>
            <p style={{ opacity: 0.4 }}>Pilih kurikulum berdasarkan level sekolah saat ini.</p>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '32px', maxWidth: '1200px', margin: '0 auto' }}>
          {levels.map((prog, i) => (
            <motion.div
              key={prog.level}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <Link 
                href={`/${tenantSlug}/class`} 
                onClick={() => handleSelectLevel(prog.level)}
                className="glass-card" 
                style={{ 
                  padding: '48px', 
                  display: 'flex', 
                  flexDirection: 'column', 
                  height: '100%', 
                  border: '1px solid rgba(255,255,255,0.05)', 
                  transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)', 
                  cursor: 'pointer', 
                  position: 'relative', 
                  overflow: 'hidden',
                  background: 'rgba(255,255,255,0.02)'
                }}
              >
                <div style={{ color: 'var(--primary)', marginBottom: '32px' }}>{prog.icon}</div>
                <h3 style={{ fontSize: '2.5rem', fontWeight: 900, marginBottom: '16px' }}>{prog.level}</h3>
                <p style={{ fontSize: '1.1rem', opacity: 0.5, marginBottom: '40px', lineHeight: 1.6 }}>{prog.desc}</p>
                
                <div style={{ marginTop: 'auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '14px', fontWeight: 800, opacity: 0.8 }}>{prog.count} Mata Pelajaran</span>
                  <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <ChevronRight size={24} />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Special Programs Section */}
      <section style={{ padding: '120px 80px', background: 'rgba(255,255,255,0.02)', borderRadius: '60px', border: '1px solid rgba(255,255,255,0.05)', maxWidth: '1400px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '80px' }}>
          <h2 style={{ fontSize: '3rem', fontWeight: 950, marginBottom: '16px' }}>Program Spesialis</h2>
          <p style={{ opacity: 0.4, maxWidth: '600px', margin: '0 auto' }}>Program akselerasi dengan target spesifik untuk pencapaian luar biasa.</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(380px, 1fr))', gap: '40px' }}>
          {specialPrograms.map((prog, i) => (
            <motion.div
              key={prog.title}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -12 }}
              style={{
                padding: '40px',
                borderRadius: '32px',
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid rgba(255,255,255,0.08)',
                position: 'relative',
                display: 'flex',
                flexDirection: 'column'
              }}
            >
              <div style={{ position: 'absolute', top: '32px', right: '32px', background: 'rgba(var(--primary-rgb), 0.1)', color: 'var(--primary)', padding: '6px 14px', borderRadius: '12px', fontSize: '12px', fontWeight: 800, textTransform: 'uppercase' }}>
                {prog.tag}
              </div>
              
              <div style={{ width: '60px', height: '60px', borderRadius: '18px', background: 'var(--primary)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '32px' }}>
                {prog.icon}
              </div>

              <h3 style={{ fontSize: '1.75rem', fontWeight: 800, marginBottom: '16px' }}>{prog.title}</h3>
              <p style={{ opacity: 0.5, lineHeight: 1.6, marginBottom: '40px', fontSize: '15px' }}>{prog.desc}</p>
              
              <div style={{ marginTop: 'auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <p style={{ fontSize: '12px', opacity: 0.4, fontWeight: 700, textTransform: 'uppercase', marginBottom: '4px' }}>Investasi</p>
                  <p style={{ fontSize: '20px', fontWeight: 900 }}>{prog.price}</p>
                </div>
                <Link href={`/${tenantSlug}/checkout`}>
                  <button className="btn-premium" style={{ padding: '14px 28px', borderRadius: '14px', fontSize: '13px' }}>Join Program</button>
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
