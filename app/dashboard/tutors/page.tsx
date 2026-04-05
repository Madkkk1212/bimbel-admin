'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Star, Edit2, Mail, Phone, X, ShieldCheck, Sparkles } from 'lucide-react';
import Image from 'next/image';
import { useStore, Tutor } from '@/store/useStore';

export default function TutorsManagement() {
  const { tutors, addTutor, deleteTutor } = useStore();
  const [showModal, setShowModal] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [formData, setFormData] = useState({ name: '', specialty: '', exp: '' });

  const handleRecruit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSuccess(true);
    
    const newTutor: Tutor = {
      id: Date.now().toString(),
      name: formData.name,
      specialty: formData.specialty,
      exp: parseInt(formData.exp) || 0,
      rating: 5.0,
      students: 0,
      image: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=400&h=400&fit=crop'
    };

    setTimeout(() => {
      addTutor(newTutor);
      setShowModal(false);
      setIsSuccess(false);
      setFormData({ name: '', specialty: '', exp: '' });
    }, 2000);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '32px', position: 'relative' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ fontSize: '2.5rem', marginBottom: '8px' }}>Kelola Mentor & Tutor</h1>
          <p style={{ opacity: 0.6 }}>Atur profil pengajar terbaik untuk bimbel Anda.</p>
        </div>
        <button className="btn-premium" onClick={() => setShowModal(true)}>
          <Plus size={20} /> Rekrut Tutor Baru
        </button>
      </header>

      {/* Tutors Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '24px' }}>
        <AnimatePresence mode="popLayout">
          {tutors.map((tutor, i) => (
            <motion.div 
              key={tutor.id}
              layout
              className="glass-card"
              style={{ padding: '32px', display: 'flex', gap: '24px' }}
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ duration: 0.4 }}
            >
              <div style={{ position: 'relative', width: '100px', height: '100px', flexShrink: 0 }}>
                <Image 
                  src={tutor.image} 
                  alt={tutor.name} 
                  fill 
                  style={{ objectFit: 'cover', borderRadius: '16px' }}
                  unoptimized
                />
                <div style={{ 
                  position: 'absolute', 
                  bottom: '-8px', 
                  right: '-8px', 
                  background: 'var(--primary)', 
                  color: 'white', 
                  padding: '4px 8px', 
                  borderRadius: '8px', 
                  fontSize: '11px', 
                  fontWeight: 700,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                  boxShadow: '0 4px 10px rgba(0,0,0,0.3)'
                }}>
                  <Star size={10} fill="currentColor" /> {tutor.rating}
                </div>
              </div>

              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div>
                    <h3 style={{ fontSize: '1.25rem', marginBottom: '4px' }}>{tutor.name}</h3>
                    <p style={{ fontSize: '13px', color: 'var(--primary)', fontWeight: 600, marginBottom: '12px' }}>{tutor.specialty}</p>
                  </div>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <button style={{ background: 'none', border: 'none', color: 'white', opacity: 0.4, cursor: 'pointer' }}><Edit2 size={16} /></button>
                    <button 
                      onClick={() => deleteTutor(tutor.id)}
                      style={{ background: 'none', border: 'none', color: '#f43f5e', opacity: 0.4, cursor: 'pointer' }}
                    >
                      <Plus size={16} style={{ rotate: '45deg' }} />
                    </button>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '20px', marginBottom: '20px' }}>
                  <div>
                    <p style={{ fontSize: '11px', opacity: 0.5, fontWeight: 700, textTransform: 'uppercase' }}>Pengalaman</p>
                    <p style={{ fontSize: '14px', fontWeight: 600 }}>{tutor.exp} Tahun</p>
                  </div>
                  <div>
                    <p style={{ fontSize: '11px', opacity: 0.5, fontWeight: 700, textTransform: 'uppercase' }}>Siswa</p>
                    <p style={{ fontSize: '14px', fontWeight: 600 }}>{tutor.students}+</p>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '8px' }}>
                  <button style={{ flex: 1, padding: '8px', borderRadius: '8px', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--surface-border)', color: 'white', fontSize: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                    <Mail size={14} /> Email
                  </button>
                  <button style={{ flex: 1, padding: '8px', borderRadius: '8px', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--surface-border)', color: 'white', fontSize: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                    <Phone size={14} /> WhatsApp
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Recruitment Modal */}
      <AnimatePresence>
        {showModal && (
          <div style={{ position: 'fixed', inset: 0, zIndex: 100, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px', backdropFilter: 'blur(10px)' }}>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowModal(false)}
              style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.8)' }}
            />
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="glass-card"
              style={{ width: '100%', maxWidth: '500px', padding: '40px', position: 'relative', zIndex: 101, border: '1px solid var(--primary)' }}
            >
              <button 
                onClick={() => setShowModal(false)}
                style={{ position: 'absolute', top: '20px', right: '20px', background: 'none', border: 'none', color: 'white', opacity: 0.5, cursor: 'pointer' }}
              >
                <X size={24} />
              </button>

              {!isSuccess ? (
                <>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px', color: 'var(--primary)' }}>
                    <Sparkles size={24} />
                    <h2 style={{ fontSize: '1.5rem', fontWeight: 800 }}>Konfirmasi & Import</h2>
                  </div>
                  <p style={{ opacity: 0.6, fontSize: '14px', marginBottom: '32px' }}>
                    Data tutor akan langsung ditambahkan ke daftar utama (Cache Session).
                  </p>

                  <form onSubmit={handleRecruit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      <label style={{ fontSize: '13px', fontWeight: 600, opacity: 0.6 }}>Nama Lengkap Tutor</label>
                      <input 
                        type="text" 
                        placeholder="Contoh: Dr. Andi Wijaya" 
                        required 
                        style={{ padding: '14px', borderRadius: '12px', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--surface-border)', color: 'white' }}
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      />
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      <label style={{ fontSize: '13px', fontWeight: 600, opacity: 0.6 }}>Spesialisasi Mata Pelajaran</label>
                      <input 
                        type="text" 
                        placeholder="Contoh: Matematika Dasar" 
                        required 
                        style={{ padding: '14px', borderRadius: '12px', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--surface-border)', color: 'white' }}
                        value={formData.specialty}
                        onChange={(e) => setFormData({ ...formData, specialty: e.target.value })}
                      />
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      <label style={{ fontSize: '13px', fontWeight: 600, opacity: 0.6 }}>Tahun Pengalaman</label>
                      <input 
                        type="number" 
                        placeholder="5" 
                        required 
                        style={{ padding: '14px', borderRadius: '12px', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--surface-border)', color: 'white' }}
                        value={formData.exp}
                        onChange={(e) => setFormData({ ...formData, exp: e.target.value })}
                      />
                    </div>

                    <div style={{ background: 'rgba(var(--primary-rgb), 0.1)', padding: '16px', borderRadius: '12px', border: '1px solid rgba(var(--primary-rgb), 0.3)', display: 'flex', gap: '12px', marginTop: '8px' }}>
                      <ShieldCheck size={20} style={{ color: 'var(--primary)', flexShrink: 0 }} />
                      <p style={{ fontSize: '12px', opacity: 0.8, lineHeight: 1.5 }}>
                        <strong>Cache Import:</strong> Data ini akan tersimpan selama sesi browser aktif untuk tujuan demo.
                      </p>
                    </div>

                    <button type="submit" className="btn-premium" style={{ width: '100%', marginTop: '12px' }}>
                      Konfirmasi & Import <Plus size={18} />
                    </button>
                  </form>
                </>
              ) : (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  style={{ textAlign: 'center', padding: '20px 0' }}
                >
                  <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '24px', color: 'var(--primary)' }}>
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                    >
                      <Plus size={80} />
                    </motion.div>
                  </div>
                  <h2 style={{ fontSize: '1.75rem', marginBottom: '12px' }}>Sedang Mengimport...</h2>
                  <p style={{ opacity: 0.6, fontSize: '15px' }}>
                    Sinkronisasi data tutor ke sistem Bimbel Luma OS.
                  </p>
                </motion.div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
