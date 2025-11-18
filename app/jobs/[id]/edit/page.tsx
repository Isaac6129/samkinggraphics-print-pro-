'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { useLiveQuery } from 'dexie-react-hooks';
import { db, addToSyncQueue } from '@/lib/db/schema';
import { toast } from '@/components/ui/toaster';
import { ArrowLeft } from 'lucide-react';

export default function EditJobPage() {
  const router = useRouter();
  const params = useParams();
  const jobId = parseInt(params.id as string);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const customers = useLiveQuery(() => db.customers.toArray());
  const job = useLiveQuery(
    async () => {
      if (!jobId || isNaN(jobId)) return null;
      return await db.printJobs.get(jobId);
    },
    [jobId]
  );

  const [formData, setFormData] = useState({
    customerId: '',
    title: '',
    description: '',
    jobType: 'business-card' as const,
    quantity: 1,
    paperType: '',
    size: '',
    colorMode: 'color' as const,
    finishType: '',
    priority: 'normal' as const,
    status: 'pending' as const,
    estimatedCost: 0,
    actualCost: 0,
    dueDate: '',
    notes: '',
  });

  // Load job data into form when job is fetched
  useEffect(() => {
    if (job) {
      setFormData({
        customerId: job.customerId.toString(),
        title: job.title,
        description: job.description || '',
        jobType: job.jobType,
        quantity: job.quantity,
        paperType: job.paperType || '',
        size: job.size || '',
        colorMode: job.colorMode,
        finishType: job.finishType || '',
        priority: job.priority,
        status: job.status,
        estimatedCost: job.estimatedCost,
        actualCost: job.actualCost || 0,
        dueDate: job.dueDate ? new Date(job.dueDate).toISOString().split('T')[0] : '',
        notes: job.notes || '',
      });
      setIsLoading(false);
    }
  }, [job]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const customer = await db.customers.get(parseInt(formData.customerId));
      
      await db.printJobs.update(jobId, {
        customerId: parseInt(formData.customerId),
        customerSupabaseId: customer?.supabaseId,
        title: formData.title,
        description: formData.description || undefined,
        jobType: formData.jobType,
        quantity: formData.quantity,
        paperType: formData.paperType || undefined,
        size: formData.size || undefined,
        colorMode: formData.colorMode,
        finishType: formData.finishType || undefined,
        status: formData.status,
        priority: formData.priority,
        estimatedCost: formData.estimatedCost,
        actualCost: formData.actualCost || undefined,
        dueDate: formData.dueDate ? new Date(formData.dueDate) : undefined,
        notes: formData.notes || undefined,
        updatedAt: new Date(),
        syncStatus: 'pending',
      });

      // Add to sync queue
      const updatedJob = await db.printJobs.get(jobId);
      await addToSyncQueue('printJob', jobId, 'update', updatedJob);

      toast('Print job updated successfully!', 'success');
      router.push(`/jobs/${jobId}`);
    } catch (error) {
      console.error('Error updating job:', error);
      toast('Failed to update print job', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isClient || isLoading || !job) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <p className="text-gray-500 text-lg">
            {!isClient || isLoading ? 'Loading...' : 'Job not found'}
          </p>
          {isClient && !isLoading && !job && (
            <button
              onClick={() => router.push('/jobs')}
              className="text-primary-600 hover:text-primary-700 mt-4 inline-block"
            >
              ← Back to Jobs
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-6 flex items-center gap-4">
        <button
          onClick={() => router.push(`/jobs/${jobId}`)}
          className="p-2 hover:bg-gray-100 rounded-lg transition"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Edit Print Job</h1>
          <p className="text-gray-600 mt-1">Update the details for this print job</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-md p-6 space-y-6">
        {/* Customer Selection */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Customer *
          </label>
          <select
            required
            value={formData.customerId}
            onChange={(e) => setFormData({ ...formData, customerId: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          >
            <option value="">Select a customer</option>
            {customers?.map((customer) => (
              <option key={customer.id} value={customer.id}>
                {customer.name} - {customer.email}
              </option>
            ))}
          </select>
        </div>

        {/* Job Title */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Job Title *
          </label>
          <input
            type="text"
            required
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            placeholder="e.g., Business Cards for John Doe"
          />
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Description
          </label>
          <textarea
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            rows={3}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            placeholder="Additional details about the job..."
          />
        </div>

        {/* Job Type and Quantity */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Job Type *
            </label>
            <select
              required
              value={formData.jobType}
              onChange={(e) => setFormData({ ...formData, jobType: e.target.value as any })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              <option value="business-card">Business Card</option>
              <option value="flyer">Flyer</option>
              <option value="banner">Banner</option>
              <option value="brochure">Brochure</option>
              <option value="poster">Poster</option>
              <option value="custom">Custom</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Quantity *
            </label>
            <input
              type="number"
              required
              min="1"
              value={formData.quantity}
              onChange={(e) => setFormData({ ...formData, quantity: parseInt(e.target.value) })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>
        </div>

        {/* Paper Type and Size */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Paper Type
            </label>
            <input
              type="text"
              value={formData.paperType}
              onChange={(e) => setFormData({ ...formData, paperType: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              placeholder="e.g., Glossy, Matte, Art Paper"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Size
            </label>
            <input
              type="text"
              value={formData.size}
              onChange={(e) => setFormData({ ...formData, size: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              placeholder="e.g., A4, A5, Custom"
            />
          </div>
        </div>

        {/* Color Mode and Finish Type */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Color Mode *
            </label>
            <select
              required
              value={formData.colorMode}
              onChange={(e) => setFormData({ ...formData, colorMode: e.target.value as any })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              <option value="color">Color</option>
              <option value="black-white">Black & White</option>
              <option value="grayscale">Grayscale</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Finish Type
            </label>
            <input
              type="text"
              value={formData.finishType}
              onChange={(e) => setFormData({ ...formData, finishType: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              placeholder="e.g., Laminated, UV Coating"
            />
          </div>
        </div>

        {/* Status and Priority */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Status *
            </label>
            <select
              required
              value={formData.status}
              onChange={(e) => setFormData({ ...formData, status: e.target.value as any })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              <option value="pending">Pending</option>
              <option value="in-progress">In Progress</option>
              <option value="ready">Ready</option>
              <option value="completed">Completed</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Priority *
            </label>
            <select
              required
              value={formData.priority}
              onChange={(e) => setFormData({ ...formData, priority: e.target.value as any })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              <option value="low">Low</option>
              <option value="normal">Normal</option>
              <option value="high">High</option>
              <option value="urgent">Urgent</option>
            </select>
          </div>
        </div>

        {/* Estimated Cost and Actual Cost */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Estimated Cost (₦) *
            </label>
            <input
              type="number"
              required
              min="0"
              step="0.01"
              value={formData.estimatedCost}
              onChange={(e) => setFormData({ ...formData, estimatedCost: parseFloat(e.target.value) })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Actual Cost (₦)
            </label>
            <input
              type="number"
              min="0"
              step="0.01"
              value={formData.actualCost}
              onChange={(e) => setFormData({ ...formData, actualCost: parseFloat(e.target.value) })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>
        </div>

        {/* Due Date */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Due Date
          </label>
          <input
            type="date"
            value={formData.dueDate}
            onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          />
        </div>

        {/* Notes */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Notes
          </label>
          <textarea
            value={formData.notes}
            onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
            rows={3}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            placeholder="Any additional notes or special instructions..."
          />
        </div>

        {/* Submit Buttons */}
        <div className="flex gap-4">
          <button
            type="submit"
            disabled={isSubmitting}
            className="flex-1 bg-primary-600 text-white px-6 py-3 rounded-lg hover:bg-primary-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? 'Updating...' : 'Update Job'}
          </button>
          <button
            type="button"
            onClick={() => router.push(`/jobs/${jobId}`)}
            className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}


