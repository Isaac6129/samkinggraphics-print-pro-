'use client';

import { useState, useEffect } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '@/lib/db/schema';
import { ImageLightbox } from '@/components/ui/image-lightbox';
import { SmartImage } from '@/components/ui/smart-image';
import { Search, Filter, Star, Plus, ZoomIn } from 'lucide-react';
import Link from 'next/link';
import { PageContainer } from '@/components/layout/page-container';

export default function DesignsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [showFeaturedOnly, setShowFeaturedOnly] = useState(false);
  const [isClient, setIsClient] = useState(false);
  const [lightboxImage, setLightboxImage] = useState<{ src: string; alt: string } | null>(null);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const designs = useLiveQuery(
    async () => {
      let query = db.designs.orderBy('createdAt').reverse();

      const allDesigns = await query.toArray();

      return allDesigns.filter(design => {
        const matchesSearch = !searchTerm || 
          design.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          design.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          design.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));

        const matchesCategory = categoryFilter === 'all' || design.category === categoryFilter;
        const matchesFeatured = !showFeaturedOnly || design.featured;

        return matchesSearch && matchesCategory && matchesFeatured;
      });
    },
    [searchTerm, categoryFilter, showFeaturedOnly]
  );

  return (
    <PageContainer variant="designs">
      <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Design Portfolio</h1>
          <p className="text-gray-600 mt-1">Browse our collection of design work</p>
        </div>
        <Link
          href="/designs/new"
          className="bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition flex items-center gap-2"
        >
          <Plus className="w-5 h-5" />
          New Design
        </Link>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow-md p-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Search */}
          <div className="relative md:col-span-2">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search designs..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>

          {/* Category Filter */}
          <div className="relative">
            <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent appearance-none"
            >
              <option value="all">All Categories</option>
              <option value="business-card">Business Cards</option>
              <option value="flyer">Flyers</option>
              <option value="banner">Banners</option>
              <option value="brochure">Brochures</option>
              <option value="poster">Posters</option>
              <option value="other">Other</option>
            </select>
          </div>
        </div>

        {/* Featured Toggle */}
        <div className="mt-4">
          <label className="flex items-center space-x-2 cursor-pointer">
            <input
              type="checkbox"
              checked={showFeaturedOnly}
              onChange={(e) => setShowFeaturedOnly(e.target.checked)}
              className="w-4 h-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
            />
            <span className="text-sm text-gray-700">Show featured designs only</span>
          </label>
        </div>
      </div>

      {/* Designs Grid */}
      {!isClient ? (
        <div className="bg-white rounded-lg shadow-md p-8 text-center text-gray-500">
          <p className="text-lg">Loading...</p>
        </div>
      ) : !designs || designs.length === 0 ? (
        <div className="bg-white rounded-lg shadow-md p-8 text-center text-gray-500">
          <p className="text-lg">No designs found</p>
          <p className="text-sm mt-2">Try adjusting your filters</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {designs.map((design) => (
            <div
              key={design.id}
              className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition"
            >
              {/* Design Image */}
              <div
                className="relative h-64 bg-gray-200 group cursor-pointer"
                onClick={(e) => {
                  e.stopPropagation();
                  if (design.imageUrl) {
                    setLightboxImage({ src: design.imageUrl, alt: design.title });
                  }
                }}
              >
                {design.imageUrl ? (
                  <>
                    <SmartImage
                      src={design.thumbnailUrl || design.imageUrl}
                      alt={design.title}
                      fill
                      className="object-cover transition-opacity group-hover:opacity-90"
                    />
                    {/* Zoom Overlay */}
                    <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all flex items-center justify-center">
                      <div className="opacity-0 group-hover:opacity-100 transition-opacity bg-white rounded-full p-3 shadow-lg">
                        <ZoomIn className="w-6 h-6 text-gray-800" />
                      </div>
                    </div>
                  </>
                ) : (
                  <div className="flex items-center justify-center h-full text-gray-400">
                    <span>No image</span>
                  </div>
                )}
                {design.featured && (
                  <div className="absolute top-2 right-2 bg-yellow-400 text-yellow-900 p-2 rounded-full">
                    <Star className="w-5 h-5 fill-current" />
                  </div>
                )}
              </div>

              {/* Design Info */}
              <Link href={`/designs/${design.id}`} className="block p-4 hover:bg-gray-50 transition">
                <h3 className="text-lg font-semibold text-gray-900 mb-1">
                  {design.title}
                </h3>
                {design.description && (
                  <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                    {design.description}
                  </p>
                )}
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-500 capitalize">
                    {design.category.replace('-', ' ')}
                  </span>
                  {design.tags.length > 0 && (
                    <div className="flex gap-1">
                      {design.tags.slice(0, 2).map((tag, index) => (
                        <span
                          key={index}
                          className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </Link>
            </div>
          ))}
        </div>
      )}

      {/* Image Lightbox */}
      {lightboxImage && (
        <ImageLightbox
          src={lightboxImage.src}
          alt={lightboxImage.alt}
          isOpen={!!lightboxImage}
          onClose={() => setLightboxImage(null)}
        />
      )}
      </div>
    </PageContainer>
  );
}

