'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Users, DollarSign, Target, Plus, ArrowUpRight, ArrowDownRight, BarChart3, LineChart, PieChart } from 'lucide-react';

export default function AnalyticsPage() {
  const stats = [
    { label: 'Revenue Growth', value: '+24.5%', isUp: true, icon: <DollarSign size={20} /> },
    { label: 'Conversion Rate', value: '12.8%', isUp: true, icon: <Target size={20} /> },
    { label: 'Student Retention', value: '88.2%', isUp: false, icon: <Users size={20} /> },
    { label: 'Popularity Index', value: '4.9/5', isUp: true, icon: <TrendingUp size={20} /> },
  ];

  const chartData = [40, 70, 45, 90, 65, 80, 55, 95, 75, 85, 60, 100];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ fontSize: '2.5rem', marginBottom: '8px' }}>Business Analytics</h1>
          <p style={{ opacity: 0.6 }}>Analyze your tutoring business performance and growth metrics.</p>
        </div>
        <div style={{ display: 'flex', gap: '12px' }}>
          <button className="btn-premium" style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid var(--surface-border)', color: 'white' }}>Last 30 Days</button>
          <button className="btn-premium">View Full Report</button>
        </div>
      </header>

      {/* Summary Stat Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '24px' }}>
        {stats.map((stat, i) => (
          <motion.div 
            key={i}
            className="glass-card"
            style={{ padding: '24px' }}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px' }}>
              <div style={{ padding: '10px', borderRadius: '10px', background: 'rgba(var(--primary-rgb), 0.1)', color: 'var(--primary)' }}>{stat.icon}</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: stat.isUp ? '#10b981' : '#f43f5e', fontSize: '13px', fontWeight: 700 }}>
                {stat.value} {stat.isUp ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
              </div>
            </div>
            <p style={{ fontSize: '12px', opacity: 0.5, fontWeight: 700, textTransform: 'uppercase', marginBottom: '4px' }}>{stat.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Main Charts Section */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '32px' }}>
        {/* Revenue Growth Bar Chart */}
        <div className="glass-card" style={{ padding: '40px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' }}>
            <div>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '4px' }}>Revenue Overview</h3>
              <p style={{ fontSize: '13px', opacity: 0.5 }}>Monthly growth for the current fiscal year.</p>
            </div>
            <BarChart3 size={24} style={{ opacity: 0.3 }} />
          </div>
          
          <div style={{ height: '300px', display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: '12px' }}>
            {chartData.map((val, i) => (
              <motion.div 
                key={i}
                initial={{ height: 0 }}
                animate={{ height: `${val}%` }}
                transition={{ delay: 0.4 + (i * 0.05), type: 'spring', stiffness: 50 }}
                style={{ 
                  flex: 1, 
                  background: 'linear-gradient(to top, var(--primary), rgba(var(--primary-rgb), 0.3))', 
                  borderRadius: '6px 6px 0 0',
                  position: 'relative'
                }}
              >
                <div style={{ position: 'absolute', top: '-25px', left: '50%', transform: 'translateX(-50%)', fontSize: '10px', fontWeight: 700, opacity: 0.4 }}>
                  {['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'][i]}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Popular Subjects Distribution */}
        <div className="glass-card" style={{ padding: '40px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' }}>
            <div>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '4px' }}>Subject Distribution</h3>
              <p style={{ fontSize: '13px', opacity: 0.5 }}>Enrollment spread across categories.</p>
            </div>
            <PieChart size={24} style={{ opacity: 0.3 }} />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {[
              { name: 'Mathematics', value: 45, color: 'var(--primary)' },
              { name: 'Physics & Chemistry', value: 30, color: '#f43f5e' },
              { name: 'Biological Sciences', value: 15, color: '#10b981' },
              { name: 'Humanities & Art', value: 10, color: '#f59e0b' },
            ].map((item, i) => (
              <div key={i} style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px' }}>
                  <span style={{ fontWeight: 600 }}>{item.name}</span>
                  <span style={{ opacity: 0.6 }}>{item.value}%</span>
                </div>
                <div style={{ width: '100%', height: '8px', background: 'rgba(255,255,255,0.05)', borderRadius: '4px', overflow: 'hidden' }}>
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${item.value}%` }}
                    transition={{ delay: 0.6 + (i * 0.1), duration: 1 }}
                    style={{ height: '100%', background: item.color }} 
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
