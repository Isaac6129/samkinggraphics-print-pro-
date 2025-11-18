import { db, addToSyncQueue, markAsSynced, SyncQueue } from '@/lib/db/schema';
import { supabase } from '@/lib/supabase/client';

export class SyncService {
  private isSyncing = false;
  private syncInterval: NodeJS.Timeout | null = null;

  // Start automatic sync every 30 seconds when online
  startAutoSync() {
    // Only run in browser environment
    if (typeof window === 'undefined') return;
    if (this.syncInterval) return;

    this.syncInterval = setInterval(() => {
      if (typeof navigator !== 'undefined' && navigator.onLine && !this.isSyncing) {
        this.syncAll();
      }
    }, 30000); // 30 seconds
  }

  stopAutoSync() {
    if (this.syncInterval) {
      clearInterval(this.syncInterval);
      this.syncInterval = null;
    }
  }

  async syncAll() {
    // Only run in browser environment
    if (typeof window === 'undefined' || typeof navigator === 'undefined') return;
    if (this.isSyncing || !navigator.onLine) return;

    this.isSyncing = true;
    console.log('Starting sync...');

    try {
      // Get all pending sync items
      const pendingItems = await db.syncQueue
        .orderBy('createdAt')
        .toArray();

      for (const item of pendingItems) {
        try {
          await this.syncItem(item);
          // Remove from queue after successful sync
          await db.syncQueue.delete(item.id!);
        } catch (error) {
          console.error(`Failed to sync item ${item.id}:`, error);
          // Update attempt count
          await db.syncQueue.update(item.id!, {
            attempts: item.attempts + 1,
            lastAttempt: new Date(),
            error: error instanceof Error ? error.message : 'Unknown error'
          });
        }
      }

      // Pull latest data from server
      await this.pullFromServer();

      console.log('Sync completed');
    } catch (error) {
      console.error('Sync failed:', error);
    } finally {
      this.isSyncing = false;
    }
  }

  private async syncItem(item: SyncQueue) {
    const { entityType, operation, data } = item;

    switch (entityType) {
      case 'customer':
        await this.syncCustomer(operation, data);
        break;
      case 'design':
        await this.syncDesign(operation, data);
        break;
      case 'printJob':
        await this.syncPrintJob(operation, data);
        break;
      case 'transaction':
        await this.syncTransaction(operation, data);
        break;
      case 'payment':
        await this.syncPayment(operation, data);
        break;
    }
  }

  private async syncCustomer(operation: string, data: any) {
    if (operation === 'create') {
      const { data: result, error } = await supabase
        .from('customers')
        .insert({
          name: data.name,
          email: data.email,
          phone: data.phone,
          company: data.company,
          address: data.address,
        })
        .select()
        .single();

      if (error) throw error;
      if (result) {
        await markAsSynced('customers', data.id, result.id);
      }
    } else if (operation === 'update') {
      const { error } = await supabase
        .from('customers')
        .update({
          name: data.name,
          email: data.email,
          phone: data.phone,
          company: data.company,
          address: data.address,
        })
        .eq('id', data.supabaseId);

      if (error) throw error;
      await markAsSynced('customers', data.id, data.supabaseId);
    } else if (operation === 'delete') {
      const { error } = await supabase
        .from('customers')
        .delete()
        .eq('id', data.supabaseId);

      if (error) throw error;
    }
  }

  private async syncDesign(operation: string, data: any) {
    if (operation === 'create') {
      const { data: result, error } = await supabase
        .from('designs')
        .insert({
          title: data.title,
          description: data.description,
          category: data.category,
          image_url: data.imageUrl,
          thumbnail_url: data.thumbnailUrl,
          tags: data.tags,
          featured: data.featured,
        })
        .select()
        .single();

      if (error) throw error;
      if (result) {
        await markAsSynced('designs', data.id, result.id);
      }
    } else if (operation === 'update') {
      const { error } = await supabase
        .from('designs')
        .update({
          title: data.title,
          description: data.description,
          category: data.category,
          image_url: data.imageUrl,
          thumbnail_url: data.thumbnailUrl,
          tags: data.tags,
          featured: data.featured,
        })
        .eq('id', data.supabaseId);

      if (error) throw error;
      await markAsSynced('designs', data.id, data.supabaseId);
    }
  }

  private async syncPrintJob(operation: string, data: any) {
    if (operation === 'create') {
      const { data: result, error } = await supabase
        .from('print_jobs')
        .insert({
          customer_id: data.customerSupabaseId,
          title: data.title,
          description: data.description,
          job_type: data.jobType,
          quantity: data.quantity,
          paper_type: data.paperType,
          size: data.size,
          color_mode: data.colorMode,
          finish_type: data.finishType,
          design_file_url: data.designFileUrl,
          status: data.status,
          priority: data.priority,
          estimated_cost: data.estimatedCost,
          actual_cost: data.actualCost,
          due_date: data.dueDate,
          completed_date: data.completedDate,
          notes: data.notes,
        })
        .select()
        .single();

      if (error) throw error;
      if (result) {
        await markAsSynced('printJobs', data.id, result.id);
      }
    } else if (operation === 'update') {
      const { error } = await supabase
        .from('print_jobs')
        .update({
          title: data.title,
          description: data.description,
          status: data.status,
          priority: data.priority,
          actual_cost: data.actualCost,
          completed_date: data.completedDate,
          notes: data.notes,
        })
        .eq('id', data.supabaseId);

      if (error) throw error;
      await markAsSynced('printJobs', data.id, data.supabaseId);
    }
  }

  private async syncTransaction(operation: string, data: any) {
    if (operation === 'create') {
      const { data: result, error } = await supabase
        .from('transactions')
        .insert({
          print_job_id: data.printJobSupabaseId,
          customer_id: data.customerSupabaseId,
          amount: data.amount,
          amount_paid: data.amountPaid,
          balance: data.balance,
          payment_method: data.paymentMethod,
          payment_status: data.paymentStatus,
          invoice_number: data.invoiceNumber,
          receipt_number: data.receiptNumber,
          notes: data.notes,
        })
        .select()
        .single();

      if (error) throw error;
      if (result) {
        await markAsSynced('transactions', data.id, result.id);
      }
    } else if (operation === 'update') {
      const { error } = await supabase
        .from('transactions')
        .update({
          amount_paid: data.amountPaid,
          balance: data.balance,
          payment_status: data.paymentStatus,
          receipt_number: data.receiptNumber,
          notes: data.notes,
        })
        .eq('id', data.supabaseId);

      if (error) throw error;
      await markAsSynced('transactions', data.id, data.supabaseId);
    }
  }

  private async syncPayment(operation: string, data: any) {
    if (operation === 'create') {
      const { data: result, error } = await supabase
        .from('payments')
        .insert({
          transaction_id: data.transactionSupabaseId,
          amount: data.amount,
          payment_method: data.paymentMethod,
          reference: data.reference,
          notes: data.notes,
        })
        .select()
        .single();

      if (error) throw error;
      if (result) {
        await markAsSynced('payments', data.id, result.id);
      }
    }
  }

  private async pullFromServer() {
    // Pull latest designs (public data)
    const { data: designs } = await supabase
      .from('designs')
      .select('*')
      .order('updated_at', { ascending: false })
      .limit(100);

    if (designs) {
      for (const design of designs) {
        const existing = await db.designs
          .where('supabaseId')
          .equals(design.id)
          .first();

        if (!existing) {
          await db.designs.add({
            supabaseId: design.id,
            title: design.title,
            description: design.description,
            category: design.category as any,
            imageUrl: design.image_url,
            thumbnailUrl: design.thumbnail_url,
            tags: design.tags,
            featured: design.featured,
            createdAt: new Date(design.created_at),
            updatedAt: new Date(design.updated_at),
            syncStatus: 'synced',
          });
        }
      }
    }
  }
}

export const syncService = new SyncService();

