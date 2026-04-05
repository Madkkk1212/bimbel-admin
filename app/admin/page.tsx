'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Plus, Globe, Settings, ExternalLink, Trash2, Edit } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useStore } from '@/store/useStore';
import Image from 'next/image';

const INITIAL_TENANTS = [
  { id: '1', name: 'Luma Academy', slug: 'luma', primary: '#6366f1', status: 'Active', revenue: 'Rp 45M', logo: 'https://images.unsplash.com/photo-1546410531-bb4caa6b424d?w=100&h=100' },
  { id: '2', name: 'Bimbel Pro', slug: 'bimbel-pro', primary: '#10b981', status: 'Active', revenue: 'Rp 22M', logo: 'https://images.unsplash.com/photo-1497633272928-132d744855d7?w=100&h=100' },
  { id: '3', name: 'Smart Kids', slug: 'smart-kids', primary: '#f59e0b', status: 'Trial', revenue: 'Rp 5M', logo: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=100&h=100' },
];

export default function SuperAdminPage() {
  const { isLoggedIn, user } = useStore();
  const router = useRouter();
  const [tenants, setTenants] = useState(INITIAL_TENANTS);

  // Route Guard
  useEffect(() => {
    if (!isLoggedIn || user?.role !== 'super_admin') {
      router.push('/login');
    }
  }, [isLoggedIn, user, router]);

  if (!isLoggedIn || user?.role !== 'super_admin') return null;

  return (
    <div style={{ padding: '64px', maxWidth: '1400px', margin: '0 auto' }}>
      <div className="mesh-bg" style={{ opacity: 0.2 }} />
      
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '64px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          <div style={{ width: '56px', height: '56px', borderRadius: '16px', background: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white' }}>
            <Shield size={32} />
          </div>
          <div>
            <h1 style={{ fontSize: '2.5rem', fontWeight: 800 }}>Super Admin</h1>
            <p style={{ opacity: 0.6 }}>Manage your SaaS platform tenants and global settings.</p>
          </div>
        </div>
        
        <div style={{ display: 'flex', gap: '16px' }}>
          <button 
            onClick={() => router.push('/dashboard')}
            className="btn-premium" 
            style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid var(--surface-border)', color: 'white' }}
          >
            Switch to Dashboard
          </button>
          <button className="btn-premium">
            <Plus size={20} /> Create New Tenant
          </button>
        </div>
      </header>

      {/* Stats Summary */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px', marginBottom: '48px' }}>
        {[
          { label: 'Total Tenants', value: '42' },
          { label: 'Total Revenue', value: 'Rp 1.2B' },
          { label: 'Platform Status', value: 'Stable' },
        ].map((stat, i) => (
          <div key={i} className="glass-card" style={{ padding: '32px' }}>
            <p style={{ fontSize: '12px', fontWeight: 700, opacity: 0.5, textTransform: 'uppercase', marginBottom: '8px' }}>{stat.label}</p>
            <h3 style={{ fontSize: '2rem' }}>{stat.value}</h3>
          </div>
        ))}
      </div>

      {/* Tenant List */}
      <h2 style={{ fontSize: '1.5rem', marginBottom: '24px' }}>Active Business Units</h2>
      <div style={{ display: 'grid', gap: '16px' }}>
        {tenants.map((tenant, i) => (
          <motion.div 
            key={tenant.id}
            className="glass-card"
            style={{ padding: '24px 32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '24px', flex: 1 }}>
              <div style={{ position: 'relative', width: '48px', height: '48px', borderRadius: '12px', overflow: 'hidden', border: '2px solid rgba(255,255,255,0.1)' }}>
                <Image src={tenant.logo} alt={tenant.name} fill style={{ objectFit: 'cover' }} unoptimized />
              </div>
              <div>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 700 }}>{tenant?.name}</h3>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', opacity: 0.5, fontSize: '12px' }}>
                  <Globe size={12} /> bimbel.com/{tenant?.slug}
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '48px', alignItems: 'center' }}>
              <div style={{ textAlign: 'right' }}>
                <p style={{ fontSize: '11px', opacity: 0.4, fontWeight: 700, textTransform: 'uppercase' }}>Revenue</p>
                <p style={{ fontWeight: 700 }}>{tenant.revenue}</p>
              </div>
              
              <div style={{ textAlign: 'right' }}>
                <p style={{ fontSize: '11px', opacity: 0.4, fontWeight: 700, textTransform: 'uppercase' }}>Status</p>
                <span style={{ fontSize: '12px', fontWeight: 700, color: tenant.status === 'Active' ? '#10b981' : '#f59e0b' }}>
                  {tenant.status}
                </span>
              </div>

              <div style={{ display: 'flex', gap: '8px' }}>
                <button style={{ padding: '12px', borderRadius: '12px', background: 'rgba(255,255,255,0.05)', border: 'none', color: 'white', cursor: 'pointer' }}>
                  <Edit size={16} />
                </button>
                <button style={{ padding: '12px', borderRadius: '12px', background: 'rgba(255,255,255,0.05)', border: 'none', color: 'white', cursor: 'pointer' }}>
                  <Trash2 size={16} color="#f43f5e" />
                </button>
                <button 
                  onClick={() => window.open(`/${tenant?.slug}`, '_blank')}
                  style={{ padding: '12px 20px', borderRadius: '12px', background: 'var(--primary)', border: 'none', color: 'white', cursor: 'pointer', fontSize: '12px', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px' }}
                >
                  Visit <ExternalLink size={14} />
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div style={{ marginTop: '48px', textAlign: 'center' }}>
        <button 
          onClick={() => { useStore.getState().logout(); router.push('/login'); }}
          className="btn-premium" 
          style={{ background: 'rgba(244, 63, 94, 0.1)', color: '#f43f5e', border: 'none' }}
        >
          Logout of SaaS Admin
        </button>
      </div>
    </div>
  );
}
