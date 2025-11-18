import Dexie, { Table } from 'dexie';

// Type definitions for our database entities
export interface Customer {
  id?: number;
  supabaseId?: string;
  name: string;
  email: string;
  phone: string;
  company?: string;
  address?: string;
  createdAt: Date;
  updatedAt: Date;
  syncStatus: 'synced' | 'pending' | 'error';
}

export interface Design {
  id?: number;
  supabaseId?: string;
  title: string;
  description?: string;
  category: 'business-card' | 'flyer' | 'banner' | 'brochure' | 'poster' | 'other';
  imageUrl: string;
  thumbnailUrl?: string;
  tags: string[];
  featured: boolean;
  createdAt: Date;
  updatedAt: Date;
  syncStatus: 'synced' | 'pending' | 'error';
}

export interface PrintJob {
  id?: number;
  supabaseId?: string;
  customerId: number;
  customerSupabaseId?: string;
  title: string;
  description?: string;
  jobType: 'business-card' | 'flyer' | 'banner' | 'brochure' | 'poster' | 'custom';
  quantity: number;
  paperType?: string;
  size?: string;
  colorMode: 'color' | 'black-white' | 'grayscale';
  finishType?: string;
  designFileUrl?: string;
  status: 'pending' | 'in-progress' | 'ready' | 'completed' | 'cancelled';
  priority: 'low' | 'normal' | 'high' | 'urgent';
  estimatedCost: number;
  actualCost?: number;
  dueDate?: Date;
  completedDate?: Date;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
  syncStatus: 'synced' | 'pending' | 'error';
}

export interface Transaction {
  id?: number;
  supabaseId?: string;
  printJobId: number;
  printJobSupabaseId?: string;
  customerId: number;
  customerSupabaseId?: string;
  amount: number;
  amountPaid: number;
  balance: number;
  paymentMethod: 'cash' | 'card' | 'transfer' | 'mobile-money' | 'other';
  paymentStatus: 'pending' | 'partial' | 'paid' | 'refunded';
  invoiceNumber: string;
  receiptNumber?: string;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
  syncStatus: 'synced' | 'pending' | 'error';
}

export interface Payment {
  id?: number;
  supabaseId?: string;
  transactionId: number;
  transactionSupabaseId?: string;
  amount: number;
  paymentMethod: 'cash' | 'card' | 'transfer' | 'mobile-money' | 'other';
  reference?: string;
  notes?: string;
  createdAt: Date;
  syncStatus: 'synced' | 'pending' | 'error';
}

export interface SyncQueue {
  id?: number;
  entityType: 'customer' | 'design' | 'printJob' | 'transaction' | 'payment';
  entityId: number;
  operation: 'create' | 'update' | 'delete';
  data: any;
  attempts: number;
  lastAttempt?: Date;
  error?: string;
  createdAt: Date;
}

export interface AppSettings {
  id?: number;
  key: string;
  value: any;
  updatedAt: Date;
}

// Dexie database class
export class SamkingGraphicsDB extends Dexie {
  customers!: Table<Customer>;
  designs!: Table<Design>;
  printJobs!: Table<PrintJob>;
  transactions!: Table<Transaction>;
  payments!: Table<Payment>;
  syncQueue!: Table<SyncQueue>;
  settings!: Table<AppSettings>;

  constructor() {
    super('SamkingGraphicsDB');

    // Version 2: Added createdAt index to all tables for sorting
    this.version(2).stores({
      customers: '++id, supabaseId, email, phone, name, syncStatus, createdAt',
      designs: '++id, supabaseId, category, featured, syncStatus, createdAt, *tags',
      printJobs: '++id, supabaseId, customerId, customerSupabaseId, status, priority, dueDate, syncStatus, createdAt',
      transactions: '++id, supabaseId, printJobId, printJobSupabaseId, customerId, customerSupabaseId, paymentStatus, syncStatus, createdAt',
      payments: '++id, supabaseId, transactionId, transactionSupabaseId, syncStatus, createdAt',
      syncQueue: '++id, entityType, entityId, operation, createdAt',
      settings: '++id, key'
    });
  }
}

// Create and export database instance
export const db = new SamkingGraphicsDB();

// Helper function to add item to sync queue
export async function addToSyncQueue(
  entityType: SyncQueue['entityType'],
  entityId: number,
  operation: SyncQueue['operation'],
  data: any
) {
  await db.syncQueue.add({
    entityType,
    entityId,
    operation,
    data,
    attempts: 0,
    createdAt: new Date()
  });
}

// Helper function to mark entity as synced
export async function markAsSynced(
  table: 'customers' | 'designs' | 'printJobs' | 'transactions' | 'payments',
  id: number,
  supabaseId: string
) {
  await db[table].update(id, {
    supabaseId,
    syncStatus: 'synced',
    updatedAt: new Date()
  });
}

// Helper function to mark entity as pending sync
export async function markAsPending(
  table: 'customers' | 'designs' | 'printJobs' | 'transactions' | 'payments',
  id: number
) {
  await db[table].update(id, {
    syncStatus: 'pending',
    updatedAt: new Date()
  });
}

