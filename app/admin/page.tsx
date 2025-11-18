'use client';

import { useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '@/lib/db/schema';
import { syncService } from '@/lib/sync/sync-service';
import { toast } from '@/components/ui/toaster';
import {
  Database,
  Trash2,
  Download,
  Upload,
  RefreshCw,
  AlertTriangle,
  CheckCircle
} from 'lucide-react';
import { PageContainer } from '@/components/layout/page-container';

export default function AdminPage() {
  const [isSeeding, setIsSeeding] = useState(false);
  const [isClearing, setIsClearing] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);

  const stats = useLiveQuery(async () => {
    const customers = await db.customers.count();
    const designs = await db.designs.count();
    const jobs = await db.printJobs.count();
    const transactions = await db.transactions.count();
    const payments = await db.payments.count();
    const syncQueue = await db.syncQueue.count();

    return { customers, designs, jobs, transactions, payments, syncQueue };
  });

  const handleSeedData = async () => {
    setIsSeeding(true);
    try {
      // Import and run seed function
      const { seedLocalData } = await import('@/scripts/seed-local-data');
      const result = await seedLocalData();
      
      toast(`Seeded ${result.customers} customers, ${result.designs} designs, ${result.jobs} jobs, and ${result.transactions} transactions`, 'success');
    } catch (error) {
      console.error('Error seeding data:', error);
      toast('Failed to seed data', 'error');
    } finally {
      setIsSeeding(false);
    }
  };

  const handleClearData = async () => {
    if (!confirm('Are you sure you want to clear ALL data? This cannot be undone!')) {
      return;
    }

    setIsClearing(true);
    try {
      await db.customers.clear();
      await db.designs.clear();
      await db.printJobs.clear();
      await db.transactions.clear();
      await db.payments.clear();
      await db.syncQueue.clear();
      
      toast('All data cleared successfully', 'success');
    } catch (error) {
      console.error('Error clearing data:', error);
      toast('Failed to clear data', 'error');
    } finally {
      setIsClearing(false);
    }
  };

  const handleForceSync = async () => {
    setIsSyncing(true);
    try {
      await syncService.syncAll();
      toast('Sync completed successfully', 'success');
    } catch (error) {
      console.error('Error syncing:', error);
      toast('Sync failed', 'error');
    } finally {
      setIsSyncing(false);
    }
  };

  const handleExportData = async () => {
    try {
      const data = {
        customers: await db.customers.toArray(),
        designs: await db.designs.toArray(),
        jobs: await db.printJobs.toArray(),
        transactions: await db.transactions.toArray(),
        payments: await db.payments.toArray(),
        exportDate: new Date().toISOString(),
      };

      const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `samkinggraphics-backup-${new Date().toISOString().split('T')[0]}.json`;
      a.click();
      URL.revokeObjectURL(url);

      toast('Data exported successfully', 'success');
    } catch (error) {
      console.error('Error exporting data:', error);
      toast('Failed to export data', 'error');
    }
  };

  return (
    <PageContainer variant="admin">
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
          <p className="text-gray-600 mt-1">Manage system data and settings</p>
        </div>

      {/* Database Statistics */}
      {stats && (
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <Database className="w-6 h-6" />
            Database Statistics
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            <StatItem label="Customers" value={stats.customers} />
            <StatItem label="Designs" value={stats.designs} />
            <StatItem label="Print Jobs" value={stats.jobs} />
            <StatItem label="Transactions" value={stats.transactions} />
            <StatItem label="Payments" value={stats.payments} />
            <StatItem 
              label="Pending Sync" 
              value={stats.syncQueue} 
              highlight={stats.syncQueue > 0}
            />
          </div>
        </div>
      )}

      {/* Data Management */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Data Management</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Seed Sample Data */}
          <ActionCard
            title="Seed Sample Data"
            description="Populate the database with sample customers, jobs, and transactions for testing"
            icon={<Database className="w-6 h-6" />}
            buttonText="Seed Data"
            buttonColor="bg-blue-600 hover:bg-blue-700"
            onClick={handleSeedData}
            isLoading={isSeeding}
          />

          {/* Clear All Data */}
          <ActionCard
            title="Clear All Data"
            description="Remove all data from the local database. This action cannot be undone!"
            icon={<Trash2 className="w-6 h-6" />}
            buttonText="Clear Data"
            buttonColor="bg-red-600 hover:bg-red-700"
            onClick={handleClearData}
            isLoading={isClearing}
            warning
          />

          {/* Force Sync */}
          <ActionCard
            title="Force Sync"
            description="Manually trigger synchronization with the cloud database"
            icon={<RefreshCw className="w-6 h-6" />}
            buttonText="Sync Now"
            buttonColor="bg-green-600 hover:bg-green-700"
            onClick={handleForceSync}
            isLoading={isSyncing}
          />

          {/* Export Data */}
          <ActionCard
            title="Export Data"
            description="Download all local data as a JSON backup file"
            icon={<Download className="w-6 h-6" />}
            buttonText="Export"
            buttonColor="bg-purple-600 hover:bg-purple-700"
            onClick={handleExportData}
          />
        </div>
      </div>

      {/* System Information */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">System Information</h2>
        <div className="space-y-3">
          <InfoRow label="App Version" value="1.0.0" />
          <InfoRow label="Database" value="IndexedDB (Dexie)" />
          <InfoRow label="Backend" value="Supabase" />
          <InfoRow label="Framework" value="Next.js 14" />
          <InfoRow 
            label="Online Status" 
            value={navigator.onLine ? 'Online' : 'Offline'}
            valueColor={navigator.onLine ? 'text-green-600' : 'text-red-600'}
          />
          <InfoRow 
            label="Service Worker" 
            value={typeof navigator !== 'undefined' && 'serviceWorker' in navigator ? 'Supported' : 'Not Supported'}
            valueColor={typeof navigator !== 'undefined' && 'serviceWorker' in navigator ? 'text-green-600' : 'text-red-600'}
          />
        </div>
      </div>

      {/* Warnings */}
      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
        <div className="flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-yellow-600 mt-0.5" />
          <div>
            <h3 className="font-semibold text-yellow-900">Important Notes</h3>
            <ul className="mt-2 space-y-1 text-sm text-yellow-800">
              <li>• Clearing data will remove all local information permanently</li>
              <li>• Seeding data will replace existing data with sample data</li>
              <li>• Always export data before performing destructive operations</li>
              <li>• Sync regularly to ensure data is backed up to the cloud</li>
            </ul>
          </div>
        </div>
      </div>
      </div>
    </PageContainer>
  );
}

function StatItem({ 
  label, 
  value, 
  highlight = false 
}: { 
  label: string; 
  value: number; 
  highlight?: boolean;
}) {
  return (
    <div className={`text-center p-3 rounded-lg ${highlight ? 'bg-yellow-50' : 'bg-gray-50'}`}>
      <div className={`text-2xl font-bold ${highlight ? 'text-yellow-600' : 'text-gray-900'}`}>
        {value}
      </div>
      <div className="text-sm text-gray-600 mt-1">{label}</div>
    </div>
  );
}

function ActionCard({
  title,
  description,
  icon,
  buttonText,
  buttonColor,
  onClick,
  isLoading = false,
  warning = false,
}: {
  title: string;
  description: string;
  icon: React.ReactNode;
  buttonText: string;
  buttonColor: string;
  onClick: () => void;
  isLoading?: boolean;
  warning?: boolean;
}) {
  return (
    <div className={`border rounded-lg p-4 ${warning ? 'border-red-200 bg-red-50' : 'border-gray-200'}`}>
      <div className="flex items-start gap-3 mb-3">
        <div className={`${warning ? 'text-red-600' : 'text-gray-600'}`}>
          {icon}
        </div>
        <div className="flex-1">
          <h3 className={`font-semibold ${warning ? 'text-red-900' : 'text-gray-900'}`}>
            {title}
          </h3>
          <p className={`text-sm mt-1 ${warning ? 'text-red-700' : 'text-gray-600'}`}>
            {description}
          </p>
        </div>
      </div>
      <button
        onClick={onClick}
        disabled={isLoading}
        className={`w-full ${buttonColor} text-white px-4 py-2 rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2`}
      >
        {isLoading ? (
          <>
            <RefreshCw className="w-4 h-4 animate-spin" />
            Processing...
          </>
        ) : (
          buttonText
        )}
      </button>
    </div>
  );
}

function InfoRow({ 
  label, 
  value, 
  valueColor = 'text-gray-900' 
}: { 
  label: string; 
  value: string; 
  valueColor?: string;
}) {
  return (
    <div className="flex justify-between items-center py-2 border-b border-gray-100 last:border-0">
      <span className="text-gray-600">{label}</span>
      <span className={`font-medium ${valueColor}`}>{value}</span>
    </div>
  );
}

