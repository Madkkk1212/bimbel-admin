import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface Tenant {
  id: string;
  name: string;
  slug: string;
  logo_url: string;
  theme_primary: string;
  theme_secondary: string;
  theme_gradient: string;
  whatsapp_number: string;
}

export interface Subject {
  id: string;
  name: string;
  price: number;
  category: string;
  level: string;
  popular?: boolean;
}

export interface Tutor {
  id: string;
  name: string;
  specialty: string;
  exp: number;
  rating: number;
  students: number;
  image: string;
}

export interface Order {
  id: string;
  student: string;
  phone: string;
  items: string;
  total: number;
  status: 'Paid' | 'Pending' | 'Failed' | 'Cancelled';
  date: string;
}

interface User {
  id: string;
  email: string;
  role: 'super_admin' | 'tenant_admin';
  tenant_id?: string;
}

const DEFAULT_TENANT: Tenant = {
  id: 'luma-id',
  name: 'Luma Academy',
  slug: 'luma',
  logo_url: 'https://images.unsplash.com/photo-1546410531-bb4caa6b424d?w=100&h=100&fit=crop',
  theme_primary: '#6366f1',
  theme_secondary: '#0f172a',
  theme_gradient: 'linear-gradient(135deg, #6366f1 0%, #0f172a 100%)',
  whatsapp_number: '08123456789'
};

interface StoreState {
  // Auth State
  isLoggedIn: boolean;
  user: User | null;
  
  // App State
  tenant: Tenant; // Changed from Tenant | null to Tenant to avoid blank pages
  subjects: Subject[];
  tutors: Tutor[];
  orders: Order[];
  
  // Selection State
  selectedClass: string | null;
  selectedSubjects: Subject[];
  discount: number;
  totalPrice: number;
  
  // Auth Actions
  login: (user: User) => void;
  logout: () => void;
  
  // App Actions
  setTenant: (tenant: Tenant) => void;
  updateTenant: (updates: Partial<Tenant>) => void;
  initializeTenant: () => void;
  
  // CRUD Actions
  addSubject: (subject: Subject) => void;
  updateSubject: (id: string, updates: Partial<Subject>) => void;
  deleteSubject: (id: string) => void;
  
  addTutor: (tutor: Tutor) => void;
  updateTutor: (id: string, updates: Partial<Tutor>) => void;
  deleteTutor: (id: string) => void;
  
  addOrder: (order: Order) => void;
  updateOrder: (id: string, updates: Partial<Order>) => void;
  
  // Student Flow Actions
  setSelectedClass: (cls: string | null) => void;
  toggleSubject: (subject: Subject) => void;
  clearSelection: () => void;
  calculateTotal: () => void;
}

// Initial Mock Data
const INITIAL_SUBJECTS: Subject[] = [
  { id: '1', name: 'Matematika Dasar', price: 150000, category: 'Matematika', level: 'SD', popular: true },
  { id: '2', name: 'IPA Terpadu', price: 140000, category: 'Sains', level: 'SD', popular: false },
  { id: '3', name: 'Bahasa Indonesia', price: 120000, category: 'Bahasa', level: 'SD', popular: false },
  { id: '4', name: 'Matematika Lanjut', price: 200000, category: 'Matematika', level: 'SMP', popular: true },
  { id: '5', name: 'Fisika', price: 180000, category: 'Sains', level: 'SMP', popular: false },
  { id: '6', name: 'Biologi', price: 180000, category: 'Sains', level: 'SMP', popular: false },
  { id: '7', name: 'Kalkulus', price: 250000, category: 'Matematika', level: 'SMA', popular: true },
  { id: '8', name: 'Fisika Kuantum', price: 250000, category: 'Sains', level: 'SMA', popular: false },
  { id: '9', name: 'Kimia Organik', price: 250000, category: 'Sains', level: 'SMA', popular: false },
];

const INITIAL_TUTORS: Tutor[] = [
  { id: '1', name: 'Dr. Sarah Smith', specialty: 'Matematika & Kalkulus', exp: 12, rating: 4.9, students: 450, image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop' },
  { id: '2', name: 'Budi Raharjo, M.Si', specialty: 'Fisika & Astronomi', exp: 8, rating: 4.8, students: 320, image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop' },
  { id: '3', name: 'Amanda Wijaya, B.Ed', specialty: 'Bahasa Indonesia & Sastra', exp: 5, rating: 4.7, students: 210, image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop' },
  { id: '4', name: 'Kevin Santoso', specialty: 'Biologi & Kimia', exp: 4, rating: 4.9, students: 180, image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop' },
];

const INITIAL_ORDERS: Order[] = [
  { id: 'ORD-2024-001', student: 'Budi Santoso', phone: '08123456789', items: 'Matematika Dasar, Fisika', total: 290000, status: 'Paid', date: '2026-04-05' },
  { id: 'ORD-2024-002', student: 'Ani Wijaya', phone: '08571234567', items: 'Kalkulus', total: 250000, status: 'Pending', date: '2026-04-05' },
  { id: 'ORD-2024-003', student: 'Rudi Hermawan', phone: '08139876543', items: 'Biologi, Kimia Organik', total: 430000, status: 'Paid', date: '2026-04-04' },
];

export const useStore = create<StoreState>()(
  persist(
    (set, get) => ({
      // Auth State
      isLoggedIn: false,
      user: null,

      // Initial Entities
      tenant: DEFAULT_TENANT,
      subjects: INITIAL_SUBJECTS,
      tutors: INITIAL_TUTORS,
      orders: INITIAL_ORDERS,

      // Selection State
      selectedClass: null,
      selectedSubjects: [],
      discount: 0,
      totalPrice: 0,

      // Auth Actions
      login: (user) => set({ isLoggedIn: true, user }),
      logout: () => set({ isLoggedIn: false, user: null }),

      // Tenant Actions
      setTenant: (tenant) => set({ tenant }),
      updateTenant: (updates) => {
        const { tenant } = get();
        // Defensive check to prevent spreading null
        const currentTenant = tenant || DEFAULT_TENANT;
        set({ tenant: { ...currentTenant, ...updates } });
      },
      initializeTenant: () => {
        const { tenant } = get();
        // Only initialize if tenant is null or slug is missing
        if (!tenant || !tenant.slug) {
          set({ tenant: DEFAULT_TENANT });
        }
      },

      // CRUD Actions: Subjects
      addSubject: (subject) => set({ subjects: [subject, ...get().subjects] }),
      updateSubject: (id, updates) => set({
        subjects: get().subjects.map(s => s.id === id ? { ...s, ...updates } : s)
      }),
      deleteSubject: (id) => set({
        subjects: get().subjects.filter(s => s.id !== id)
      }),

      // CRUD Actions: Tutors
      addTutor: (tutor) => set({ tutors: [tutor, ...get().tutors] }),
      updateTutor: (id, updates) => set({
        tutors: get().tutors.map(t => t.id === id ? { ...t, ...updates } : t)
      }),
      deleteTutor: (id) => set({
        tutors: get().tutors.filter(t => t.id !== id)
      }),

      // CRUD Actions: Orders
      addOrder: (order) => set({ orders: [order, ...get().orders] }),
      updateOrder: (id, updates) => set({
        orders: get().orders.map(o => o.id === id ? { ...o, ...updates } : o)
      }),

      // Student Flow Actions
      setSelectedClass: (selectedClass) => set({ 
        selectedClass,
        selectedSubjects: [] 
      }),

      toggleSubject: (subject) => {
        const { selectedSubjects } = get();
        const isSelected = selectedSubjects.some(s => s.id === subject.id);
        
        let newSubjects;
        if (isSelected) {
          newSubjects = selectedSubjects.filter(s => s.id !== subject.id);
        } else {
          newSubjects = [...selectedSubjects, subject];
        }
        
        set({ selectedSubjects: newSubjects });
        get().calculateTotal();
      },

      clearSelection: () => set({ selectedSubjects: [], totalPrice: 0, discount: 0 }),

      calculateTotal: () => {
        const { selectedSubjects } = get();
        const count = selectedSubjects.length;
        const baseTotal = selectedSubjects.reduce((sum, s) => sum + s.price, 0);
        
        let discountPercent = 0;
        if (count >= 5) discountPercent = 0.20;
        else if (count >= 3) discountPercent = 0.10;
        
        const discountAmount = baseTotal * discountPercent;
        const finalTotal = baseTotal - discountAmount;
        
        set({ 
          discount: discountAmount, 
          totalPrice: finalTotal 
        });
      }
    }),
    {
      name: 'bimbel-luma-storage',
    }
  )
);
