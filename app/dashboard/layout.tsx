'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import { LayoutDashboard, BookOpen, Users, ShoppingCart, Settings, LogOut, PieChart } from 'lucide-react';
import { useStore } from '@/store/useStore';
import '../globals.css';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const { isLoggedIn, user, logout } = useStore();

  // Route Guard
  useEffect(() => {
    if (!isLoggedIn) {
      router.push('/login');
    }
  }, [isLoggedIn, router]);

  if (!isLoggedIn) return null;

  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  const navItems = [
    { label: 'Overview', icon: <LayoutDashboard size={20} />, href: '/dashboard' },
    { label: 'Subjects', icon: <BookOpen size={20} />, href: '/dashboard/subjects' },
    { label: 'Tutors', icon: <Users size={20} />, href: '/dashboard/tutors' },
    { label: 'Orders', icon: <ShoppingCart size={20} />, href: '/dashboard/orders' },
    { label: 'Analytics', icon: <PieChart size={20} />, href: '/dashboard/analytics' },
    { label: 'Settings', icon: <Settings size={20} />, href: '/dashboard/settings' },
  ];

  return (
    <div className="flex" style={{ display: 'flex', minHeight: '100vh', background: '#020617' }}>
      {/* Sidebar */}
      <aside style={{ 
        width: '280px', 
        background: 'rgba(15, 23, 42, 0.5)', 
        backdropFilter: 'blur(20px)', 
        borderRight: '1px solid rgba(255, 255, 255, 0.05)',
        padding: '32px 16px',
        display: 'flex',
        flexDirection: 'column',
        position: 'fixed',
        height: '100vh'
      }}>
        <div style={{ padding: '0 16px 40px' }}>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--primary)', letterSpacing: '-0.02em' }}>Bimbel Luma</h2>
          <p style={{ fontSize: '11px', opacity: 0.4, fontWeight: 600, textTransform: 'uppercase', marginTop: '4px' }}>
            {user?.role === 'super_admin' ? 'Super Admin' : 'Tenant Admin'}
          </p>
        </div>

        <nav style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link key={item.label} href={item.href}>
                <div style={{ 
                  padding: '12px 16px', 
                  borderRadius: '12px',
                  background: isActive ? 'rgba(var(--primary-rgb), 0.1)' : 'transparent', 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '12px',
                  color: isActive ? 'var(--primary)' : 'white',
                  opacity: isActive ? 1 : 0.6,
                  transition: 'all 0.2s ease',
                  cursor: 'pointer'
                }}>
                  {item.icon}
                  <span style={{ fontWeight: 600 }}>{item.label}</span>
                </div>
              </Link>
            );
          })}
        </nav>

        <div style={{ marginTop: 'auto', padding: '16px' }}>
          <button 
            onClick={handleLogout}
            style={{ 
              width: '100%', 
              padding: '12px', 
              borderRadius: '12px', 
              background: 'rgba(244, 63, 94, 0.1)', 
              border: 'none', 
              color: '#f43f5e', 
              display: 'flex', 
              alignItems: 'center', 
              gap: '12px', 
              cursor: 'pointer',
              fontWeight: 600
            }}
          >
            <LogOut size={20} /> Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main style={{ flex: 1, marginLeft: '280px', padding: '48px' }}>
        <div className="mesh-bg" style={{ opacity: 0.3 }} />
        <div className="container">
          {children}
        </div>
      </main>
    </div>
  );
}
