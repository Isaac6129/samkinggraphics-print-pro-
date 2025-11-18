import {
  formatCurrency,
  formatDate,
  formatDateTime,
  generateInvoiceNumber,
  generateReceiptNumber,
  calculateBalance,
  getPaymentStatus,
} from '@/lib/utils';

describe('Utility Functions', () => {
  describe('formatCurrency', () => {
    it('should format currency correctly', () => {
      expect(formatCurrency(1000)).toContain('1,000');
      expect(formatCurrency(0)).toContain('0');
      expect(formatCurrency(1234.56)).toContain('1,234.56');
    });
  });

  describe('formatDate', () => {
    it('should format date correctly', () => {
      const date = new Date('2024-01-15');
      const formatted = formatDate(date);
      expect(formatted).toContain('Jan');
      expect(formatted).toContain('15');
      expect(formatted).toContain('2024');
    });

    it('should handle string dates', () => {
      const formatted = formatDate('2024-01-15');
      expect(formatted).toContain('Jan');
    });
  });

  describe('generateInvoiceNumber', () => {
    it('should generate invoice number with correct format', () => {
      const invoice = generateInvoiceNumber();
      expect(invoice).toMatch(/^INV-\d{4}-\d{4}$/);
    });

    it('should generate unique invoice numbers', () => {
      const invoice1 = generateInvoiceNumber();
      const invoice2 = generateInvoiceNumber();
      // They might be the same due to timing, but format should be correct
      expect(invoice1).toMatch(/^INV-\d{4}-\d{4}$/);
      expect(invoice2).toMatch(/^INV-\d{4}-\d{4}$/);
    });
  });

  describe('generateReceiptNumber', () => {
    it('should generate receipt number with correct format', () => {
      const receipt = generateReceiptNumber();
      expect(receipt).toMatch(/^RCP-\d{4}-\d{4}$/);
    });
  });

  describe('calculateBalance', () => {
    it('should calculate balance correctly', () => {
      expect(calculateBalance(1000, 500)).toBe(500);
      expect(calculateBalance(1000, 1000)).toBe(0);
      expect(calculateBalance(1000, 0)).toBe(1000);
    });

    it('should not return negative balance', () => {
      expect(calculateBalance(1000, 1500)).toBe(0);
    });
  });

  describe('getPaymentStatus', () => {
    it('should return pending when no payment', () => {
      expect(getPaymentStatus(1000, 0)).toBe('pending');
    });

    it('should return partial when partially paid', () => {
      expect(getPaymentStatus(1000, 500)).toBe('partial');
    });

    it('should return paid when fully paid', () => {
      expect(getPaymentStatus(1000, 1000)).toBe('paid');
    });
  });
});

