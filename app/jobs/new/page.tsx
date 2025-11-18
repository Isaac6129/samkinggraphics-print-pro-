'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useLiveQuery } from 'dexie-react-hooks';
import { db, addToSyncQueue } from '@/lib/db/schema';
import { generateInvoiceNumber } from '@/lib/utils';
import { toast } from '@/components/ui/toaster';
import { PageContainer } from '@/components/layout/page-container';

export default function NewJobPage() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const customers = useLiveQuery(() => db.customers.toArray());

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
    estimatedCost: 0,
    dueDate: '',
    notes: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const customer = await db.customers.get(parseInt(formData.customerId));
      
      const jobId = await db.printJobs.add({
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
        status: 'pending',
        priority: formData.priority,
        estimatedCost: formData.estimatedCost,
        dueDate: formData.dueDate ? new Date(formData.dueDate) : undefined,
        notes: formData.notes || undefined,
        createdAt: new Date(),
        updatedAt: new Date(),
        syncStatus: 'pending',
      });

      // Create transaction
      const transactionId = await db.transactions.add({
        printJobId: jobId as number,
        customerId: parseInt(formData.customerId),
        customerSupabaseId: customer?.supabaseId,
        amount: formData.estimatedCost,
        amountPaid: 0,
        balance: formData.estimatedCost,
        paymentMethod: 'cash',
        paymentStatus: 'pending',
        invoiceNumber: generateInvoiceNumber(),
        createdAt: new Date(),
        updatedAt: new Date(),
        syncStatus: 'pending',
      });

      // Add to sync queue
      const job = await db.printJobs.get(jobId as number);
      await addToSyncQueue('printJob', jobId as number, 'create', job);
      
      const transaction = await db.transactions.get(transactionId as number);
      await addToSyncQueue('transaction', transactionId as number, 'create', transaction);

      toast('Print job created successfully!', 'success');
      router.push('/jobs');
    } catch (error) {
      console.error('Error creating job:', error);
      toast('Failed to create print job', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <PageContainer variant="jobs">
      <div className="max-w-3xl mx-auto">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Create New Print Job</h1>
        <p className="text-gray-600 mt-1">Fill in the details for the new print job</p>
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

        {/* Priority and Estimated Cost */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
            {isSubmitting ? 'Creating...' : 'Create Job'}
          </button>
          <button
            type="button"
            onClick={() => router.back()}
            className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition"
          >
            Cancel
          </button>
        </div>
      </form>
      </div>
    </PageContainer>
  );
}

