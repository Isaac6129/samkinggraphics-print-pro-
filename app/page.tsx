'use client';

import Link from 'next/link';
import {
  Printer,
  Image,
  FileText,
  DollarSign,
  Users,
  TrendingUp,
  Wifi,
  WifiOff
} from 'lucide-react';
import { ImageCarousel } from '@/components/ui/image-carousel';
import { ScrollingBanner } from '@/components/ui/scrolling-banner';

export default function HomePage() {
  // Design showcase carousel images - web design portfolios
  const carouselImages = [
    {
      src: '/images/carousel-1.jpg',
      fallbackSrc: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=1200',
      alt: 'Web Design Portfolio Showcase',
      title: 'Professional Web Design',
      description: 'Stunning websites and digital experiences for your brand',
    },
    {
      src: '/images/carousel-2.jpg',
      fallbackSrc: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200',
      alt: 'E-Commerce Design Collection',
      title: 'E-Commerce Solutions',
      description: 'Beautiful online stores that drive sales and engagement',
    },
    {
      src: '/images/carousel-3.jpg',
      fallbackSrc: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1200',
      alt: 'Creative Design Portfolio',
      title: 'Creative Design Services',
      description: 'From concept to completion - bringing your vision to life',
    },
  ];

  // Design showcase scrolling banner - portfolio samples
  const bannerImages = [
    { src: '/images/banner-1.jpg', fallbackSrc: 'https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?w=400', alt: 'Website Design 1' },
    { src: '/images/banner-2.jpg', fallbackSrc: 'https://images.unsplash.com/photo-1487017159836-4e23ece2e4cf?w=400', alt: 'Website Design 2' },
    { src: '/images/banner-3.jpg', fallbackSrc: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=400', alt: 'Website Design 3' },
    { src: '/images/banner-4.jpg', fallbackSrc: 'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=400', alt: 'Website Design 4' },
    { src: '/images/banner-5.jpg', fallbackSrc: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400', alt: 'Website Design 5' },
    { src: '/images/banner-6.jpg', fallbackSrc: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=400', alt: 'Website Design 6' },
  ];

  return (
    <div className="space-y-8">
      {/* Hero Carousel */}
      <section>
        <ImageCarousel
          images={carouselImages}
          autoPlay={true}
          interval={5000}
          height="h-[500px]"
        />
      </section>

      {/* Hero Section */}
      <section className="bg-white/80 backdrop-blur-sm rounded-lg shadow-md p-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Welcome to SamkingGraphics Print Pro
        </h1>
        <p className="text-lg md:text-xl text-gray-600 mb-6">
          Your offline-first printing press and graphic design management system
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <Link
            href="/jobs/new"
            className="bg-primary-600 text-white px-6 py-3 rounded-lg hover:bg-primary-700 transition shadow-lg hover:shadow-xl text-center"
          >
            Create New Job
          </Link>
          <Link
            href="/designs"
            className="bg-white text-gray-800 px-6 py-3 rounded-lg hover:bg-gray-50 transition shadow-lg hover:shadow-xl border-2 border-gray-200 text-center"
          >
            Browse Designs
          </Link>
        </div>
      </section>

      {/* Scrolling Banner */}
      <section>
        <ScrollingBanner
          images={bannerImages}
          speed="medium"
          direction="left"
          height="h-40"
        />
      </section>

      {/* Quick Stats */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Active Jobs"
          value="12"
          icon={<Printer className="w-8 h-8" />}
          color="bg-blue-500"
          link="/jobs"
        />
        <StatCard
          title="Pending Payments"
          value="₦45,000"
          icon={<DollarSign className="w-8 h-8" />}
          color="bg-green-500"
          link="/transactions"
        />
        <StatCard
          title="Total Customers"
          value="48"
          icon={<Users className="w-8 h-8" />}
          color="bg-purple-500"
          link="/customers"
        />
        <StatCard
          title="Design Portfolio"
          value="156"
          icon={<Image className="w-8 h-8" />}
          color="bg-orange-500"
          link="/designs"
        />
      </section>

      {/* Features Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <FeatureCard
          title="Print Job Management"
          description="Track and manage all your print jobs from submission to completion"
          icon={<Printer className="w-12 h-12" />}
          link="/jobs"
        />
        <FeatureCard
          title="Design Showcase"
          description="Display your portfolio and let customers browse your work"
          icon={<Image className="w-12 h-12" />}
          link="/designs"
        />
        <FeatureCard
          title="Customer Management"
          description="Keep track of all your customers and their order history"
          icon={<Users className="w-12 h-12" />}
          link="/customers"
        />
        <FeatureCard
          title="Transaction Tracking"
          description="Monitor payments, invoices, and financial transactions"
          icon={<DollarSign className="w-12 h-12" />}
          link="/transactions"
        />
        <FeatureCard
          title="Offline Support"
          description="Keep working even when the internet goes out - syncs automatically"
          icon={<WifiOff className="w-12 h-12" />}
          link="#"
        />
        <FeatureCard
          title="Reports & Analytics"
          description="Get insights into your business performance and trends"
          icon={<TrendingUp className="w-12 h-12" />}
          link="/reports"
        />
      </section>
    </div>
  );
}

function StatCard({
  title,
  value,
  icon,
  color,
  link
}: {
  title: string;
  value: string;
  icon: React.ReactNode;
  color: string;
  link: string;
}) {
  return (
    <Link href={link}>
      <div className="bg-white/80 backdrop-blur-sm rounded-lg shadow-md p-6 hover:shadow-xl transition-all duration-300 cursor-pointer border border-white/20 hover:scale-105">
        <div className="flex items-center justify-between mb-4">
          <div className={`${color} text-white p-3 rounded-lg shadow-lg`}>
            {icon}
          </div>
        </div>
        <h3 className="text-gray-600 text-sm font-medium mb-1">{title}</h3>
        <p className="text-3xl font-bold text-gray-900">{value}</p>
      </div>
    </Link>
  );
}

function FeatureCard({
  title,
  description,
  icon,
  link
}: {
  title: string;
  description: string;
  icon: React.ReactNode;
  link: string;
}) {
  return (
    <Link href={link}>
      <div className="bg-white/80 backdrop-blur-sm rounded-lg shadow-md p-6 hover:shadow-xl transition-all duration-300 cursor-pointer h-full border border-white/20 hover:scale-105 hover:bg-white/90">
        <div className="text-primary-600 mb-4 transform transition-transform group-hover:scale-110">
          {icon}
        </div>
        <h3 className="text-xl font-bold text-gray-900 mb-2">{title}</h3>
        <p className="text-gray-600">{description}</p>
      </div>
    </Link>
  );
}

