export const formatCurrency = (value: number) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(value);

export const formatDateTime = (value: Date) =>
  value.toLocaleString('en-US', {
    dateStyle: 'medium',
    timeStyle: 'short',
  });

export const calculateTax = (subtotal: number, rate = 0.08) => subtotal * rate;

export const getStatusLabel = (status: string) => status;
