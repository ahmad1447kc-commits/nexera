/**
 * Admin Constants
 * All constant data and configurations for admin panel
 */

import {
  LayoutDashboard,
  Users,
  Package,
  FolderTree,
  ShoppingCart,
  BarChart3,
  Settings,
  HelpCircle,
  UserCog,
  Building2,
  Receipt,
  MessageSquare,
  User,
  FileText,
  Mail,
  Factory,
} from 'lucide-react';

// ============================================
// SIDEBAR MENU
// ============================================
export const SIDEBAR_MENU = [
  {
    title: 'Main',
    items: [
      {
        id: 'dashboard',
        name: 'Dashboard',
        icon: <LayoutDashboard size={18} />,
        href: '/admin/dashboard',
      },
      // {
      //   id: 'users',
      //   name: 'Users',
      //   icon: <Users size={18} />,
      //   href: '/admin/users',
      // },
      {
        id: 'sales-agents',
        name: 'Distributors',
        icon: <UserCog size={18} />,
        href: '/admin/distributors',
      },
      {
        id: 'manufacturers',
        name: 'Manufacturer',
        icon: <Factory size={18} />,
        href: '/admin/manufacturers',
      },
      {
        id: 'service-providers',
        name: 'Service Providers',
        icon: <Building2 size={18} />,
        href: '/admin/service-providers',
      },
      {
        id: 'special-pricing',
        name: 'Special Pricing ',
        icon: <Receipt size={18} />,
        href: '/admin/special-pricing',
      },
      {
        id: 'products',
        name: 'Products',
        icon: <Package size={18} />,
        href: '/admin/products',
      },
      {
        id: 'categories',
        name: 'Categories',
        icon: <FolderTree size={18} />,
        href: '/admin/categories',
      },
      {
        id: 'orders',
        name: 'Orders',
        icon: <ShoppingCart size={18} />,
        href: '/admin/orders',
      },
      // {
      //   id: 'place-order',
      //   name: 'Place Order',
      //   icon: <ShoppingCart size={18} />,
      //   href: '/admin/shop',
      // },
      {
        id: 'transaction-history',
        name: 'Transaction History',
        icon: <Receipt size={18} />,
        href: '/admin/transaction-history',
      },
      // {
      //   id: 'queries',
      //   name: 'Queries',
      //   icon: <MessageSquare size={18} />,
      //   href: '/admin/queries',
      // },
    ],
  },
  // {
  //   title: 'Analytics',
  //   items: [
  //     {
  //       id: 'analytics',
  //       name: 'Analytics',
  //       icon: <BarChart3 size={18} />,
  //       href: '/admin/analytics',
  //     },
  //   ],
  // },
  {
    title: 'Contact US',
    items: [
      {
        id: 'queries',
        name: 'Queries',
        icon: <MessageSquare size={18} />,
        href: '/admin/queries',
      },
      {
        id: 'coa-requests',
        name: 'COA Requests',
        icon: <FileText size={18} />,
        href: '/admin/coa-requests',
      },
      {
        id: 'subscribers',
        name: 'Subscribers',
        icon: <Mail size={18} />,
        href: '/admin/subscribers',
      },
      // {
      //   id: 'help',
      //   name: 'Help & Support',
      //   icon: <HelpCircle size={18} />,
      //   href: '/admin/help',
      // },
    ],
  },
  {
    title: 'settings',
    items: [
      {
        id: 'settings',
        name: 'Profile ',
        icon: <User size={18} />,
        href: '/admin/settings',
      },
      // {
      //   id: 'help',
      //   name: 'Help & Support',
      //   icon: <HelpCircle size={18} />,
      //   href: '/admin/help',
      // },
    ],
  },
];

// ============================================
// AGENTS DATA (Dummy)
// ============================================
export const AGENTS_DATA = [
  {
    id: '01',
    name: 'Wade Warren',
    email: 'wade@gmail.com',
    phone: '+1 (555) 000-1111',
    orders: 24,
    providers: 5,
    createdOn: '12 Oct, 2023 10:30 PM',
    status: true,
    isApproved: 'approved',
  },
  {
    id: '02',
    name: 'Esther Howard',
    email: 'esther@gmail.com',
    phone: '+1 (555) 000-2222',
    orders: 18,
    providers: 3,
    createdOn: '15 Oct, 2023 09:15 AM',
    status: true,
    isApproved: 'pending',
  },
  {
    id: '03',
    name: 'Cameron Williamson',
    email: 'cameron@gmail.com',
    phone: '+1 (555) 000-3333',
    orders: 32,
    providers: 8,
    createdOn: '20 Oct, 2023 02:45 PM',
    status: false,
    isApproved: 'disapproved',
  },
  {
    id: '04',
    name: 'Brooklyn Simmons',
    email: 'brooklyn@gmail.com',
    phone: '+1 (555) 000-4444',
    orders: 15,
    providers: 2,
    createdOn: '22 Oct, 2023 11:00 AM',
    status: true,
    isApproved: 'pending',
  },
  {
    id: '05',
    name: 'Leslie Alexander',
    email: 'leslie@gmail.com',
    phone: '+1 (555) 000-5555',
    orders: 27,
    providers: 6,
    createdOn: '25 Oct, 2023 04:20 PM',
    status: true,
    isApproved: 'approved',
  },
];

// ============================================
// PRODUCTS DATA (Dummy)
// ============================================
export const PRODUCTS_DATA = [
  {
    id: 1,
    name: 'PT-141 (Bremelanotide)',
    category: 'Sexual Health',
    sku: 'PT141-10MG',
    stock: 45,
    price: 59.99,
    sold: 234,
    image: 'https://picsum.photos/id/1/60/60',
  },
  {
    id: 2,
    name: 'Thymosin Alpha-1',
    category: 'Immunity',
    sku: 'TA1-5MG',
    stock: 32,
    price: 89.99,
    sold: 156,
    image: 'https://picsum.photos/id/2/60/60',
  },
  {
    id: 3,
    name: 'BPC-157',
    category: 'Recovery',
    sku: 'BPC157-5MG',
    stock: 28,
    price: 45.99,
    sold: 298,
    image: 'https://picsum.photos/id/3/60/60',
  },
  {
    id: 4,
    name: 'TB-500 (Thymosin Beta-4)',
    category: 'Recovery',
    sku: 'TB500-5MG',
    stock: 18,
    price: 69.99,
    sold: 187,
    image: 'https://picsum.photos/id/4/60/60',
  },
  {
    id: 5,
    name: 'Melanotan II',
    category: 'Aesthetics',
    sku: 'MT2-10MG',
    stock: 56,
    price: 39.99,
    sold: 412,
    image: 'https://picsum.photos/id/5/60/60',
  },
];

// ============================================
// CATEGORIES DATA (Dummy)
// ============================================
export const CATEGORIES_DATA = [
  {
    id: '01',
    name: 'Sexual Health',
    productsCount: 12,
    description: 'Products for sexual wellness',
    image: 'https://picsum.photos/id/10/80/80',
    status: true,
  },
  {
    id: '02',
    name: 'Immunity',
    productsCount: 8,
    description: 'Immune system support',
    image: 'https://picsum.photos/id/11/80/80',
    status: true,
  },
  {
    id: '03',
    name: 'Recovery',
    productsCount: 15,
    description: 'Muscle and tissue recovery',
    image: 'https://picsum.photos/id/12/80/80',
    status: true,
  },
  {
    id: '04',
    name: 'Aesthetics',
    productsCount: 10,
    description: 'Cosmetic enhancement products',
    image: 'https://picsum.photos/id/13/80/80',
    status: false,
  },
  {
    id: '05',
    name: 'Cognitive',
    productsCount: 6,
    description: 'Brain health and performance',
    image: 'https://picsum.photos/id/14/80/80',
    status: true,
  },
];

// ============================================
// WEEKLY CHART DATA (Dummy)
// ============================================
export const WEEKLY_CHART_DATA = [
  { day: 'Mon', value: 420 },
  { day: 'Tue', value: 380 },
  { day: 'Wed', value: 520 },
  { day: 'Thu', value: 470 },
  { day: 'Fri', value: 610 },
  { day: 'Sat', value: 580 },
  { day: 'Sun', value: 490 },
];

// ============================================
// DASHBOARD STATS (Dummy)
// ============================================
export const DASHBOARD_STATS = {
  totalRevenue: {
    value: '$45,231',
    change: '+12.5%',
    previousPeriod: '$40,125',
    trend: 'up',
  },
  totalOrders: {
    value: '1,248',
    change: '+8.2%',
    previousPeriod: '1,154',
    trend: 'up',
  },
  totalProducts: {
    value: '156',
    change: '-2.4%',
    previousPeriod: '160',
    trend: 'down',
  },
  totalUsers: {
    value: '2,345',
    change: '+15.3%',
    previousPeriod: '2,033',
    trend: 'up',
  },
};
