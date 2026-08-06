import { Navigate, Route, Routes } from 'react-router-dom';
import { POSProvider } from './modules/pos/shared/POSContext';
import { Navbar } from './modules/pos/shared/Navbar';
import { ROUTES } from './modules/pos/shared/constants';
import { LoginPage } from './modules/pos/auth/LoginPage';
import { TablePage } from './modules/pos/table-management/TablePage';
import { MenuPage } from './modules/pos/menu/MenuPage';
import { CartPage } from './modules/pos/cart/CartPage';
import { KitchenDashboard } from './modules/pos/kitchen/KitchenDashboard';
import { WaiterOrdersPage } from './modules/pos/orders/WaiterOrdersPage';
import { BillPage } from './modules/pos/billing/BillPage';
import { PaymentPage } from './modules/pos/billing/PaymentPage';
import { ReceiptPage } from './modules/pos/billing/ReceiptPage';

const App = () => {
  return (
    <POSProvider>
      <div className="min-h-screen bg-slate-950 font-sans text-slate-100 selection:bg-amber-500 selection:text-slate-950">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Navigate to={ROUTES.tableManagement} replace />} />
            <Route path={ROUTES.login} element={<LoginPage />} />
            <Route path={ROUTES.tableManagement} element={<TablePage />} />
            <Route path={ROUTES.menu} element={<MenuPage />} />
            <Route path={ROUTES.cart} element={<CartPage />} />
            <Route path={ROUTES.kitchen} element={<KitchenDashboard />} />
            <Route path={ROUTES.waiterOrders} element={<WaiterOrdersPage />} />
            <Route path={ROUTES.billing} element={<BillPage />} />
            <Route path={ROUTES.payment} element={<PaymentPage />} />
            <Route path={ROUTES.receipt} element={<ReceiptPage />} />
            <Route path="*" element={<Navigate to={ROUTES.tableManagement} replace />} />
          </Routes>
        </main>
      </div>
    </POSProvider>
  );
};

export default App;
