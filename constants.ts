import { VipLevel, Task, Transaction, Notification, MarketAsset } from './types';

export const VIP_LEVELS: VipLevel[] = [
  { id: 0, name: "صندوق البداية", price: 0, dailyIncome: 0.5, dailyTasks: 1, perTask: 0.5, image: "", roi: "0%" },
  { id: 1, name: "محفظة برونزية", price: 20, dailyIncome: 2.0, dailyTasks: 4, perTask: 0.5, image: "", roi: "300%" },
  { id: 2, name: "عائد فضي", price: 80, dailyIncome: 10.0, dailyTasks: 5, perTask: 2.0, image: "", roi: "375%" },
  { id: 3, name: "نمو ذهبي", price: 200, dailyIncome: 30.0, dailyTasks: 10, perTask: 3.0, image: "", roi: "450%" },
  { id: 4, name: "صندوق بلاتيني", price: 800, dailyIncome: 130.0, dailyTasks: 13, perTask: 10.0, image: "", roi: "480%" },
  { id: 5, name: "تحوط ماسي", price: 2000, dailyIncome: 350.0, dailyTasks: 15, perTask: 23.33, image: "", roi: "525%" },
];

export const MARKET_ASSETS: MarketAsset[] = [
  { id: '1', name: 'صندوق الذهب', symbol: 'GLD', price: 2034.50, change: 1.2, trend: 'up', color: '#FCD116' },
  { id: '2', name: 'صندوق الطاقة', symbol: 'NRG', price: 89.30, change: -0.5, trend: 'down', color: '#E31B23' },
  { id: '3', name: 'عقارات دولية', symbol: 'REIT', price: 150.20, change: 3.4, trend: 'up', color: '#008751' },
  { id: '4', name: 'مؤشر التكنولوجيا', symbol: 'QQQ', price: 340.00, change: 0.8, trend: 'up', color: '#3b82f6' },
];

export const MOCK_TASKS: Task[] = [
  { id: 1, title: "تحليل السوق", platform: 'youtube', reward: 0.5, status: 'pending' },
  { id: 2, title: "مراجعة المحفظة", platform: 'facebook', reward: 0.5, status: 'pending' },
];

export const WITHDRAWAL_LOGS = [
  { user: "06****123", amount: "500.00" },
  { user: "07****882", amount: "1250.00" },
  { user: "05****991", amount: "150.00" },
  { user: "06****442", amount: "8000.00" },
  { user: "07****111", amount: "450.00" },
];

export const MOCK_TRANSACTIONS: Transaction[] = [
  { id: 'TXN77382', type: 'withdrawal', amount: 50.00, status: 'success', date: '2023-10-25', method: 'USDT (TRC20)' },
  { id: 'TXN77381', type: 'earning', amount: 2.50, status: 'success', date: '2023-10-25' },
  { id: 'TXN77320', type: 'deposit', amount: 100.00, status: 'success', date: '2023-10-24', method: 'USDT' },
];

export const MOCK_NOTIFICATIONS: Notification[] = [
  { id: 1, title: "توزيع الأرباح", message: "حققت محفظتك عوائد استثمارية اليوم.", date: "2023-10-25", read: false, type: 'financial' },
  { id: 2, title: "تحديث النظام", message: "تم إضافة صناديق استثمارية جديدة ذات عائد مرتفع.", date: "2023-10-24", read: true, type: 'system' },
];

export const FAQS = [
  { q: "كيف يتم حساب العائد؟", a: "يعتمد العائد على أداء السوق اليومي ونوع الصندوق المشترك به." },
  { q: "ما هي مدة السحب؟", a: "تتم معالجة السحوبات بشكل فوري عبر العقد الذكي (Smart Contract)." },
];