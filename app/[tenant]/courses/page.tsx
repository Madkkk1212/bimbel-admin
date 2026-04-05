'use client';

import React, { use } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, ArrowRight, CheckCircle2, ChevronRight, School, BookOpen, GraduationCap } from 'lucide-react';
import Link from 'next/link';
import { useStore } from '@/store/useStore';

export default function CoursesPage({ params }: { params: Promise<{ tenant: string }> }) {
  const { tenant } = use(params);
  const { subjects, setSelectedClass } = useStore();

  const handleSelectLevel = (level: string) => {
    setSelectedClass(level);
  };

  const programs = [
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

  return (
    <div style={{ padding: '120px 48px', minHeight: '100vh' }}>
      <header style={{ textAlign: 'center', marginBottom: '80px' }}>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '8px 16px', borderRadius: '20px', background: 'rgba(var(--primary-rgb), 0.1)', color: 'var(--primary)', fontSize: '14px', fontWeight: 700, marginBottom: '24px' }}>
          <Sparkles size={16} /> Pilih Jenjang Pendidikan
        </motion.div>
        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} style={{ fontSize: '4.5rem', fontWeight: 900, letterSpacing: '-0.04em', marginBottom: '24px' }}>
          Program <span style={{ color: 'var(--primary)' }}>Unggulan.</span>
        </motion.h1>
        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} style={{ opacity: 0.5, fontSize: '1.25rem', maxWidth: '600px', margin: '0 auto' }}>
          Kurikulum yang disesuaikan dengan kurikulum nasional dan metode belajar efektif.
        </motion.p>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '32px', maxWidth: '1200px', margin: '0 auto' }}>
        {programs.map((prog, i) => (
          <motion.div
            key={prog.level}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 + 0.3 }}
          >
            <Link 
              href={`/${tenant}/class`} 
              onClick={() => handleSelectLevel(prog.level)}
              className="glass-card" 
              style={{ padding: '48px', display: 'flex', flexDirection: 'column', height: '100%', border: '1px solid rgba(255,255,255,0.05)', transition: 'all 0.3s ease', cursor: 'pointer', position: 'relative', overflow: 'hidden' }}
            >
              <div style={{ color: 'var(--primary)', marginBottom: '32px' }}>{prog.icon}</div>
              <h3 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '16px' }}>{prog.level}</h3>
              <p style={{ fontSize: '1.1rem', opacity: 0.5, marginBottom: '40px', lineHeight: 1.6 }}>{prog.desc}</p>
              
              <div style={{ marginTop: 'auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '14px', fontWeight: 700, opacity: 0.8 }}>{prog.count} Mata Pelajaran Tersedia</span>
                <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <ChevronRight size={24} />
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
