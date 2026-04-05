'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Download, Filter, MoreHorizontal, CheckCircle2, Clock, XCircle } from 'lucide-react';
import { useStore, Order } from '@/store/useStore';

export default function OrdersPage() {
  const { orders, updateOrder } = useStore();

  const getStatusStyle = (status: string) => {
    switch (status) {
      case 'Paid': return { bg: 'rgba(16, 185, 129, 0.1)', color: '#10b981' };
      case 'Pending': return { bg: 'rgba(245, 158, 11, 0.1)', color: '#f59e0b' };
      case 'Failed': return { bg: 'rgba(244, 63, 94, 0.1)', color: '#f43f5e' };
      default: return { bg: 'rgba(255, 255, 255, 0.1)', color: 'white' };
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Paid': return <CheckCircle2 size={14} />;
      case 'Pending': return <Clock size={14} />;
      case 'Failed': return <XCircle size={14} />;
      default: return null;
    }
  };

  const toggleStatus = (orderId: string, currentStatus: string) => {
    const nextStatus: Order['status'] = currentStatus === 'Paid' ? 'Pending' : 'Paid';
    updateOrder(orderId, { status: nextStatus });
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ fontSize: '2.5rem', marginBottom: '8px' }}>Daftar Pesanan</h1>
          <p style={{ opacity: 0.6 }}>Pantau transaksi dan pendaftaran siswa secara real-time.</p>
        </div>
        <button className="btn-premium" onClick={() => alert('Fitur Export CSV segera hadir!')}>
          <Download size={20} /> Export Report
        </button>
      </header>

      <div className="glass-card" style={{ padding: '0', overflow: 'hidden' }}>
        <div style={{ padding: '24px', borderBottom: '1px solid var(--surface-border)', display: 'flex', gap: '16px' }}>
          <div style={{ position: 'relative', flex: 1 }}>
            <Search size={18} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', opacity: 0.4 }} />
            <input type="text" placeholder="Cari nama siswa atau Order ID..." style={{ width: '100%', padding: '12px 16px 12px 48px', borderRadius: '12px', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--surface-border)', color: 'white' }} />
          </div>
          <button className="btn-premium" style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid var(--surface-border)', color: 'white' }}>
            <Filter size={18} />
          </button>
        </div>

        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid var(--surface-border)', opacity: 0.4, fontSize: '12px', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
              <th style={{ padding: '20px 24px' }}>Order ID</th>
              <th style={{ padding: '20px 24px' }}>Student</th>
              <th style={{ padding: '20px 24px' }}>Items</th>
              <th style={{ padding: '20px 24px' }}>Total</th>
              <th style={{ padding: '20px 24px' }}>Status</th>
              <th style={{ padding: '20px 24px' }}>Date</th>
              <th style={{ padding: '20px 24px' }}></th>
            </tr>
          </thead>
          <tbody>
            <AnimatePresence mode="popLayout">
              {orders.map((order) => (
                <motion.tr 
                  key={order.id}
                  layout
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  style={{ borderBottom: '1px solid var(--surface-border)', transition: 'background 0.2s' }}
                >
                  <td style={{ padding: '20px 24px', fontWeight: 700, fontSize: '13px' }}>{order.id}</td>
                  <td style={{ padding: '20px 24px' }}>
                    <div style={{ fontWeight: 600 }}>{order.student}</div>
                    <div style={{ fontSize: '12px', opacity: 0.5 }}>{order.phone}</div>
                  </td>
                  <td style={{ padding: '20px 24px', fontSize: '13px', maxWidth: '200px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{order.items}</td>
                  <td style={{ padding: '20px 24px', fontWeight: 700 }}>Rp {order.total.toLocaleString('id-ID')}</td>
                  <td style={{ padding: '20px 24px' }}>
                    <button 
                      onClick={() => toggleStatus(order.id, order.status)}
                      style={{ 
                        padding: '6px 12px', 
                        borderRadius: '20px', 
                        fontSize: '11px', 
                        fontWeight: 700, 
                        display: 'flex', 
                        alignItems: 'center', 
                        gap: '6px',
                        cursor: 'pointer',
                        border: 'none',
                        ...getStatusStyle(order.status)
                      }}
                    >
                      {getStatusIcon(order.status)}
                      {order.status}
                    </button>
                  </td>
                  <td style={{ padding: '20px 24px', fontSize: '13px', opacity: 0.6 }}>{order.date}</td>
                  <td style={{ padding: '20px 24px' }}>
                    <button style={{ background: 'none', border: 'none', color: 'white', opacity: 0.3, cursor: 'pointer' }}><MoreHorizontal size={20} /></button>
                  </td>
                </motion.tr>
              ))}
            </AnimatePresence>
          </tbody>
        </table>
      </div>
    </div>
  );
}
