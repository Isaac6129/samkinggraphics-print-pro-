'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { useLiveQuery } from 'dexie-react-hooks';
import { db, addToSyncQueue } from '@/lib/db/schema';
import { formatDate } from '@/lib/utils';
import { toast } from '@/components/ui/toaster';
import { ImageLightbox } from '@/components/ui/image-lightbox';
import { SmartImage } from '@/components/ui/smart-image';
import { ArrowLeft, Edit, Trash2, Star, Calendar, Tag, ZoomIn } from 'lucide-react';
import Link from 'next/link';

export default function DesignDetailPage() {
  const router = useRouter();
  const params = useParams();
  const designId = parseInt(params.id as string);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isClient, setIsClient] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);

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

  const handleDelete = async () => {
    if (!confirm('Are you sure you want to delete this design? This action cannot be undone.')) {
      return;
    }

    setIsDeleting(true);
    try {
      await db.designs.delete(designId);
      await addToSyncQueue('design', designId, 'delete', design);

      toast('Design deleted successfully', 'success');
      router.push('/designs');
    } catch (error) {
      console.error('Error deleting design:', error);
      toast('Failed to delete design', 'error');
    } finally {
      setIsDeleting(false);
    }
  };

  const toggleFeatured = async () => {
    if (!design) return;

    try {
      await db.designs.update(designId, {
        featured: !design.featured,
        updatedAt: new Date(),
        syncStatus: 'pending',
      });

      const updatedDesign = await db.designs.get(designId);
      await addToSyncQueue('design', designId, 'update', updatedDesign);

      toast(`Design ${design.featured ? 'removed from' : 'added to'} featured`, 'success');
    } catch (error) {
      console.error('Error updating design:', error);
      toast('Failed to update design', 'error');
    }
  };

  if (!isClient || !design) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <p className="text-gray-500 text-lg">
            {!isClient ? 'Loading...' : 'Design not found'}
          </p>
          {isClient && !design && (
            <Link href="/designs" className="text-primary-600 hover:text-primary-700 mt-4 inline-block">
              ← Back to Designs
            </Link>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button
            onClick={() => router.push('/designs')}
            className="p-2 hover:bg-gray-100 rounded-lg transition"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">{design.title}</h1>
            <p className="text-gray-600 mt-1">Design #{design.id}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={toggleFeatured}
            className={`px-4 py-2 rounded-lg transition flex items-center gap-2 ${
              design.featured
                ? 'bg-yellow-400 text-yellow-900 hover:bg-yellow-500'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            <Star className={`w-4 h-4 ${design.featured ? 'fill-current' : ''}`} />
            {design.featured ? 'Featured' : 'Feature'}
          </button>
          <Link
            href={`/designs/${designId}/edit`}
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

      {/* Design Image */}
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="relative h-96 bg-gray-200 group cursor-pointer" onClick={() => design.imageUrl && setLightboxOpen(true)}>
          {design.imageUrl ? (
            <>
              <SmartImage
                src={design.imageUrl}
                alt={design.title}
                fill
                className="object-contain transition-opacity group-hover:opacity-90"
              />
              {/* Zoom Overlay */}
              <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all flex items-center justify-center">
                <div className="opacity-0 group-hover:opacity-100 transition-opacity bg-white rounded-full p-4 shadow-lg">
                  <ZoomIn className="w-8 h-8 text-gray-800" />
                </div>
              </div>
              {/* Click to view hint */}
              <div className="absolute bottom-4 left-0 right-0 text-center opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="bg-black bg-opacity-75 text-white px-4 py-2 rounded-full text-sm">
                  Click to view full size
                </span>
              </div>
            </>
          ) : (
            <div className="flex items-center justify-center h-full text-gray-400">
              <span className="text-lg">No image available</span>
            </div>
          )}
        </div>
      </div>

      {/* Image Lightbox */}
      {design.imageUrl && (
        <ImageLightbox
          src={design.imageUrl}
          alt={design.title}
          isOpen={lightboxOpen}
          onClose={() => setLightboxOpen(false)}
        />
      )}

      {/* Design Details */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Main Details */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Details</h2>
          <div className="space-y-4">
            <div>
              <p className="text-sm text-gray-500">Category</p>
              <p className="text-sm font-medium text-gray-900 capitalize">
                {design.category.replace('-', ' ')}
              </p>
            </div>
            {design.description && (
              <div>
                <p className="text-sm text-gray-500">Description</p>
                <p className="text-sm font-medium text-gray-900">{design.description}</p>
              </div>
            )}
            <div>
              <p className="text-sm text-gray-500">Status</p>
              <p className="text-sm font-medium text-gray-900">
                {design.featured ? (
                  <span className="inline-flex items-center gap-1 text-yellow-700">
                    <Star className="w-4 h-4 fill-current" />
                    Featured Design
                  </span>
                ) : (
                  'Regular Design'
                )}
              </p>
            </div>
          </div>
        </div>

        {/* Tags & Dates */}
        <div className="space-y-6">
          {/* Tags */}
          {design.tags.length > 0 && (
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <Tag className="w-5 h-5" />
                Tags
              </h2>
              <div className="flex flex-wrap gap-2">
                {design.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="bg-primary-100 text-primary-800 px-3 py-1 rounded-full text-sm font-medium"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Timeline */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <Calendar className="w-5 h-5" />
              Timeline
            </h2>
            <div className="space-y-3">
              <div>
                <p className="text-sm text-gray-500">Created</p>
                <p className="text-sm font-medium text-gray-900">{formatDate(design.createdAt)}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Last Updated</p>
                <p className="text-sm font-medium text-gray-900">{formatDate(design.updatedAt)}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}


