'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Palette, Globe, Bell, Shield, Smartphone, Save, Image as ImageIcon, Sparkles, Loader2 } from 'lucide-react';
import { useStore } from '@/store/useStore';

export default function SettingsPage() {
  const { tenant, updateTenant, initializeTenant } = useStore();
  const [activeTab, setActiveTab] = useState('branding');
  const [isMounted, setIsMounted] = useState(false);

  // Ensure state is initialized and component is mounted for client-side rendering
  useEffect(() => {
    setIsMounted(true);
    initializeTenant();
  }, [initializeTenant]);

  const tabs = [
    { id: 'branding', label: 'Branding', icon: <Palette size={18} /> },
    { id: 'profile', label: 'Business Profile', icon: <Globe size={18} /> },
    { id: 'notifications', label: 'Notifications', icon: <Bell size={18} /> },
    { id: 'security', label: 'Security', icon: <Shield size={18} /> },
  ];

  if (!isMounted) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '60vh' }}>
        <Loader2 className="animate-spin" size={48} color="var(--primary)" />
      </div>
    );
  }

  // If even after initialization tenant is missing (should not happen with new store), 
  // provide a basic fallback layout
  if (!tenant) return null;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ fontSize: '2.5rem', marginBottom: '8px' }}>Atur Platform</h1>
          <p style={{ opacity: 0.6 }}>Konfigurasi identitas visual (Logo, Warna, Nama) yang sinkron secara real-time.</p>
        </div>
        <button className="btn-premium" onClick={() => alert('Semua perubahan disimpan otomatis ke Sesi!')}>
          <Save size={20} /> Simpan Sesi
        </button>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: '280px 1fr', gap: '48px' }}>
        {/* Sidebar Tabs */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className="glass-card"
              style={{
                padding: '16px 20px',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                border: activeTab === tab.id ? '1px solid var(--primary)' : '1px solid transparent',
                background: activeTab === tab.id ? 'rgba(var(--primary-rgb), 0.1)' : 'transparent',
                color: activeTab === tab.id ? 'var(--primary)' : 'white',
                textAlign: 'left',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
              }}
            >
              {tab.icon}
              <span style={{ fontWeight: 600, fontSize: '14px' }}>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <motion.div 
          key={activeTab}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="glass-card" 
          style={{ padding: '48px' }}
        >
          {activeTab === 'branding' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
              <div>
                <h3 style={{ fontSize: '1.25rem', marginBottom: '8px' }}>Identitas Visual</h3>
                <p style={{ fontSize: '14px', opacity: 0.5 }}>Atur logo dan warna utama yang mencerminkan brand Anda.</p>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '32px' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <label style={{ fontSize: '13px', fontWeight: 600, opacity: 0.6 }}>Primary Brand Color</label>
                  <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                    <input 
                      type="color" 
                      value={tenant.theme_primary || '#6366f1'} 
                      onChange={(e) => updateTenant({ theme_primary: e.target.value })}
                      style={{ width: '48px', height: '48px', padding: '0', borderRadius: '8px', border: 'none', background: 'transparent', cursor: 'pointer' }} 
                    />
                    <input 
                      type="text" 
                      value={tenant.theme_primary || '#6366f1'} 
                      onChange={(e) => updateTenant({ theme_primary: e.target.value })}
                      style={{ flex: 1, padding: '14px', borderRadius: '12px', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--surface-border)', color: 'white' }} 
                    />
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <label style={{ fontSize: '13px', fontWeight: 600, opacity: 0.6 }}>Logo Instansi (URL)</label>
                  <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                    <div style={{ width: '48px', height: '48px', borderRadius: '8px', background: 'rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
                      {tenant?.logo_url ? <img src={tenant.logo_url} style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : <ImageIcon size={20} opacity={0.3} />}
                    </div>
                    <input 
                      type="text" 
                      value={tenant?.logo_url || ''} 
                      onChange={(e) => updateTenant({ logo_url: e.target.value })}
                      placeholder="https://urllogo.com/logo.png"
                      style={{ flex: 1, padding: '14px', borderRadius: '12px', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--surface-border)', color: 'white' }} 
                    />
                  </div>
                </div>
              </div>

              <div style={{ padding: '24px', borderRadius: '16px', background: 'rgba(var(--primary-rgb), 0.05)', border: '1px solid rgba(var(--primary-rgb), 0.2)', display: 'flex', gap: '16px', alignItems: 'center' }}>
                <Sparkles size={24} style={{ color: 'var(--primary)' }} />
                <div>
                  <h4 style={{ fontSize: '14px', fontWeight: 700 }}>Live Storefront Sync</h4>
                  <p style={{ fontSize: '12px', opacity: 0.6 }}>LOGO dan WARNA di atas akan langsung sinkron ke halaman depan siswa di /{tenant?.slug}.</p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'profile' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
              <div>
                <h3 style={{ fontSize: '1.25rem', marginBottom: '8px' }}>Profil Bisnis</h3>
                <p style={{ fontSize: '14px', opacity: 0.5 }}>Informasi kontak dan pendaftaran untuk siswa.</p>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <label style={{ fontSize: '13px', fontWeight: 600, opacity: 0.6 }}>Nama Bimbel</label>
                  <input 
                    type="text" 
                    value={tenant?.name || ''} 
                    onChange={(e) => updateTenant({ name: e.target.value })}
                    style={{ padding: '14px', borderRadius: '12px', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--surface-border)', color: 'white' }} 
                  />
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <label style={{ fontSize: '13px', fontWeight: 600, opacity: 0.6 }}>Slug URL</label>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <span style={{ opacity: 0.4 }}>bimbel.com/</span>
                    <input 
                      type="text" 
                      value={tenant?.slug || ''} 
                      onChange={(e) => updateTenant({ slug: e.target.value })}
                      style={{ flex: 1, padding: '14px', borderRadius: '12px', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--surface-border)', color: 'white' }} 
                    />
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <label style={{ fontSize: '13px', fontWeight: 600, opacity: 0.6 }}>Nomor WhatsApp Business</label>
                  <div style={{ position: 'relative' }}>
                    <Smartphone size={18} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', opacity: 0.4 }} />
                    <input 
                      type="tel" 
                      value={tenant?.whatsapp_number || ''} 
                      onChange={(e) => updateTenant({ whatsapp_number: e.target.value })}
                      style={{ width: '100%', padding: '14px 14px 14px 48px', borderRadius: '12px', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--surface-border)', color: 'white' }} 
                    />
                  </div>
                </div>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
