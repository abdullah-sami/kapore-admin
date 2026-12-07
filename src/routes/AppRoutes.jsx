import { Routes, Route, Navigate } from 'react-router-dom'
import ProtectedRoute from './ProtectedRoute.jsx'
import AppLayout from '../components/layout/AppLayout.jsx'

import LoginPage from '../pages/auth/Login.jsx'
import DashboardPage from '../pages/dashboard/Dashboard.jsx'
import ActiveOrdersPage from '../pages/orders/ActiveOrders.jsx'
import AllOrdersPage from '../pages/orders/AllOrders.jsx'
import OrderDetailPage from '../pages/orders/OrderDetail.jsx'
import CreateOrderPage from '../pages/orders/CreateOrder.jsx'
import InventoryPage from '../pages/inventory/Inventory.jsx'
import ProductDetailPage from '../pages/inventory/ProductDetail.jsx'
import CategoriesPage from '../pages/inventory/Categories.jsx'
import CustomersPage from '../pages/customers/Customers.jsx'
import CustomerDetailPage from '../pages/customers/CustomerDetail.jsx'
import FinancePage from '../pages/finance/Finance.jsx'
import AccountingPage from '../pages/accounting/Accounting.jsx'
import JournalEntriesPage from '../pages/accounting/JournalEntries.jsx'
import JournalEntryDetailPage from '../pages/accounting/JournalEntryDetail.jsx'
import ChartOfAccountsPage from '../pages/accounting/ChartOfAccounts.jsx'
import ReportsPage from '../pages/reports/Reports.jsx'
import BalanceSheetPage from '../pages/reports/BalanceSheet.jsx'
import ProfitLossPage from '../pages/reports/ProfitLoss.jsx'
import TrialBalancePage from '../pages/reports/TrialBalance.jsx'
import StaffPage from '../pages/staff/Staff.jsx'
import StaffDetailPage from '../pages/staff/StaffDetail.jsx'

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />

      <Route element={<ProtectedRoute />}>
        <Route element={<AppLayout />}>
          <Route index element={<DashboardPage />} />

          {/* Orders */}
          <Route path="orders">
            <Route index element={<ActiveOrdersPage />} />
            <Route path="all" element={<AllOrdersPage />} />
            <Route path="create" element={<CreateOrderPage />} />
            <Route path=":id" element={<OrderDetailPage />} />
          </Route>

          {/* Inventory */}
          <Route path="inventory">
            <Route index element={<InventoryPage />} />
            <Route path="categories" element={<CategoriesPage />} />
            <Route path=":slug" element={<ProductDetailPage />} />
          </Route>

          {/* Customers */}
          <Route path="customers">
            <Route index element={<CustomersPage />} />
            <Route path=":id" element={<CustomerDetailPage />} />
          </Route>

          {/* Finance */}
          <Route path="finance" element={<FinancePage />} />

          {/* Accounting */}
          <Route path="accounting">
            <Route index element={<AccountingPage />} />
            <Route path="journal" element={<JournalEntriesPage />} />
            <Route path="journal/:id" element={<JournalEntryDetailPage />} />
            <Route path="accounts" element={<ChartOfAccountsPage />} />
          </Route>

          {/* Reports */}
          <Route path="reports">
            <Route index element={<ReportsPage />} />
            <Route path="balance-sheet" element={<BalanceSheetPage />} />
            <Route path="profit-loss" element={<ProfitLossPage />} />
            <Route path="trial-balance" element={<TrialBalancePage />} />
          </Route>

          {/* Staff — superadmin + manager only */}
          <Route element={<ProtectedRoute allowedRoles={['superadmin', 'manager']} />}>
            <Route path="staff">
              <Route index element={<StaffPage />} />
              <Route path=":id" element={<StaffDetailPage />} />
            </Route>
          </Route>
        </Route>
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}