'use client';

import React, { use, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Sparkles, 
  ChevronDown, 
  ChevronUp, 
  BookOpen, 
  CheckCircle2, 
  Calendar, 
  Clock, 
  Target,
  ArrowRight,
  School,
  GraduationCap
} from 'lucide-react';
import { useStore } from '@/store/useStore';
import Link from 'next/link';

interface SubTopic {
  title: string;
  duration: string;
  status: 'published' | 'coming_soon';
}

interface Chapter {
  title: string;
  description: string;
  topics: SubTopic[];
}

const CURRICULUM_DATA: Record<string, Chapter[]> = {
  'SMA-Matematika': [
    {
      title: 'Matrix & Transformasi Geometri',
      description: 'Penguasaan operasi matriks dan aplikasinya dalam perpindahan objek dua dimensi.',
      topics: [
        { title: 'Operasi Dasar Matriks & Invers', duration: '2 Minggu', status: 'published' },
        { title: 'Determinan Matriks 3x3', duration: '1 Minggu', status: 'published' },
        { title: 'Translasi & Refleksi', duration: '2 Minggu', status: 'published' },
        { title: 'Rotasi & Dilatasi Kompleks', duration: '2 Minggu', status: 'published' },
      ]
    },
    {
      title: 'Kalkulus: Turunan & Integral',
      description: 'Analisis laju perubahan dan akumulasi nilai pada fungsi aljabar dan trigonometri.',
      topics: [
        { title: 'Limit Fungsi di Titik Tak Hingga', duration: '2 Minggu', status: 'published' },
        { title: 'Laju Perubahan & Turunan Pertama', duration: '2 Minggu', status: 'published' },
        { title: 'Aplikasi Turunan: Optimasi', duration: '2 Minggu', status: 'published' },
        { title: 'Integral Tak Tentu & Luas Daerah', duration: '3 Minggu', status: 'published' },
      ]
    },
    {
      title: 'Statistik & Peluang',
      description: 'Metodologi pengolahan data dan prediksi kemungkinan kejadian di masa depan.',
      topics: [
        { title: 'Ukuran Pemusatan Data Berkelompok', duration: '2 Minggu', status: 'published' },
        { title: 'Distribusi Binomial', duration: '2 Minggu', status: 'published' },
        { title: 'Hipotesis & Inferensi Dasar', duration: '2 Minggu', status: 'coming_soon' },
      ]
    }
  ],
  'SMA-Fisika': [
    {
      title: 'Mekanika Fluida',
      description: 'Studi tentang perilaku zat cair dan gas dalam keadaan diam dan bergerak.',
      topics: [
        { title: 'Tekanan Hidrostatis & Hukum Pascal', duration: '2 Minggu', status: 'published' },
        { title: 'Hukum Archimedes & Gaya Angkat', duration: '2 Minggu', status: 'published' },
        { title: 'Debit & Azas Kontinuitas', duration: '1 Minggu', status: 'published' },
        { title: 'Hukum Bernoulli & Aplikasinya', duration: '2 Minggu', status: 'published' },
      ]
    },
    {
      title: 'Termodinamika',
      description: 'Prinsip perpindahan panas dan usaha dalam sistem tertutup.',
      topics: [
        { title: 'Hukum Ke-0 & Ke-1 Termodinamika', duration: '2 Minggu', status: 'published' },
        { title: 'Siklus Carnot & Efisiensi Mesin', duration: '2 Minggu', status: 'published' },
        { title: 'Entropi & Hukum Ke-2', duration: '2 Minggu', status: 'coming_soon' },
      ]
    }
  ],
  'SMP-Matematika': [
     {
      title: 'Persamaan & Pertidaksamaan Linear',
      description: 'Fondasi aljabar untuk menyelesaikan masalah variabel tunggal dan ganda.',
      topics: [
        { title: 'SPLDV Metode Substitusi', duration: '2 Minggu', status: 'published' },
        { title: 'SPLDV Metode Eliminasi', duration: '1 Minggu', status: 'published' },
        { title: 'Aplikasi SPLDV dalam Soal Cerita', duration: '2 Minggu', status: 'published' },
      ]
    },
    {
      title: 'Teorema Pythagoras',
      description: 'Hubungan antar sisi pada segitiga siku-siku dan aplikasinya.',
      topics: [
        { title: 'Pembuktian Pythagoras', duration: '1 Minggu', status: 'published' },
        { title: 'Tripel Pythagoras', duration: '1 Minggu', status: 'published' },
        { title: 'Aplikasi Bangun Ruang', duration: '2 Minggu', status: 'published' },
      ]
    }
  ]
};

export default function CurriculumPage({ params }: { params: Promise<{ tenant: string }> }) {
  const { tenant: tenantSlug } = use(params);
  const { subjects } = useStore();
  const [selectedCategory, setSelectedCategory] = useState('SMA-Matematika');
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0);

  const categories = Object.keys(CURRICULUM_DATA);

  return (
    <div style={{ color: 'white', minHeight: '100vh', padding: '120px 48px', maxWidth: '1400px', margin: '0 auto' }}>
      <header style={{ textAlign: 'center', marginBottom: '80px' }}>
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '10px 20px', borderRadius: '30px', background: 'rgba(var(--primary-rgb), 0.1)', border: '1px solid rgba(var(--primary-rgb), 0.2)', color: 'var(--primary)', fontSize: '13px', fontWeight: 800, marginBottom: '32px', letterSpacing: '0.05em', textTransform: 'uppercase' }}>
          <Sparkles size={14} /> Comprehensive Roadmap 2026/2027
        </motion.div>
        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} style={{ fontSize: 'clamp(2.5rem, 8vw, 4.5rem)', fontWeight: 950, letterSpacing: '-0.04em', lineHeight: 1.1, marginBottom: '24px' }}>
          Real <span style={{ color: 'var(--primary)' }}>Curriculum.</span> Real <span style={{ 
              color: 'transparent',
              WebkitTextStroke: '1px rgba(255,255,255,0.2)',
              backgroundImage: 'linear-gradient(to bottom, var(--primary), white)',
              WebkitBackgroundClip: 'text',
            }}>Impact.</span>
        </motion.h1>
        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} style={{ opacity: 0.5, fontSize: '1.25rem', maxWidth: '700px', margin: '0 auto', lineHeight: 1.7 }}>
          Kurikulum kami dirancang secara sistematis mengikuti standar nasional terbaru, dengan penekanan pada pemahaman konsep mendalam bukan sekadar hafalan.
        </motion.p>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: '300px 1fr', gap: '64px', alignItems: 'start' }}>
        {/* Sidebar Selection */}
        <aside style={{ position: 'sticky', top: '120px' }}>
          <div style={{ marginBottom: '32px' }}>
            <h3 style={{ fontSize: '14px', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.1em', opacity: 0.4, marginBottom: '24px' }}>Pilih Program</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {categories.map((cat) => (
                <button 
                  key={cat}
                  onClick={() => {
                    setSelectedCategory(cat);
                    setExpandedIndex(0);
                  }}
                  style={{
                    padding: '16px 24px',
                    borderRadius: '16px',
                    border: '1px solid',
                    borderColor: selectedCategory === cat ? 'var(--primary)' : 'rgba(255,255,255,0.05)',
                    background: selectedCategory === cat ? 'rgba(var(--primary-rgb), 0.1)' : 'rgba(255,255,255,0.02)',
                    color: selectedCategory === cat ? 'var(--primary)' : 'white',
                    fontSize: '15px',
                    fontWeight: 700,
                    textAlign: 'left',
                    transition: 'all 0.3s ease',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px'
                  }}
                >
                  <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: selectedCategory === cat ? 'var(--primary)' : 'rgba(255,255,255,0.1)' }} />
                  {cat.replace('-', ' - ')}
                </button>
              ))}
            </div>
          </div>

          <div className="glass-card" style={{ padding: '32px', borderRadius: '24px', border: '1px solid rgba(255,255,255,0.05)', background: 'rgba(255,255,255,0.01)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px', color: 'var(--primary)' }}>
              <Target size={20} />
              <span style={{ fontWeight: 800, fontSize: '14px', textTransform: 'uppercase' }}>Key Outcomes</span>
            </div>
            <ul style={{ padding: 0, margin: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <li style={{ display: 'flex', gap: '12px', fontSize: '14px', opacity: 0.6, lineHeight: 1.5 }}><CheckCircle2 size={18} style={{ color: 'var(--primary)', flexShrink: 0 }} /> Konsep Fundamental</li>
              <li style={{ display: 'flex', gap: '12px', fontSize: '14px', opacity: 0.6, lineHeight: 1.5 }}><CheckCircle2 size={18} style={{ color: 'var(--primary)', flexShrink: 0 }} /> Problem Solving</li>
              <li style={{ display: 'flex', gap: '12px', fontSize: '14px', opacity: 0.6, lineHeight: 1.5 }}><CheckCircle2 size={18} style={{ color: 'var(--primary)', flexShrink: 0 }} /> Persiapan Ujian</li>
            </ul>
          </div>
        </aside>

        {/* Content Roadmap */}
        <main>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <AnimatePresence mode="wait">
              <motion.div 
                key={selectedCategory}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                {CURRICULUM_DATA[selectedCategory].map((chapter, index) => (
                  <div 
                    key={chapter.title} 
                    style={{ 
                      marginBottom: '24px', 
                      borderRadius: '24px', 
                      overflow: 'hidden',
                      border: '1px solid rgba(255,255,255,0.05)',
                      background: 'rgba(255,255,255,0.02)'
                    }}
                  >
                    <button 
                      onClick={() => setExpandedIndex(expandedIndex === index ? null : index)}
                      style={{ 
                        width: '100%', 
                        padding: '40px', 
                        display: 'flex', 
                        justifyContent: 'space-between', 
                        alignItems: 'center',
                        textAlign: 'left',
                        background: 'none',
                        border: 'none',
                        color: 'white',
                        cursor: 'pointer'
                      }}
                    >
                      <div style={{ display: 'flex', gap: '32px', alignItems: 'center' }}>
                        <div style={{ 
                          width: '64px', 
                          height: '64px', 
                          borderRadius: '20px', 
                          background: 'rgba(var(--primary-rgb), 0.1)', 
                          color: 'var(--primary)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: '24px',
                          fontWeight: 900
                        }}>
                          0{index + 1}
                        </div>
                        <div>
                          <h3 style={{ fontSize: '1.75rem', fontWeight: 800, marginBottom: '8px' }}>{chapter.title}</h3>
                          <p style={{ opacity: 0.4, fontSize: '15px' }}>{chapter.description}</p>
                        </div>
                      </div>
                      {expandedIndex === index ? <ChevronUp /> : <ChevronDown />}
                    </button>

                    <AnimatePresence>
                      {expandedIndex === index && (
                        <motion.div 
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3 }}
                          style={{ overflow: 'hidden' }}
                        >
                          <div style={{ padding: '0 40px 40px', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
                             <div style={{ display: 'grid', gap: '16px', marginTop: '32px' }}>
                               {chapter.topics.map((topic, i) => (
                                 <div 
                                  key={topic.title} 
                                  style={{ 
                                    padding: '24px', 
                                    borderRadius: '16px', 
                                    background: 'rgba(255,255,255,0.03)',
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    alignItems: 'center',
                                    border: '1px solid rgba(255,255,255,0.05)'
                                  }}
                                 >
                                   <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
                                     <div style={{ color: 'var(--primary)' }}><BookOpen size={20} /></div>
                                     <div>
                                       <h4 style={{ fontWeight: 700, fontSize: '16px', marginBottom: '4px' }}>{topic.title}</h4>
                                       <div style={{ display: 'flex', gap: '16px', fontSize: '12px', opacity: 0.5, fontWeight: 600 }}>
                                         <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><Clock size={14} /> {topic.duration}</span>
                                         <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><Calendar size={14} /> Minggu {i + 1}</span>
                                       </div>
                                     </div>
                                   </div>
                                   <div>
                                     {topic.status === 'published' ? (
                                       <span style={{ fontSize: '11px', fontWeight: 900, color: '#10b981', background: 'rgba(16, 185, 129, 0.1)', padding: '6px 12px', borderRadius: '8px', textTransform: 'uppercase' }}>Ready</span>
                                     ) : (
                                       <span style={{ fontSize: '11px', fontWeight: 900, color: 'rgba(255,255,255,0.3)', background: 'rgba(255,255,255,0.05)', padding: '6px 12px', borderRadius: '8px', textTransform: 'uppercase' }}>Soon</span>
                                     )}
                                   </div>
                                 </div>
                               ))}
                             </div>
                             
                             <div style={{ marginTop: '40px', display: 'flex', justifyContent: 'center' }}>
                               <Link href={`/${tenantSlug}/checkout`}>
                                 <button className="btn-premium" style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '16px 32px', borderRadius: '16px' }}>
                                   Daftar Program Ini <ArrowRight size={18} />
                                 </button>
                               </Link>
                             </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
          
          <div style={{ marginTop: '80px', padding: '60px', borderRadius: '40px', background: 'linear-gradient(135deg, rgba(var(--primary-rgb), 0.2) 0%, rgba(2, 6, 23, 0.5) 100%)', border: '1px solid rgba(var(--primary-rgb), 0.3)', textAlign: 'center' }}>
            <h2 style={{ fontSize: '2.5rem', fontWeight: 900, marginBottom: '24px' }}>Butuh Konsultasi Kurikulum?</h2>
            <p style={{ opacity: 0.7, fontSize: '1.1rem', maxWidth: '600px', margin: '0 auto 40px', lineHeight: 1.6 }}>Mentor kami siap membantu menyesuaikan kurikulum ini dengan kebutuhan spesifik dan target akademis putra/putri Anda.</p>
            <button className="btn-premium" style={{ padding: '20px 48px', borderRadius: '16px', fontSize: '1.1rem' }}>Hubungi Akademik via WhatsApp</button>
          </div>
        </main>
      </div>
    </div>
  );
}
