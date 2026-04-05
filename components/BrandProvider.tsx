'use client';

import React, { useEffect, useMemo } from 'react';
import { useStore, Tenant } from '@/store/useStore';

interface BrandProviderProps {
  children: React.ReactNode;
  tenantSlug: string;
}

// Mock database for tenant hydration
const TENANT_DATABASE: Record<string, Partial<Tenant>> = {
  'luma': {
    name: 'Luma Academy',
    theme_primary: '#6366f1',
    theme_secondary: '#0f172a',
    logo_url: 'https://images.unsplash.com/photo-1546410531-bb4caa6b424d?w=100&h=100&fit=crop'
  },
  'bimbel-pro': {
    name: 'Bimbel Pro',
    theme_primary: '#10b981',
    theme_secondary: '#064e3b',
    logo_url: 'https://images.unsplash.com/photo-1497633272928-132d744855d7?w=100&h=100&fit=crop'
  },
  'smart-kids': {
    name: 'Smart Kids',
    theme_primary: '#f59e0b',
    theme_secondary: '#451a03',
    logo_url: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=100&h=100&fit=crop'
  }
};

export default function BrandProvider({ children, tenantSlug }: BrandProviderProps) {
  const { tenant, updateTenant } = useStore();

  // Hydrate store on mount or when slug changes
  useEffect(() => {
    const tenantData = TENANT_DATABASE[tenantSlug] || TENANT_DATABASE['luma'];
    if (tenant?.slug !== tenantSlug) {
      updateTenant({
        slug: tenantSlug,
        ...tenantData
      });
    }
  }, [tenantSlug, tenant?.slug, updateTenant]);

  // Helper to convert hex to RGB for CSS variables
  const hexToRgb = (hex: string) => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? 
      `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}` : 
      '99, 102, 241';
  };

  const rgbPrimary = useMemo(() => hexToRgb(tenant?.theme_primary || '#6366f1'), [tenant?.theme_primary]);

  return (
    <div 
      className="tenant-wrapper"
      style={{
        // @ts-ignore
        '--primary': tenant?.theme_primary || '#6366f1',
        '--primary-rgb': rgbPrimary,
        '--gradient-mesh': `radial-gradient(at 0% 0%, ${tenant?.theme_secondary || '#0f172a'} 0, transparent 50%), 
                           radial-gradient(at 50% 0%, ${tenant?.theme_primary || '#6366f1'} 0, transparent 50%)`,
      }}
    >
      {children}
    </div>
  );
}
