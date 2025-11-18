'use client';

import { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { useLiveQuery } from 'dexie-react-hooks';
import { db, PrintJob, Customer, addToSyncQueue } from '@/lib/db/schema';
import { formatDate, formatCurrency, getJobStatusColor, getPriorityColor } from '@/lib/utils';
import { toast } from '@/components/ui/toaster';
import {
  ArrowLeft,
  Edit,
  Trash2,
  Calendar,
  DollarSign,
  Package,
  User,
  FileText,
  Clock,
  CheckCircle,
  XCircle
} from 'lucide-react';
import Link from 'next/link';
import { PageContainer } from '@/components/layout/page-container';

export default function JobDetailPage() {
  const router = useRouter();
  const params = useParams();
  const jobId = parseInt(params.id as string);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isUpdatingStatus, setIsUpdatingStatus] = useState(false);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const job = useLiveQuery(
    async () => {
      if (!jobId || isNaN(jobId)) return null;
      return await db.printJobs.get(jobId);
    },
    [jobId]
  );

  const customer = useLiveQuery(
    async () => {
      if (!job?.customerId) return null;
      return await db.customers.get(job.customerId);
    },
    [job?.customerId]
  );

  const transaction = useLiveQuery(
    async () => {
      if (!jobId || isNaN(jobId)) return null;
      return await db.transactions.where('printJobId').equals(jobId).first();
    },
    [jobId]
  );

  const handleDelete = async () => {
    if (!confirm('Are you sure you want to delete this job? This action cannot be undone.')) {
      return;
    }

    setIsDeleting(true);
    try {
      // Delete related transaction
      if (transaction) {
        await db.transactions.delete(transaction.id!);
        await addToSyncQueue('transaction', transaction.id!, 'delete', transaction);
      }

      // Delete job
      await db.printJobs.delete(jobId);
      await addToSyncQueue('printJob', jobId, 'delete', job);

      toast('Job deleted successfully', 'success');
      router.push('/jobs');
    } catch (error) {
      console.error('Error deleting job:', error);
      toast('Failed to delete job', 'error');
    } finally {
      setIsDeleting(false);
    }
  };

  const handleStatusChange = async (newStatus: PrintJob['status']) => {
    if (!job) return;

    setIsUpdatingStatus(true);
    try {
      await db.printJobs.update(jobId, {
        status: newStatus,
        completedDate: newStatus === 'completed' ? new Date() : undefined,
        updatedAt: new Date(),
        syncStatus: 'pending',
      });

      const updatedJob = await db.printJobs.get(jobId);
      await addToSyncQueue('printJob', jobId, 'update', updatedJob);

      toast(`Job status updated to ${newStatus}`, 'success');
    } catch (error) {
      console.error('Error updating status:', error);
      toast('Failed to update status', 'error');
    } finally {
      setIsUpdatingStatus(false);
    }
  };

  // Show loading state during SSR and initial client render
  if (!isClient || !job) {
    return (
      <PageContainer variant="jobs">
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="text-center">
            <p className="text-gray-500 text-lg">
              {!isClient ? 'Loading...' : 'Job not found'}
            </p>
            {isClient && !job && (
            <Link href="/jobs" className="text-primary-600 hover:text-primary-700 mt-4 inline-block">
              ← Back to Jobs
            </Link>
          )}
        </div>
        </div>
      </PageContainer>
    );
  }

  return (
    <PageContainer variant="jobs">
      <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button
            onClick={() => router.push('/jobs')}
            className="p-2 hover:bg-gray-100 rounded-lg transition"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">{job.title}</h1>
            <p className="text-gray-600 mt-1">Job #{job.id}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Link
            href={`/jobs/${jobId}/edit`}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition flex items-center gap-2"
          >
            <Edit className="w-4 h-4" />
            Edit
          </Link>
          <button
            onClick={handleDelete}
            disabled={isDeleting}
            className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition flex items-center gap-2 disabled:opacity-50"
          >
            <Trash2 className="w-4 h-4" />
            {isDeleting ? 'Deleting...' : 'Delete'}
          </button>
        </div>
      </div>

      {/* Status Update */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Update Status</h2>
        <div className="flex flex-wrap gap-2">
          {(['pending', 'in-progress', 'ready', 'completed', 'cancelled'] as const).map((status) => (
            <button
              key={status}
              onClick={() => handleStatusChange(status)}
              disabled={isUpdatingStatus || job.status === status}
              className={`px-4 py-2 rounded-lg font-medium transition disabled:opacity-50 ${
                job.status === status
                  ? 'bg-primary-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {status === 'in-progress' ? 'In Progress' : status.charAt(0).toUpperCase() + status.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Job Details */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Main Details */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Job Details</h2>
          <div className="space-y-4">
            <DetailRow
              icon={<FileText className="w-5 h-5" />}
              label="Job Type"
              value={job.jobType.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}
            />
            <DetailRow
              icon={<Package className="w-5 h-5" />}
              label="Quantity"
              value={job.quantity.toString()}
            />
            <DetailRow
              icon={<Clock className="w-5 h-5" />}
              label="Status"
              value={
                <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getJobStatusColor(job.status)}`}>
                  {job.status}
                </span>
              }
            />
            <DetailRow
              icon={<Clock className="w-5 h-5" />}
              label="Priority"
              value={
                <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getPriorityColor(job.priority)}`}>
                  {job.priority}
                </span>
              }
            />
            {job.paperType && (
              <DetailRow label="Paper Type" value={job.paperType} />
            )}
            {job.size && (
              <DetailRow label="Size" value={job.size} />
            )}
            <DetailRow
              label="Color Mode"
              value={job.colorMode.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}
            />
            {job.finishType && (
              <DetailRow label="Finish Type" value={job.finishType} />
            )}
          </div>
        </div>

        {/* Customer & Financial */}
        <div className="space-y-6">
          {/* Customer Info */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Customer</h2>
            {customer ? (
              <div className="space-y-3">
                <DetailRow
                  icon={<User className="w-5 h-5" />}
                  label="Name"
                  value={customer.name}
                />
                <DetailRow label="Email" value={customer.email} />
                <DetailRow label="Phone" value={customer.phone} />
                {customer.company && (
                  <DetailRow label="Company" value={customer.company} />
                )}
              </div>
            ) : (
              <p className="text-gray-500">Customer information not available</p>
            )}
          </div>

          {/* Financial Info */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Financial</h2>
            <div className="space-y-3">
              <DetailRow
                icon={<DollarSign className="w-5 h-5" />}
                label="Estimated Cost"
                value={formatCurrency(job.estimatedCost)}
              />
              {job.actualCost && (
                <DetailRow
                  label="Actual Cost"
                  value={formatCurrency(job.actualCost)}
                />
              )}
              {transaction && (
                <>
                  <DetailRow
                    label="Amount Paid"
                    value={formatCurrency(transaction.amountPaid)}
                  />
                  <DetailRow
                    label="Balance"
                    value={formatCurrency(transaction.balance)}
                    valueClassName={transaction.balance > 0 ? 'text-red-600 font-semibold' : 'text-green-600 font-semibold'}
                  />
                  <DetailRow
                    label="Payment Status"
                    value={
                      <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${
                        transaction.paymentStatus === 'paid' ? 'bg-green-100 text-green-800' :
                        transaction.paymentStatus === 'partial' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {transaction.paymentStatus}
                      </span>
                    }
                  />
                  <DetailRow
                    label="Invoice Number"
                    value={transaction.invoiceNumber}
                  />
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Dates & Timeline */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Timeline</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <DetailRow
            icon={<Calendar className="w-5 h-5" />}
            label="Created"
            value={formatDate(job.createdAt)}
          />
          {job.dueDate && (
            <DetailRow
              icon={<Calendar className="w-5 h-5" />}
              label="Due Date"
              value={formatDate(job.dueDate)}
            />
          )}
          {job.completedDate && (
            <DetailRow
              icon={<CheckCircle className="w-5 h-5" />}
              label="Completed"
              value={formatDate(job.completedDate)}
            />
          )}
          <DetailRow
            icon={<Clock className="w-5 h-5" />}
            label="Last Updated"
            value={formatDate(job.updatedAt)}
          />
        </div>
      </div>

      {/* Description & Notes */}
      {(job.description || job.notes) && (
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Additional Information</h2>
          <div className="space-y-4">
            {job.description && (
              <div>
                <h3 className="font-medium text-gray-700 mb-2">Description</h3>
                <p className="text-gray-600">{job.description}</p>
              </div>
            )}
            {job.notes && (
              <div>
                <h3 className="font-medium text-gray-700 mb-2">Notes</h3>
                <p className="text-gray-600">{job.notes}</p>
              </div>
            )}
          </div>
        </div>
      )}
      </div>
    </PageContainer>
  );
}

// Helper component for detail rows
function DetailRow({
  icon,
  label,
  value,
  valueClassName = ''
}: {
  icon?: React.ReactNode;
  label: string;
  value: React.ReactNode;
  valueClassName?: string;
}) {
  return (
    <div className="flex items-start gap-3">
      {icon && <div className="text-gray-400 mt-0.5">{icon}</div>}
      <div className="flex-1">
        <p className="text-sm text-gray-500">{label}</p>
        <p className={`text-sm font-medium text-gray-900 ${valueClassName}`}>{value}</p>
      </div>
    </div>
  );
}

