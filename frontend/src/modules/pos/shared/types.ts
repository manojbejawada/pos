export type TableStatusType = 'Available' | 'Occupied' | 'Reserved' | 'Cleaning';
export type MenuCategoryType = 'Starters' | 'Main Course' | 'Drinks' | 'Desserts';
export type PaymentMethodType = 'Cash' | 'Card' | 'UPI' | 'Split Payment';
export type OrderStatusType = 'Sent to Kitchen' | 'Cooking in Process' | 'Cooked' | 'Served' | 'Paid';
export type UserRole = 'waiter' | 'kitchen';

export interface User {
  id: string;
  name: string;
  role: UserRole;
  avatar?: string;
  badge?: string;
}

export interface TableItem {
  id: number;
  tableNumber: string;
  capacity: number;
  status: TableStatusType;
  currentOrderId?: string;
  assignedWaiter?: string;
  section?: string;
}

export interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: number;
  category: MenuCategoryType;
  image: string;
  available: boolean;
  isVeg?: boolean;
  isSpicy?: boolean;
  prepTimeMinutes?: number;
}

export interface CartItem extends MenuItem {
  quantity: number;
  notes?: string;
}

export interface KitchenOrderItem extends CartItem {
  isCooked?: boolean;
}

export interface KitchenOrder {
  id: string;
  orderNumber: string;
  tableNumber: string;
  waiterName: string;
  orderTime: string;
  items: KitchenOrderItem[];
  status: OrderStatusType;
  kitchenNotes?: string;
  isAddOn?: boolean;
  createdAt: number;
}

export interface BillItem {
  name: string;
  quantity: number;
  price: number;
}

export interface ReceiptData {
  restaurantName: string;
  date: string;
  orderNumber: string;
  tableNumber: string;
  waiterName?: string;
  items: BillItem[];
  subtotal: number;
  tax: number;
  grandTotal: number;
  paymentMethod: PaymentMethodType;
}

export interface NotificationItem {
  id: string;
  message: string;
  type: 'order_sent' | 'cooking_started' | 'order_cooked' | 'order_served';
  timestamp: string;
  tableNumber: string;
  read: boolean;
}
