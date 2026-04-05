'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname, useParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { useStore } from '@/store/useStore';

export default function Navbar() {
  const pathname = usePathname();
  const params = useParams();
  const { tenant: storeTenant } = useStore();
  const tenantSlug = params.tenant as string;

  const navLinks = [
    { label: 'Home', href: `/${tenantSlug}` },
    { label: 'Program', href: `/${tenantSlug}/courses` },
    { label: 'Kurikulum', href: `/${tenantSlug}/curriculum` },
    { label: 'Tentor', href: `/${tenantSlug}/tutors` },
    { label: 'Biaya', href: `/${tenantSlug}/pricing` },
  ];

  return (
    <nav style={{ 
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100, 
      padding: '20px 48px', display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      backdropFilter: 'blur(20px)', borderBottom: '1px solid rgba(255,255,255,0.05)',
      background: 'rgba(2, 6, 23, 0.4)'
    }}>
      <Link href={`/${tenantSlug}`} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <div style={{ 
          width: '36px', height: '36px', borderRadius: '10px', 
          background: 'var(--primary)', display: 'flex', 
          alignItems: 'center', justifyContent: 'center', 
          boxShadow: '0 0 20px rgba(var(--primary-rgb), 0.3)' 
        }}>
          <Sparkles size={20} color="white" />
        </div>
        <span style={{ fontSize: '1.25rem', fontWeight: 900, letterSpacing: '-0.04em', color: 'white' }}>
          {storeTenant?.name || 'Bimbel Luma'}
        </span>
      </Link>

      <div style={{ display: 'flex', gap: '32px', alignItems: 'center' }}>
        {navLinks.map((link) => {
          const isActive = pathname === link.href;
          return (
            <Link 
              key={link.label} 
              href={link.href}
              style={{ 
                fontSize: '14px', 
                fontWeight: 700, 
                color: isActive ? 'var(--primary)' : 'white',
                opacity: isActive ? 1 : 0.6,
                transition: 'all 0.2s ease',
                position: 'relative'
              }}
            >
              {link.label}
              {isActive && (
                <motion.div 
                  layoutId="nav-underline"
                  style={{ 
                    position: 'absolute', 
                    bottom: '-4px', 
                    left: 0, 
                    right: 0, 
                    height: '2px', 
                    background: 'var(--primary)',
                    borderRadius: '2px'
                  }} 
                />
              )}
            </Link>
          );
        })}
        
        <Link href={`/${tenantSlug}/courses`}>
          <button className="btn-premium" style={{ padding: '10px 24px', fontSize: '13px', borderRadius: '12px' }}>
            Mulai Belajar
          </button>
        </Link>
      </div>
    </nav>
  );
}
