import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

export interface BaseItem {
  id: string;
  createdAt: string;
}

export interface User extends BaseItem {
  id: string;
  name: string;
  email: string;
  role: string;
  status: 'active' | 'inactive';
  avatar?: string;
}

export interface Product extends BaseItem {
  name: string;
  category: string;
  price: number;
  stock: number;
  status: 'In Stock' | 'Low Stock' | 'Out of Stock';
  image: string;
  sku: string;
}

export interface Order extends BaseItem {
  customer: string;
  amount: number;
  status: 'SHIPPED' | 'PENDING' | 'CANCELLED';
  date: string;
}

export interface Coupon extends BaseItem {
  code: string;
  discount: string;
  expiry: string;
  status: 'active' | 'expired';
}

export interface Category extends BaseItem {
  name: string;
  count: number;
  image: string;
}

export interface Banner extends BaseItem {
  title: string;
  image: string;
  status: 'active' | 'inactive';
}

interface AdminStore {
  users: User[];
  products: Product[];
  orders: Order[];
  coupons: Coupon[];
  categories: Category[];
  banners: Banner[];
  
  // Actions
  setUsers: (users: User[]) => void;
  setProducts: (products: Product[]) => void;
  setOrders: (orders: Order[]) => void;
  setCoupons: (coupons: Coupon[]) => void;
  setCategories: (categories: Category[]) => void;
  setBanners: (banners: Banner[]) => void;
}

export const useAdminStore = create<AdminStore>()(
  persist(
    (set) => ({
      users: [
        { id: '1', name: 'Alex Rivera', email: 'alex@example.com', role: 'Super Admin', status: 'active', createdAt: '2024-05-24' },
        { id: '2', name: 'Sarah Chen', email: 'sarah@example.com', role: 'Manager', status: 'active', createdAt: '2024-05-23' },
        { id: '3', name: 'Michael Jordan', email: 'mj@example.com', role: 'User', status: 'active', createdAt: '2024-05-22' },
        { id: '4', name: 'Emma Watson', email: 'emma@example.com', role: 'User', status: 'inactive', createdAt: '2024-05-21' },
        { id: '5', name: 'Liam Neeson', email: 'liam@example.com', role: 'User', status: 'active', createdAt: '2024-05-20' },
      ],
      products: [
        { id: '1', name: 'iPhone 15 Pro Max', category: 'Electronics', price: 1199, stock: 45, status: 'In Stock', sku: 'IP15PM-BLK', image: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=100&q=80', createdAt: '2024-01-10' },
        { id: '2', name: 'Eames Lounge Chair', category: 'Furniture', price: 1799, stock: 12, status: 'In Stock', sku: 'ELC-WD', image: 'https://images.unsplash.com/photo-1598300046647-5d7759e18197?w=100&q=80', createdAt: '2024-01-15' },
        { id: '3', name: 'Keychron K2 V2', category: 'Accessories', price: 99, stock: 5, status: 'Low Stock', sku: 'K2-V2', image: 'https://images.unsplash.com/photo-1618384800394-245efb308fbc?w=100&q=80', createdAt: '2024-02-01' },
        { id: '4', name: 'Wireless Headphones', category: 'Accessories', price: 299, stock: 0, status: 'Out of Stock', sku: 'WH-X1000', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=100&q=80', createdAt: '2024-02-05' },
      ],
      orders: [
        { id: '#ORD-2841', customer: 'Alex Thompson', amount: 249.00, status: 'SHIPPED', date: '2024-05-24', createdAt: '2024-05-24' },
        { id: '#ORD-2840', customer: 'Maria Garcia', amount: 1120.50, status: 'PENDING', date: '2024-05-23', createdAt: '2024-05-23' },
        { id: '#ORD-2839', customer: 'James Wilson', amount: 89.99, status: 'SHIPPED', date: '2024-05-23', createdAt: '2024-05-23' },
        { id: '#ORD-2838', customer: 'Sarah Johnson', amount: 450.00, status: 'CANCELLED', date: '2024-05-22', createdAt: '2024-05-22' },
      ],
      coupons: [
        { id: '1', code: 'SUMMER20', discount: '20%', expiry: '2024-08-31', status: 'active', createdAt: '2024-05-01' },
      ],
      categories: [
        { id: '1', name: 'Electronics', count: 120, image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=100&q=80', createdAt: '2024-01-01' },
        { id: '2', name: 'Furniture', count: 45, image: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=100&q=80', createdAt: '2024-01-01' },
      ],
      banners: [
        { id: '1', title: 'Summer Collection', status: 'active', image: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=400&q=80', createdAt: '2024-05-01' },
      ],
      
      setUsers: (users) => set({ users }),
      setProducts: (products) => set({ products }),
      setOrders: (orders) => set({ orders }),
      setCoupons: (coupons) => set({ coupons }),
      setCategories: (categories) => set({ categories }),
      setBanners: (banners) => set({ banners }),
    }),
    {
      name: 'admin-storage',
      storage: createJSONStorage(() => localStorage),
    }
  )
);
