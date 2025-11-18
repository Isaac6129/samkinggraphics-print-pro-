'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { useLiveQuery } from 'dexie-react-hooks';
import { db, addToSyncQueue } from '@/lib/db/schema';
import { toast } from '@/components/ui/toaster';
import { ImageUpload } from '@/components/ui/image-upload';
import { ArrowLeft } from 'lucide-react';

export default function EditDesignPage() {
  const router = useRouter();
  const params = useParams();
  const designId = parseInt(params.id as string);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const design = useLiveQuery(
    async () => {
      if (!designId || isNaN(designId)) return null;
      return await db.designs.get(designId);
    },
    [designId]
  );

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'business-card' as const,
    imageUrl: '',
    thumbnailUrl: '',
    tags: '',
    featured: false,
  });

  // Load design data into form when design is fetched
  useEffect(() => {
    if (design) {
      setFormData({
        title: design.title,
        description: design.description || '',
        category: design.category,
        imageUrl: design.imageUrl || '',
        thumbnailUrl: design.thumbnailUrl || '',
        tags: design.tags.join(', '),
        featured: design.featured,
      });
      setIsLoading(false);
    }
  }, [design]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const tagsArray = formData.tags
        .split(',')
        .map(tag => tag.trim())
        .filter(tag => tag.length > 0);

      await db.designs.update(designId, {
        title: formData.title,
        description: formData.description || undefined,
        category: formData.category,
        imageUrl: formData.imageUrl || undefined,
        thumbnailUrl: formData.thumbnailUrl || formData.imageUrl || undefined,
        tags: tagsArray,
        featured: formData.featured,
        updatedAt: new Date(),
        syncStatus: 'pending',
      });

      // Add to sync queue
      const updatedDesign = await db.designs.get(designId);
      await addToSyncQueue('design', designId, 'update', updatedDesign);

      toast('Design updated successfully!', 'success');
      router.push(`/designs/${designId}`);
    } catch (error) {
      console.error('Error updating design:', error);
      toast('Failed to update design', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isClient || isLoading || !design) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <p className="text-gray-500 text-lg">
            {!isClient || isLoading ? 'Loading...' : 'Design not found'}
          </p>
          {isClient && !isLoading && !design && (
            <button
              onClick={() => router.push('/designs')}
              className="text-primary-600 hover:text-primary-700 mt-4 inline-block"
            >
              ← Back to Designs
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
          onClick={() => router.push(`/designs/${designId}`)}
          className="p-2 hover:bg-gray-100 rounded-lg transition"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Edit Design</h1>
          <p className="text-gray-600 mt-1">Update the design details</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-md p-6 space-y-6">
        {/* Title */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Design Title *
          </label>
          <input
            type="text"
            required
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            placeholder="e.g., Modern Business Card Design"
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
            placeholder="Describe the design..."
          />
        </div>

        {/* Category */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Category *
          </label>
          <select
            required
            value={formData.category}
            onChange={(e) => setFormData({ ...formData, category: e.target.value as any })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          >
            <option value="business-card">Business Card</option>
            <option value="flyer">Flyer</option>
            <option value="banner">Banner</option>
            <option value="brochure">Brochure</option>
            <option value="poster">Poster</option>
            <option value="other">Other</option>
          </select>
        </div>

        {/* Image Upload */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Design Image
          </label>
          <ImageUpload
            value={formData.imageUrl}
            onChange={(url) => setFormData({ ...formData, imageUrl: url })}
            onThumbnailChange={(url) => setFormData({ ...formData, thumbnailUrl: url })}
            label="Upload Design Image"
          />
          <p className="text-xs text-gray-500 mt-2">
            Upload a new image from your device or enter a URL below
          </p>
        </div>

        {/* Image URL (Optional) */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Or Enter Image URL (Optional)
          </label>
          <input
            type="url"
            value={formData.imageUrl}
            onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            placeholder="https://example.com/image.jpg"
          />
          <p className="text-xs text-gray-500 mt-1">You can also paste an image URL here</p>
        </div>

        {/* Tags */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Tags
          </label>
          <input
            type="text"
            value={formData.tags}
            onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            placeholder="modern, professional, corporate (comma-separated)"
          />
          <p className="text-xs text-gray-500 mt-1">Separate tags with commas</p>
        </div>

        {/* Featured */}
        <div>
          <label className="flex items-center space-x-2 cursor-pointer">
            <input
              type="checkbox"
              checked={formData.featured}
              onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
              className="w-4 h-4 text-primary-600 border-gray-300 rounded-lg focus:ring-primary-500"
            />
            <span className="text-sm font-medium text-gray-700">Mark as featured design</span>
          </label>
        </div>

        {/* Submit Buttons */}
        <div className="flex gap-4">
          <button
            type="submit"
            disabled={isSubmitting}
            className="flex-1 bg-primary-600 text-white px-6 py-3 rounded-lg hover:bg-primary-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? 'Updating...' : 'Update Design'}
          </button>
          <button
            type="button"
            onClick={() => router.push(`/designs/${designId}`)}
            className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
