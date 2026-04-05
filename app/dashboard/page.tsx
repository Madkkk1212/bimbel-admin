'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ShoppingCart, Users, DollarSign, TrendingUp, ArrowUpRight, ArrowDownRight } from 'lucide-react';

export default function DashboardPage() {
  const stats = [
    { label: 'Total Pendapatan', value: 'Rp 45.200.000', icon: <DollarSign />, trend: '+12.5%', isUp: true },
    { label: 'Siswa Terdaftar', value: '1.248', icon: <Users />, trend: '+8.2%', isUp: true },
    { label: 'Pesanan Baru', value: '34', icon: <ShoppingCart />, trend: '-3.1%', isUp: false },
    { label: 'Konversi', value: '18.4%', icon: <TrendingUp />, trend: '+4.5%', isUp: true },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ fontSize: '2.5rem', marginBottom: '8px' }}>Dashboard Overview</h1>
          <p style={{ opacity: 0.6 }}>Selamat datang kembali, Admin Luma Academy.</p>
        </div>
        <button className="btn-premium">Unduh Laporan</button>
      </header>

      {/* Stats Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '24px' }}>
        {stats.map((stat, i) => (
          <motion.div 
            key={i}
            className="glass-card"
            style={{ padding: '24px' }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px' }}>
              <div style={{ padding: '12px', borderRadius: '12px', background: 'rgba(99, 102, 241, 0.1)', color: 'var(--primary)' }}>
                {stat.icon}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: stat.isUp ? '#10b981' : '#f43f5e', fontSize: '14px', fontWeight: 600 }}>
                {stat.trend} {stat.isUp ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
              </div>
            </div>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '4px' }}>{stat.value}</h3>
            <p style={{ opacity: 0.6, fontSize: '14px' }}>{stat.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Recent Orders Table Mock */}
      <div className="glass-card" style={{ padding: '32px' }}>
        <h3 style={{ fontSize: '1.25rem', marginBottom: '24px' }}>Pesanan Terbaru</h3>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ textAlign: 'left', borderBottom: '1px solid var(--surface-border)', opacity: 0.5, fontSize: '12px', textTransform: 'uppercase' }}>
                <th style={{ padding: '16px' }}>Siswa</th>
                <th style={{ padding: '16px' }}>Mata Pelajaran</th>
                <th style={{ padding: '16px' }}>Total</th>
                <th style={{ padding: '16px' }}>Status</th>
                <th style={{ padding: '16px' }}>Tanggal</th>
              </tr>
            </thead>
            <tbody>
              {[
                { name: 'Budi Santoso', course: 'Matematika, Fisika', total: 'Rp 350.000', status: 'Lunas', color: '#10b981' },
                { name: 'Ani Wijaya', course: 'Kalkulus', total: 'Rp 250.000', status: 'Pending', color: '#f59e0b' },
                { name: 'Rudi Hermawan', course: 'Biologi, Kimia', total: 'Rp 400.000', status: 'Lunas', color: '#10b981' },
                { name: 'Sinta Putri', course: 'Bahasa Indonesia', total: 'Rp 120.000', status: 'Gagal', color: '#f43f5e' },
              ].map((row, i) => (
                <tr key={i} style={{ borderBottom: '1px solid var(--surface-border)', fontSize: '14px' }}>
                  <td style={{ padding: '16px', fontWeight: 600 }}>{row.name}</td>
                  <td style={{ padding: '16px', opacity: 0.7 }}>{row.course}</td>
                  <td style={{ padding: '16px' }}>{row.total}</td>
                  <td style={{ padding: '16px' }}>
                    <span style={{ padding: '4px 12px', borderRadius: '20px', background: `${row.color}15`, color: row.color, fontSize: '12px', fontWeight: 600 }}>
                      {row.status}
                    </span>
                  </td>
                  <td style={{ padding: '16px', opacity: 0.5 }}>5 April 2026</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
