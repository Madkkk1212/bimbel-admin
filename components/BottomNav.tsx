'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname, useParams } from 'next/navigation';
import { Home, LayoutGrid, Book, Briefcase, ShoppingCart } from 'lucide-react';
import { motion } from 'framer-motion';

interface Props {
  tenant?: string; // Optional since we'll use useParams as backup
}

export default function BottomNav({ tenant: propTenant }: Props) {
  const pathname = usePathname();
  const params = useParams();
  const tenant = propTenant || params.tenant as string;

  const navItems = [
    { label: 'Home', icon: <Home size={20} />, href: `/${tenant}` },
    { label: 'Program', icon: <LayoutGrid size={20} />, href: `/${tenant}/courses` },
    { label: 'Kurikulum', icon: <Book size={20} />, href: `/${tenant}/curriculum` },
    { label: 'Mentor', icon: <Briefcase size={20} />, href: `/${tenant}/tutors` },
    { label: 'Checkout', icon: <ShoppingCart size={20} />, href: `/${tenant}/checkout` },
  ];

  return (
    <nav className="bottom-nav">
      {navItems.map((item) => {
        const isActive = pathname === item.href;
        return (
          <Link key={item.label} href={item.href}>
            <motion.div
              className={`nav-item ${isActive ? 'active' : ''}`}
              whileTap={{ scale: 0.9 }}
              transition={{ type: 'spring', stiffness: 400, damping: 10 }}
            >
              {item.icon}
              <span>{item.label}</span>
              {isActive && (
                <motion.div
                  layoutId="indicator"
                  className="active-indicator"
                  style={{
                    position: 'absolute',
                    bottom: '6px',
                    width: '4px',
                    height: '4px',
                    borderRadius: '50%',
                    background: 'var(--primary)',
                  }}
                />
              )}
            </motion.div>
          </Link>
        );
      })}
    </nav>
  );
}
