'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Search, Filter, Edit2, Trash2, X, Sparkles } from 'lucide-react';
import { useStore, Subject } from '@/store/useStore';

export default function SubjectsManagement() {
  const { subjects, addSubject, deleteSubject } = useStore();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  
  // New Subject Form State
  const [newSubject, setNewSubject] = useState({
    name: '',
    price: '',
    level: 'SD',
    category: 'Matematika'
  });

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    const subject: Subject = {
      id: Date.now().toString(),
      name: newSubject.name,
      price: parseInt(newSubject.price) || 0,
      level: newSubject.level,
      category: newSubject.category,
      popular: false,
    };
    addSubject(subject);
    setIsModalOpen(false);
    setNewSubject({ name: '', price: '', level: 'SD', category: 'Matematika' });
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ fontSize: '2.5rem', marginBottom: '8px' }}>Kelola Mata Pelajaran</h1>
          <p style={{ opacity: 0.6 }}>Tambah dan atur penawaran kursus untuk siswa Anda.</p>
        </div>
        <button className="btn-premium" onClick={() => setIsModalOpen(true)}>
          <Plus size={20} /> Tambah Subjek Baru
        </button>
      </header>

      {/* Filters & Search */}
      <div style={{ display: 'flex', gap: '16px' }}>
        <div style={{ position: 'relative', flex: 1 }}>
          <Search size={18} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', opacity: 0.4 }} />
          <input 
            type="text" 
            placeholder="Cari mata pelajaran..." 
            style={{ width: '100%', padding: '12px 16px 12px 48px', borderRadius: '12px', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--surface-border)', color: 'white' }}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* Subjects Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' }}>
        <AnimatePresence mode="popLayout">
          {subjects.filter(s => s.name.toLowerCase().includes(searchTerm.toLowerCase())).map((subject, i) => (
            <motion.div 
              key={subject.id}
              layout
              className="glass-card"
              style={{ padding: '24px', position: 'relative' }}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9, y: 10 }}
              transition={{ delay: i * 0.05 }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px' }}>
                <span style={{ padding: '4px 10px', borderRadius: '8px', background: 'rgba(var(--primary-rgb), 0.1)', color: 'var(--primary)', fontSize: '11px', fontWeight: 700, textTransform: 'uppercase' }}>
                  {subject.level}
                </span>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <button style={{ background: 'none', border: 'none', color: 'white', opacity: 0.4, cursor: 'pointer' }}><Edit2 size={16} /></button>
                  <button 
                    onClick={() => deleteSubject(subject.id)}
                    style={{ background: 'none', border: 'none', color: '#f43f5e', opacity: 0.4, cursor: 'pointer' }}
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>

              <h3 style={{ fontSize: '1.25rem', marginBottom: '4px' }}>{subject.name}</h3>
              <p style={{ fontSize: '12px', opacity: 0.6, marginBottom: '20px' }}>{subject.category}</p>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontWeight: 700, fontSize: '1.1rem' }}>Rp {subject.price.toLocaleString('id-ID')}</span>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Real Add Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.8)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: '24px', backdropFilter: 'blur(10px)' }}>
            <motion.div 
              className="glass-card"
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 50, scale: 0.9 }}
              style={{ width: '100%', maxWidth: '500px', padding: '40px', position: 'relative', border: '1px solid var(--primary)' }}
            >
              <button 
                onClick={() => setIsModalOpen(false)}
                style={{ position: 'absolute', top: '24px', right: '24px', background: 'none', border: 'none', color: 'white', opacity: 0.4, cursor: 'pointer' }}
              >
                <X size={24} />
              </button>

              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '32px', color: 'var(--primary)' }}>
                <Sparkles size={24} />
                <h2 style={{ fontSize: '1.75rem' }}>Subjek Baru</h2>
              </div>

              <form onSubmit={handleAdd} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <label style={{ fontSize: '13px', fontWeight: 600, opacity: 0.6 }}>Nama Mata Pelajaran</label>
                  <input 
                    required
                    type="text" 
                    placeholder="Contoh: Fisika Kuantum" 
                    style={{ padding: '14px', borderRadius: '12px', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--surface-border)', color: 'white' }} 
                    value={newSubject.name}
                    onChange={(e) => setNewSubject({ ...newSubject, name: e.target.value })}
                  />
                </div>
                
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <label style={{ fontSize: '13px', fontWeight: 600, opacity: 0.6 }}>Harga (Rp)</label>
                    <input 
                      required
                      type="number" 
                      placeholder="250000" 
                      style={{ padding: '14px', borderRadius: '12px', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--surface-border)', color: 'white' }} 
                      value={newSubject.price}
                      onChange={(e) => setNewSubject({ ...newSubject, price: e.target.value })}
                    />
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <label style={{ fontSize: '13px', fontWeight: 600, opacity: 0.6 }}>Jenjang</label>
                    <select 
                      style={{ padding: '14px', borderRadius: '12px', background: 'rgba(255,255,255,0.1)', border: '1px solid var(--surface-border)', color: 'white' }}
                      value={newSubject.level}
                      onChange={(e) => setNewSubject({ ...newSubject, level: e.target.value })}
                    >
                      <option value="SD">SD</option>
                      <option value="SMP">SMP</option>
                      <option value="SMA">SMA</option>
                    </select>
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <label style={{ fontSize: '13px', fontWeight: 600, opacity: 0.6 }}>Kategori</label>
                  <input 
                    required
                    type="text" 
                    placeholder="Contoh: Sains" 
                    style={{ padding: '14px', borderRadius: '12px', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--surface-border)', color: 'white' }} 
                    value={newSubject.category}
                    onChange={(e) => setNewSubject({ ...newSubject, category: e.target.value })}
                  />
                </div>

                <button type="submit" className="btn-premium" style={{ width: '100%', marginTop: '12px' }}>
                  Simpan ke Cache
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
