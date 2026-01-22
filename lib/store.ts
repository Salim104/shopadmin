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
  brand?: string;
  collection?: string;
  modelNumber?: string;
  storage?: string[];
  sizes?: string[];
  colors?: string[];
  features?: string[]; // Keeping features for potentially other tech specs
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

  // CRUD Actions
  addUser: (user: User) => void;
  updateUser: (id: string, updates: Partial<User>) => void;
  deleteUser: (id: string) => void;

  addProduct: (product: Product) => void;
  updateProduct: (id: string, updates: Partial<Product>) => void;
  deleteProduct: (id: string) => void;

  addOrder: (order: Order) => void;
  updateOrder: (id: string, updates: Partial<Order>) => void;
  deleteOrder: (id: string) => void;

  addCoupon: (coupon: Coupon) => void;
  updateCoupon: (id: string, updates: Partial<Coupon>) => void;
  deleteCoupon: (id: string) => void;

  addCategory: (category: Category) => void;
  updateCategory: (id: string, updates: Partial<Category>) => void;
  deleteCategory: (id: string) => void;

  addBanner: (banner: Banner) => void;
  updateBanner: (id: string, updates: Partial<Banner>) => void;
  deleteBanner: (id: string) => void;
}

export const useAdminStore = create<AdminStore>()(
  persist(
    (set) => ({
      users: [
        { id: '1', name: 'Alex Rivera', email: 'alex@example.com', role: 'Super Admin', status: 'active', createdAt: '2024-05-24' },
        { id: '2', name: 'Sarah Chen', email: 'sarah@example.com', role: 'Manager', status: 'active', createdAt: '2024-05-23' },
        { id: '3', name: 'Michael Jordan', email: 'mj@example.com', role: 'User', status: 'active', createdAt: '2024-05-22' },
        { id: '4', name: 'Emma Watson', email: 'emma@example.com', role: 'User', status: 'inactive', createdAt: '2024-05-21' },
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
      
      // Basic Setters
      setUsers: (users: User[]) => set({ users }),
      setProducts: (products: Product[]) => set({ products }),
      setOrders: (orders: Order[]) => set({ orders }),
      setCoupons: (coupons: Coupon[]) => set({ coupons }),
      setCategories: (categories: Category[]) => set({ categories }),
      setBanners: (banners: Banner[]) => set({ banners }),

      // CRUD Actions
      addUser: (user: User) => set((state) => ({ users: [user, ...state.users] })),
      updateUser: (id: string, updates: Partial<User>) => set((state) => ({
        users: state.users.map((u) => u.id === id ? { ...u, ...updates } : u)
      })),
      deleteUser: (id: string) => set((state) => ({
        users: state.users.filter((u) => u.id !== id)
      })),

      addProduct: (product: Product) => set((state) => ({ products: [product, ...state.products] })),
      updateProduct: (id: string, updates: Partial<Product>) => set((state) => ({
        products: state.products.map((p) => p.id === id ? { ...p, ...updates } : p)
      })),
      deleteProduct: (id: string) => set((state) => ({
        products: state.products.filter((p) => p.id !== id)
      })),

      addOrder: (order: Order) => set((state) => ({ orders: [order, ...state.orders] })),
      updateOrder: (id: string, updates: Partial<Order>) => set((state) => ({
        orders: state.orders.map((o) => o.id === id ? { ...o, ...updates } : o)
      })),
      deleteOrder: (id: string) => set((state) => ({
        orders: state.orders.filter((o) => o.id !== id)
      })),

      addCoupon: (coupon: Coupon) => set((state) => ({ coupons: [coupon, ...state.coupons] })),
      updateCoupon: (id: string, updates: Partial<Coupon>) => set((state) => ({
        coupons: state.coupons.map((c) => c.id === id ? { ...c, ...updates } : c)
      })),
      deleteCoupon: (id: string) => set((state) => ({
        coupons: state.coupons.filter((c) => c.id !== id)
      })),

      addCategory: (category: Category) => set((state) => ({ categories: [category, ...state.categories] })),
      updateCategory: (id: string, updates: Partial<Category>) => set((state) => ({
        categories: state.categories.map((c) => c.id === id ? { ...c, ...updates } : c)
      })),
      deleteCategory: (id: string) => set((state) => ({
        categories: state.categories.filter((c) => c.id !== id)
      })),

      addBanner: (banner: Banner) => set((state) => ({ banners: [banner, ...state.banners] })),
      updateBanner: (id: string, updates: Partial<Banner>) => set((state) => ({
        banners: state.banners.map((b) => b.id === id ? { ...b, ...updates } : b)
      })),
      deleteBanner: (id: string) => set((state) => ({
        banners: state.banners.filter((b) => b.id !== id)
      })),
    }),
    {
      name: 'admin-storage',
      storage: createJSONStorage(() => localStorage),
    }
  )
);
