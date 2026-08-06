import React, { createContext, useContext, useEffect, useState } from 'react';
import type { CartItem, KitchenOrder, MenuItem, NotificationItem, OrderStatusType, TableItem, User, UserRole } from './types';
import { MOCK_USERS } from './constants';
import { mockKitchenOrders, mockTables } from './mockData';

interface POSContextType {
  currentUser: User | null;
  tables: TableItem[];
  orders: KitchenOrder[];
  selectedTable: string;
  cart: Record<string, CartItem[]>;
  notifications: NotificationItem[];
  login: (user: User) => void;
  logout: () => void;
  switchRole: (role: UserRole) => void;
  setSelectedTable: (tableNumber: string) => void;
  assignTableToCustomer: (tableNumber: string) => void;
  addToCart: (tableNumber: string, item: MenuItem) => void;
  updateCartQuantity: (tableNumber: string, itemId: number, delta: number) => void;
  updateCartNotes: (tableNumber: string, itemId: number, notes: string) => void;
  removeFromCart: (tableNumber: string, itemId: number) => void;
  clearCart: (tableNumber: string) => void;
  sendOrderToKitchen: (tableNumber: string, kitchenNotes?: string) => KitchenOrder | null;
  updateOrderStatus: (orderId: string, status: OrderStatusType) => void;
  toggleItemCooked: (orderId: string, itemId: number) => void;
  resetTable: (tableNumber: string) => void;
  markTableCleaning: (tableNumber: string) => void;
  markTableCleaned: (tableNumber: string) => void;
  setTableStatus: (tableNumber: string, status: TableItem['status']) => void;
  dismissNotification: (id: string) => void;
}

const POSContext = createContext<POSContextType | undefined>(undefined);

const LOCAL_STORAGE_KEYS = {
  USER: 'pos_current_user',
  TABLES: 'pos_tables',
  ORDERS: 'pos_orders',
  CART: 'pos_cart',
  SELECTED_TABLE: 'pos_selected_table',
  NOTIFICATIONS: 'pos_notifications',
};

export const POSProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Load state from localStorage or fallback to defaults
  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEYS.USER);
    return saved ? JSON.parse(saved) : MOCK_USERS[0]; // Default: Waiter Alex
  });

  const [tables, setTables] = useState<TableItem[]>(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEYS.TABLES);
    return saved ? JSON.parse(saved) : mockTables;
  });

  const [orders, setOrders] = useState<KitchenOrder[]>(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEYS.ORDERS);
    return saved ? JSON.parse(saved) : mockKitchenOrders;
  });

  const [selectedTable, setSelectedTableState] = useState<string>(() => {
    return localStorage.getItem(LOCAL_STORAGE_KEYS.SELECTED_TABLE) || 'T01';
  });

  const [cart, setCart] = useState<Record<string, CartItem[]>>(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEYS.CART);
    return saved ? JSON.parse(saved) : {};
  });

  const [notifications, setNotifications] = useState<NotificationItem[]>(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEYS.NOTIFICATIONS);
    return saved ? JSON.parse(saved) : [];
  });

  // Sync state to localStorage
  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEYS.USER, JSON.stringify(currentUser));
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEYS.TABLES, JSON.stringify(tables));
  }, [tables]);

  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEYS.ORDERS, JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEYS.CART, JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEYS.SELECTED_TABLE, selectedTable);
  }, [selectedTable]);

  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEYS.NOTIFICATIONS, JSON.stringify(notifications));
  }, [notifications]);

  // Listen for storage events for multi-tab synchronization
  useEffect(() => {
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === LOCAL_STORAGE_KEYS.ORDERS && e.newValue) {
        setOrders(JSON.parse(e.newValue));
      }
      if (e.key === LOCAL_STORAGE_KEYS.TABLES && e.newValue) {
        setTables(JSON.parse(e.newValue));
      }
      if (e.key === LOCAL_STORAGE_KEYS.NOTIFICATIONS && e.newValue) {
        setNotifications(JSON.parse(e.newValue));
      }
    };
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  const login = (user: User) => {
    setCurrentUser(user);
  };

  const logout = () => {
    setCurrentUser(null);
  };

  const switchRole = (role: UserRole) => {
    const targetUser = MOCK_USERS.find((u) => u.role === role) || {
      id: role === 'waiter' ? 'w1' : 'k1',
      name: role === 'waiter' ? 'Waiter Alex' : 'Chef Mario',
      role,
      badge: role === 'waiter' ? 'Waitstaff' : 'Kitchen Staff',
    };
    setCurrentUser(targetUser);
  };

  const setSelectedTable = (tableNumber: string) => {
    setSelectedTableState(tableNumber);
  };

  const assignTableToCustomer = (tableNumber: string) => {
    setSelectedTableState(tableNumber);
    setTables((prev) =>
      prev.map((tbl) => {
        if (tbl.tableNumber === tableNumber) {
          return {
            ...tbl,
            status: 'Occupied',
            assignedWaiter: currentUser?.name || 'Waiter Alex',
          };
        }
        return tbl;
      }),
    );
  };

  const addToCart = (tableNumber: string, item: MenuItem) => {
    setCart((prev) => {
      const tableCart = prev[tableNumber] || [];
      const existingIndex = tableCart.findIndex((i) => i.id === item.id);
      if (existingIndex > -1) {
        const updated = [...tableCart];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + 1,
        };
        return { ...prev, [tableNumber]: updated };
      } else {
        return {
          ...prev,
          [tableNumber]: [...tableCart, { ...item, quantity: 1 }],
        };
      }
    });
  };

  const updateCartQuantity = (tableNumber: string, itemId: number, delta: number) => {
    setCart((prev) => {
      const tableCart = prev[tableNumber] || [];
      const updated = tableCart
        .map((i) => (i.id === itemId ? { ...i, quantity: i.quantity + delta } : i))
        .filter((i) => i.quantity > 0);
      return { ...prev, [tableNumber]: updated };
    });
  };

  const updateCartNotes = (tableNumber: string, itemId: number, notes: string) => {
    setCart((prev) => {
      const tableCart = prev[tableNumber] || [];
      const updated = tableCart.map((i) => (i.id === itemId ? { ...i, notes } : i));
      return { ...prev, [tableNumber]: updated };
    });
  };

  const removeFromCart = (tableNumber: string, itemId: number) => {
    setCart((prev) => {
      const tableCart = prev[tableNumber] || [];
      return { ...prev, [tableNumber]: tableCart.filter((i) => i.id !== itemId) };
    });
  };

  const clearCart = (tableNumber: string) => {
    setCart((prev) => ({ ...prev, [tableNumber]: [] }));
  };

  const sendOrderToKitchen = (tableNumber: string, kitchenNotes?: string) => {
    const tableCart = cart[tableNumber] || [];
    if (tableCart.length === 0) return null;

    // Check if table has existing active/unpaid orders
    const existingOrders = orders.filter((o) => o.tableNumber === tableNumber && o.status !== 'Paid');
    const isAddOn = existingOrders.length > 0;

    const baseNum = 100 + orders.length + 1;
    const orderNum = isAddOn ? `ORD-${baseNum} (Add-on)` : `ORD-${baseNum}`;

    const newOrder: KitchenOrder = {
      id: `ord-${Date.now()}`,
      orderNumber: orderNum,
      tableNumber,
      waiterName: currentUser?.name || 'Waiter Alex',
      orderTime: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      createdAt: Date.now(),
      items: tableCart.map((item) => ({ ...item, isCooked: false })),
      status: 'Sent to Kitchen',
      kitchenNotes,
      isAddOn,
    };

    setOrders((prev) => [newOrder, ...prev]);

    // Update table status to Occupied and link order
    setTables((prev) =>
      prev.map((t) =>
        t.tableNumber === tableNumber
          ? { ...t, status: 'Occupied', currentOrderId: orderNum, assignedWaiter: currentUser?.name || 'Waiter Alex' }
          : t,
      ),
    );

    // Clear cart for this table
    clearCart(tableNumber);

    // Push notification for Kitchen
    const newNotification: NotificationItem = {
      id: `notif-${Date.now()}`,
      type: 'order_sent',
      message: isAddOn
        ? `⚡ ADD-ON ORDER ${orderNum} for Table ${tableNumber} sent by ${newOrder.waiterName}!`
        : `New Order ${orderNum} for Table ${tableNumber} sent by ${newOrder.waiterName}!`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      tableNumber,
      read: false,
    };
    setNotifications((prev) => [newNotification, ...prev]);

    return newOrder;
  };

  const updateOrderStatus = (orderId: string, newStatus: OrderStatusType) => {
    let updatedOrder: KitchenOrder | null = null;

    setOrders((prev) =>
      prev.map((ord) => {
        if (ord.id === orderId) {
          // If status changes to Cooked, mark all items as cooked if not already
          const updatedItems =
            newStatus === 'Cooked' ? ord.items.map((i) => ({ ...i, isCooked: true })) : ord.items;

          updatedOrder = { ...ord, status: newStatus, items: updatedItems };
          return updatedOrder;
        }
        return ord;
      }),
    );

    if (updatedOrder) {
      const ord = updatedOrder as KitchenOrder;

      // Notifications based on status
      let notifType: NotificationItem['type'] = 'cooking_started';
      let notifMsg = '';

      if (newStatus === 'Cooking in Process') {
        notifType = 'cooking_started';
        notifMsg = `Chef accepted Order ${ord.orderNumber} (Table ${ord.tableNumber}). Cooking in process!`;
      } else if (newStatus === 'Cooked') {
        notifType = 'order_cooked';
        notifMsg = `🔔 Order ${ord.orderNumber} for Table ${ord.tableNumber} IS COOKED & READY FOR PICKUP!`;
      } else if (newStatus === 'Served') {
        notifType = 'order_served';
        notifMsg = `Order ${ord.orderNumber} for Table ${ord.tableNumber} has been served to customer.`;
      }

      if (notifMsg) {
        const notif: NotificationItem = {
          id: `notif-${Date.now()}`,
          type: notifType,
          message: notifMsg,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          tableNumber: ord.tableNumber,
          read: false,
        };
        setNotifications((prev) => [notif, ...prev]);
      }
    }
  };

  const toggleItemCooked = (orderId: string, itemId: number) => {
    setOrders((prev) =>
      prev.map((ord) => {
        if (ord.id === orderId) {
          const updatedItems = ord.items.map((i) => (i.id === itemId ? { ...i, isCooked: !i.isCooked } : i));
          const allCooked = updatedItems.every((i) => i.isCooked);
          const nextStatus = allCooked ? 'Cooked' : ord.status === 'Sent to Kitchen' ? 'Cooking in Process' : ord.status;
          return { ...ord, items: updatedItems, status: nextStatus };
        }
        return ord;
      }),
    );
  };

  const resetTable = (tableNumber: string) => {
    setOrders((prev) =>
      prev.map((o) => (o.tableNumber === tableNumber && o.status !== 'Paid' ? { ...o, status: 'Paid' } : o)),
    );
    setTables((prev) =>
      prev.map((t) =>
        t.tableNumber === tableNumber ? { ...t, status: 'Available', currentOrderId: undefined, assignedWaiter: undefined } : t,
      ),
    );
  };

  const markTableCleaning = (tableNumber: string) => {
    setTables((prev) =>
      prev.map((t) =>
        t.tableNumber === tableNumber
          ? { ...t, status: 'Cleaning', currentOrderId: undefined, assignedWaiter: undefined }
          : t,
      ),
    );
    const notif: NotificationItem = {
      id: `notif-${Date.now()}`,
      type: 'order_served',
      message: `🧹 Table ${tableNumber} is marked for Cleaning & Sanitizing.`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      tableNumber,
      read: false,
    };
    setNotifications((prev) => [notif, ...prev]);
  };

  const markTableCleaned = (tableNumber: string) => {
    setTables((prev) =>
      prev.map((t) =>
        t.tableNumber === tableNumber
          ? { ...t, status: 'Available', currentOrderId: undefined, assignedWaiter: undefined }
          : t,
      ),
    );
    const notif: NotificationItem = {
      id: `notif-${Date.now()}`,
      type: 'order_served',
      message: `✨ Table ${tableNumber} has been sanitized & is now Available!`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      tableNumber,
      read: false,
    };
    setNotifications((prev) => [notif, ...prev]);
  };

  const setTableStatus = (tableNumber: string, status: TableItem['status']) => {
    setTables((prev) =>
      prev.map((t) => (t.tableNumber === tableNumber ? { ...t, status } : t)),
    );
  };

  const dismissNotification = (id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  return (
    <POSContext.Provider
      value={{
        currentUser,
        tables,
        orders,
        selectedTable,
        cart,
        notifications,
        login,
        logout,
        switchRole,
        setSelectedTable,
        assignTableToCustomer,
        addToCart,
        updateCartQuantity,
        updateCartNotes,
        removeFromCart,
        clearCart,
        sendOrderToKitchen,
        updateOrderStatus,
        toggleItemCooked,
        resetTable,
        markTableCleaning,
        markTableCleaned,
        setTableStatus,
        dismissNotification,
      }}
    >
      {children}
    </POSContext.Provider>
  );
};

export const usePOS = () => {
  const context = useContext(POSContext);
  if (!context) {
    throw new Error('usePOS must be used within a POSProvider');
  }
  return context;
};
