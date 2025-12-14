import React from 'react';

export type Language = 'ar' | 'en';

export interface User {
  id: string; 
  username: string;
  phone: string;
  password?: string;
  balance: number;
  vipLevel: number;
  todayEarnings: number;
  totalEarnings: number;
  teamSize: number;
  inviteCode: string;
  referrerCode?: string; // Who invited this user
  isAdmin?: boolean;
  kycStatus?: 'none' | 'pending' | 'verified' | 'rejected';
  status?: 'active' | 'banned' | 'suspended';
  joinDate?: string;
  email?: string;
}

export interface VipLevel {
  id: number;
  name: string;
  price: number;
  dailyIncome: number;
  dailyTasks: number;
  perTask: number;
  image: string;
  roi: string;
}

export interface MarketAsset {
  id: string;
  name: string;
  symbol: string;
  price: number;
  change: number; // Percentage
  trend: 'up' | 'down';
  color: string;
}

export interface NavItem {
  label: string;
  icon: React.ComponentType<any>;
  path: string;
}

export interface Transaction {
  id: string;
  type: 'deposit' | 'withdrawal' | 'earning' | 'commission';
  amount: number;
  status: 'success' | 'pending' | 'failed';
  date: string;
  method?: string;
  userId?: string;
}

export interface Notification {
  id: number;
  title: string;
  message: string;
  date: string;
  read: boolean;
  type: 'system' | 'financial';
}

export interface SupportTicket {
    id: string;
    userId: string;
    subject: string;
    message: string;
    status: 'open' | 'answered' | 'closed';
    createdAt: string;
    reply?: string;
    type: 'tech' | 'finance' | 'verification';
}

export interface ReferralSettings {
    level1: number; // %
    level2: number; // %
    level3: number; // %
}

export interface SystemSettings {
  siteName: string;
  maintenanceMode: boolean;
  allowWithdrawals: boolean;
  binanceApiKey: string;
  binanceSecretKey: string;
  minWithdraw: number;
  withdrawFee: number;
  referral: ReferralSettings;
}

export interface Task {
  id: number;
  title: string;
  platform: string;
  reward: number;
  status: string;
}

export interface ChatMessage {
  id: number;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}