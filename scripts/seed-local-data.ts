/**
 * Seed Local Database with Sample Data
 * 
 * This script populates the local IndexedDB with sample data for testing.
 * Run this in the browser console or create a UI button to trigger it.
 */

import { db } from '@/lib/db/schema';

export async function seedLocalData() {
  console.log('Starting to seed local database...');

  try {
    // Clear existing data
    await db.customers.clear();
    await db.designs.clear();
    await db.printJobs.clear();
    await db.transactions.clear();
    await db.payments.clear();
    await db.syncQueue.clear();

    // Seed Customers
    const customerIds = await Promise.all([
      db.customers.add({
        name: 'John Doe',
        email: 'john@example.com',
        phone: '+234-800-1234-567',
        company: 'Doe Enterprises',
        address: '123 Main St, Lagos, Nigeria',
        createdAt: new Date('2024-01-15'),
        updatedAt: new Date('2024-01-15'),
        syncStatus: 'synced',
      }),
      db.customers.add({
        name: 'Jane Smith',
        email: 'jane@example.com',
        phone: '+234-800-1234-568',
        company: 'Smith & Co',
        address: '456 Oak Ave, Abuja, Nigeria',
        createdAt: new Date('2024-02-10'),
        updatedAt: new Date('2024-02-10'),
        syncStatus: 'synced',
      }),
      db.customers.add({
        name: 'Bob Johnson',
        email: 'bob@example.com',
        phone: '+234-800-1234-569',
        company: undefined,
        address: '789 Pine Rd, Port Harcourt, Nigeria',
        createdAt: new Date('2024-03-05'),
        updatedAt: new Date('2024-03-05'),
        syncStatus: 'synced',
      }),
      db.customers.add({
        name: 'Alice Williams',
        email: 'alice@example.com',
        phone: '+234-800-1234-570',
        company: 'Williams Design Studio',
        address: '321 Elm St, Ibadan, Nigeria',
        createdAt: new Date('2024-03-20'),
        updatedAt: new Date('2024-03-20'),
        syncStatus: 'synced',
      }),
    ]);

    console.log(`Created ${customerIds.length} customers`);

    // Seed Designs
    const designIds = await Promise.all([
      db.designs.add({
        title: 'Modern Business Card',
        description: 'Clean and professional business card design with minimalist aesthetic',
        category: 'business-card',
        imageUrl: 'https://via.placeholder.com/400x250/0ea5e9/ffffff?text=Modern+Business+Card',
        thumbnailUrl: 'https://via.placeholder.com/200x125/0ea5e9/ffffff?text=Modern+Business+Card',
        tags: ['modern', 'professional', 'minimalist'],
        featured: true,
        createdAt: new Date('2024-01-01'),
        updatedAt: new Date('2024-01-01'),
        syncStatus: 'synced',
      }),
      db.designs.add({
        title: 'Event Flyer',
        description: 'Colorful event promotion flyer with bold typography',
        category: 'flyer',
        imageUrl: 'https://via.placeholder.com/400x250/f59e0b/ffffff?text=Event+Flyer',
        thumbnailUrl: 'https://via.placeholder.com/200x125/f59e0b/ffffff?text=Event+Flyer',
        tags: ['event', 'colorful', 'bold'],
        featured: true,
        createdAt: new Date('2024-01-05'),
        updatedAt: new Date('2024-01-05'),
        syncStatus: 'synced',
      }),
      db.designs.add({
        title: 'Corporate Banner',
        description: 'Large format corporate banner for trade shows and events',
        category: 'banner',
        imageUrl: 'https://via.placeholder.com/400x250/8b5cf6/ffffff?text=Corporate+Banner',
        thumbnailUrl: 'https://via.placeholder.com/200x125/8b5cf6/ffffff?text=Corporate+Banner',
        tags: ['corporate', 'large-format', 'professional'],
        featured: false,
        createdAt: new Date('2024-01-10'),
        updatedAt: new Date('2024-01-10'),
        syncStatus: 'synced',
      }),
      db.designs.add({
        title: 'Product Brochure',
        description: 'Tri-fold product brochure with detailed specifications',
        category: 'brochure',
        imageUrl: 'https://via.placeholder.com/400x250/10b981/ffffff?text=Product+Brochure',
        thumbnailUrl: 'https://via.placeholder.com/200x125/10b981/ffffff?text=Product+Brochure',
        tags: ['product', 'trifold', 'detailed'],
        featured: false,
        createdAt: new Date('2024-01-15'),
        updatedAt: new Date('2024-01-15'),
        syncStatus: 'synced',
      }),
      db.designs.add({
        title: 'Concert Poster',
        description: 'Eye-catching concert poster with vibrant colors',
        category: 'poster',
        imageUrl: 'https://via.placeholder.com/400x250/ef4444/ffffff?text=Concert+Poster',
        thumbnailUrl: 'https://via.placeholder.com/200x125/ef4444/ffffff?text=Concert+Poster',
        tags: ['concert', 'music', 'vibrant'],
        featured: true,
        createdAt: new Date('2024-01-20'),
        updatedAt: new Date('2024-01-20'),
        syncStatus: 'synced',
      }),
    ]);

    console.log(`Created ${designIds.length} designs`);

    // Seed Print Jobs
    const jobIds = await Promise.all([
      db.printJobs.add({
        customerId: customerIds[0] as number,
        title: 'Business Cards - John Doe',
        description: '500 business cards with logo and contact information',
        jobType: 'business-card',
        quantity: 500,
        paperType: 'Glossy 300gsm',
        size: '3.5" x 2"',
        colorMode: 'color',
        finishType: 'Laminated',
        status: 'completed',
        priority: 'normal',
        estimatedCost: 15000,
        actualCost: 14500,
        dueDate: new Date('2024-01-25'),
        completedDate: new Date('2024-01-24'),
        notes: 'Customer very satisfied with the result',
        createdAt: new Date('2024-01-15'),
        updatedAt: new Date('2024-01-24'),
        syncStatus: 'synced',
      }),
      db.printJobs.add({
        customerId: customerIds[1] as number,
        title: 'Event Flyers - Smith & Co',
        description: '1000 flyers for product launch event',
        jobType: 'flyer',
        quantity: 1000,
        paperType: 'Art Paper 150gsm',
        size: 'A5',
        colorMode: 'color',
        finishType: 'None',
        status: 'in-progress',
        priority: 'high',
        estimatedCost: 25000,
        dueDate: new Date('2024-11-20'),
        notes: 'Rush order - customer needs by Friday',
        createdAt: new Date('2024-11-10'),
        updatedAt: new Date('2024-11-15'),
        syncStatus: 'synced',
      }),
      db.printJobs.add({
        customerId: customerIds[2] as number,
        title: 'Wedding Banner',
        description: 'Large banner for wedding reception',
        jobType: 'banner',
        quantity: 1,
        paperType: 'Vinyl',
        size: '6ft x 4ft',
        colorMode: 'color',
        finishType: 'Weather-resistant',
        status: 'ready',
        priority: 'urgent',
        estimatedCost: 35000,
        actualCost: 35000,
        dueDate: new Date('2024-11-18'),
        notes: 'Customer will pick up tomorrow',
        createdAt: new Date('2024-11-05'),
        updatedAt: new Date('2024-11-14'),
        syncStatus: 'synced',
      }),
      db.printJobs.add({
        customerId: customerIds[3] as number,
        title: 'Company Brochures',
        description: 'Tri-fold brochures for company profile',
        jobType: 'brochure',
        quantity: 200,
        paperType: 'Art Paper 200gsm',
        size: 'A4 Tri-fold',
        colorMode: 'color',
        finishType: 'Glossy',
        status: 'pending',
        priority: 'normal',
        estimatedCost: 40000,
        dueDate: new Date('2024-11-25'),
        notes: 'Waiting for final design approval',
        createdAt: new Date('2024-11-12'),
        updatedAt: new Date('2024-11-12'),
        syncStatus: 'synced',
      }),
    ]);

    console.log(`Created ${jobIds.length} print jobs`);

    // Seed Transactions
    const transactionIds = await Promise.all([
      db.transactions.add({
        printJobId: jobIds[0] as number,
        customerId: customerIds[0] as number,
        amount: 15000,
        amountPaid: 15000,
        balance: 0,
        paymentMethod: 'transfer',
        paymentStatus: 'paid',
        invoiceNumber: 'INV-2401-0001',
        receiptNumber: 'RCP-2401-0001',
        notes: 'Paid in full via bank transfer',
        createdAt: new Date('2024-01-15'),
        updatedAt: new Date('2024-01-24'),
        syncStatus: 'synced',
      }),
      db.transactions.add({
        printJobId: jobIds[1] as number,
        customerId: customerIds[1] as number,
        amount: 25000,
        amountPaid: 10000,
        balance: 15000,
        paymentMethod: 'cash',
        paymentStatus: 'partial',
        invoiceNumber: 'INV-2411-0002',
        notes: 'Partial payment received, balance due on delivery',
        createdAt: new Date('2024-11-10'),
        updatedAt: new Date('2024-11-10'),
        syncStatus: 'synced',
      }),
      db.transactions.add({
        printJobId: jobIds[2] as number,
        customerId: customerIds[2] as number,
        amount: 35000,
        amountPaid: 0,
        balance: 35000,
        paymentMethod: 'cash',
        paymentStatus: 'pending',
        invoiceNumber: 'INV-2411-0003',
        notes: 'Payment on pickup',
        createdAt: new Date('2024-11-05'),
        updatedAt: new Date('2024-11-05'),
        syncStatus: 'synced',
      }),
      db.transactions.add({
        printJobId: jobIds[3] as number,
        customerId: customerIds[3] as number,
        amount: 40000,
        amountPaid: 0,
        balance: 40000,
        paymentMethod: 'transfer',
        paymentStatus: 'pending',
        invoiceNumber: 'INV-2411-0004',
        notes: 'Awaiting job completion',
        createdAt: new Date('2024-11-12'),
        updatedAt: new Date('2024-11-12'),
        syncStatus: 'synced',
      }),
    ]);

    console.log(`Created ${transactionIds.length} transactions`);

    console.log('✅ Local database seeded successfully!');
    console.log('Summary:');
    console.log(`- ${customerIds.length} customers`);
    console.log(`- ${designIds.length} designs`);
    console.log(`- ${jobIds.length} print jobs`);
    console.log(`- ${transactionIds.length} transactions`);

    return {
      customers: customerIds.length,
      designs: designIds.length,
      jobs: jobIds.length,
      transactions: transactionIds.length,
    };
  } catch (error) {
    console.error('Error seeding database:', error);
    throw error;
  }
}

// Export for use in browser console
if (typeof window !== 'undefined') {
  (window as any).seedLocalData = seedLocalData;
}

