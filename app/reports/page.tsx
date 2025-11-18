'use client';

import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '@/lib/db/schema';
import { formatCurrency, formatDate } from '@/lib/utils';
import {
  TrendingUp,
  DollarSign,
  Users,
  Printer,
  Calendar,
  PieChart
} from 'lucide-react';
import { useState } from 'react';
import { PageContainer } from '@/components/layout/page-container';

export default function ReportsPage() {
  const [dateRange, setDateRange] = useState<'week' | 'month' | 'year'>('month');

  const stats = useLiveQuery(async () => {
    const now = new Date();
    const startDate = new Date();
    
    if (dateRange === 'week') {
      startDate.setDate(now.getDate() - 7);
    } else if (dateRange === 'month') {
      startDate.setMonth(now.getMonth() - 1);
    } else {
      startDate.setFullYear(now.getFullYear() - 1);
    }

    // Get all data
    const jobs = await db.printJobs.toArray();
    const transactions = await db.transactions.toArray();
    const customers = await db.customers.toArray();

    // Filter by date range
    const recentJobs = jobs.filter(j => j.createdAt >= startDate);
    const recentTransactions = transactions.filter(t => t.createdAt >= startDate);
    const recentCustomers = customers.filter(c => c.createdAt >= startDate);

    // Calculate metrics
    const totalRevenue = recentTransactions.reduce((sum, t) => sum + t.amount, 0);
    const totalPaid = recentTransactions.reduce((sum, t) => sum + t.amountPaid, 0);
    const totalPending = recentTransactions.reduce((sum, t) => sum + t.balance, 0);

    // Job status breakdown
    const jobsByStatus = {
      pending: recentJobs.filter(j => j.status === 'pending').length,
      inProgress: recentJobs.filter(j => j.status === 'in-progress').length,
      ready: recentJobs.filter(j => j.status === 'ready').length,
      completed: recentJobs.filter(j => j.status === 'completed').length,
      cancelled: recentJobs.filter(j => j.status === 'cancelled').length,
    };

    // Job type breakdown
    const jobsByType = recentJobs.reduce((acc, job) => {
      acc[job.jobType] = (acc[job.jobType] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    // Payment status breakdown
    const paymentsByStatus = {
      pending: recentTransactions.filter(t => t.paymentStatus === 'pending').length,
      partial: recentTransactions.filter(t => t.paymentStatus === 'partial').length,
      paid: recentTransactions.filter(t => t.paymentStatus === 'paid').length,
    };

    return {
      totalJobs: recentJobs.length,
      totalCustomers: recentCustomers.length,
      totalRevenue,
      totalPaid,
      totalPending,
      jobsByStatus,
      jobsByType,
      paymentsByStatus,
      averageJobValue: recentJobs.length > 0 ? totalRevenue / recentJobs.length : 0,
    };
  }, [dateRange]);

  return (
    <PageContainer variant="reports">
      <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Reports & Analytics</h1>
          <p className="text-gray-600 mt-1">Business performance insights</p>
        </div>

        {/* Date Range Selector */}
        <div className="flex gap-2">
          <button
            onClick={() => setDateRange('week')}
            className={`px-4 py-2 rounded-lg transition ${
              dateRange === 'week'
                ? 'bg-primary-600 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            Last Week
          </button>
          <button
            onClick={() => setDateRange('month')}
            className={`px-4 py-2 rounded-lg transition ${
              dateRange === 'month'
                ? 'bg-primary-600 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            Last Month
          </button>
          <button
            onClick={() => setDateRange('year')}
            className={`px-4 py-2 rounded-lg transition ${
              dateRange === 'year'
                ? 'bg-primary-600 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            Last Year
          </button>
        </div>
      </div>

      {stats && (
        <>
          {/* Key Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <MetricCard
              title="Total Revenue"
              value={formatCurrency(stats.totalRevenue)}
              icon={<DollarSign className="w-8 h-8" />}
              color="bg-green-500"
              trend="+12%"
            />
            <MetricCard
              title="Total Jobs"
              value={stats.totalJobs.toString()}
              icon={<Printer className="w-8 h-8" />}
              color="bg-blue-500"
              trend="+8%"
            />
            <MetricCard
              title="New Customers"
              value={stats.totalCustomers.toString()}
              icon={<Users className="w-8 h-8" />}
              color="bg-purple-500"
              trend="+15%"
            />
            <MetricCard
              title="Avg Job Value"
              value={formatCurrency(stats.averageJobValue)}
              icon={<TrendingUp className="w-8 h-8" />}
              color="bg-orange-500"
              trend="+5%"
            />
          </div>

          {/* Revenue Breakdown */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Revenue Status</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Total Billed</span>
                  <span className="font-semibold text-gray-900">
                    {formatCurrency(stats.totalRevenue)}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Amount Paid</span>
                  <span className="font-semibold text-green-600">
                    {formatCurrency(stats.totalPaid)}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Pending</span>
                  <span className="font-semibold text-orange-600">
                    {formatCurrency(stats.totalPending)}
                  </span>
                </div>
                <div className="pt-3 border-t">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Collection Rate</span>
                    <span className="font-semibold text-primary-600">
                      {stats.totalRevenue > 0
                        ? Math.round((stats.totalPaid / stats.totalRevenue) * 100)
                        : 0}%
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Job Status Breakdown */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Job Status</h3>
              <div className="space-y-3">
                <StatusBar
                  label="Pending"
                  count={stats.jobsByStatus.pending}
                  total={stats.totalJobs}
                  color="bg-yellow-500"
                />
                <StatusBar
                  label="In Progress"
                  count={stats.jobsByStatus.inProgress}
                  total={stats.totalJobs}
                  color="bg-blue-500"
                />
                <StatusBar
                  label="Ready"
                  count={stats.jobsByStatus.ready}
                  total={stats.totalJobs}
                  color="bg-green-500"
                />
                <StatusBar
                  label="Completed"
                  count={stats.jobsByStatus.completed}
                  total={stats.totalJobs}
                  color="bg-gray-500"
                />
                <StatusBar
                  label="Cancelled"
                  count={stats.jobsByStatus.cancelled}
                  total={stats.totalJobs}
                  color="bg-red-500"
                />
              </div>
            </div>

            {/* Job Type Breakdown */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Job Types</h3>
              <div className="space-y-3">
                {Object.entries(stats.jobsByType).map(([type, count]) => (
                  <div key={type} className="flex justify-between items-center">
                    <span className="text-gray-600 capitalize">
                      {type.replace('-', ' ')}
                    </span>
                    <span className="font-semibold text-gray-900">{count}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Payment Status */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Payment Status</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-gray-900">
                  {stats.paymentsByStatus.pending}
                </div>
                <div className="text-sm text-gray-600 mt-1">Pending Payments</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-yellow-600">
                  {stats.paymentsByStatus.partial}
                </div>
                <div className="text-sm text-gray-600 mt-1">Partial Payments</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600">
                  {stats.paymentsByStatus.paid}
                </div>
                <div className="text-sm text-gray-600 mt-1">Fully Paid</div>
              </div>
            </div>
          </div>
        </>
      )}
      </div>
    </PageContainer>
  );
}

function MetricCard({
  title,
  value,
  icon,
  color,
  trend,
}: {
  title: string;
  value: string;
  icon: React.ReactNode;
  color: string;
  trend?: string;
}) {
  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex items-center justify-between mb-4">
        <div className={`${color} text-white p-3 rounded-lg`}>{icon}</div>
        {trend && (
          <span className="text-green-600 text-sm font-medium">{trend}</span>
        )}
      </div>
      <h3 className="text-gray-600 text-sm font-medium mb-1">{title}</h3>
      <p className="text-3xl font-bold text-gray-900">{value}</p>
    </div>
  );
}

function StatusBar({
  label,
  count,
  total,
  color,
}: {
  label: string;
  count: number;
  total: number;
  color: string;
}) {
  const percentage = total > 0 ? (count / total) * 100 : 0;

  return (
    <div>
      <div className="flex justify-between items-center mb-1">
        <span className="text-sm text-gray-600">{label}</span>
        <span className="text-sm font-medium text-gray-900">{count}</span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2">
        <div
          className={`${color} h-2 rounded-full transition-all`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}

