export const ORDER_STATUS = {
  pending: { label: 'Pending', color: 'text-warning bg-warning/10' },
  confirmed: { label: 'Confirmed', color: 'text-info bg-info/10' },
  processing: { label: 'Processing', color: 'text-info bg-info/10' },
  shipped: { label: 'Shipped', color: 'text-accent bg-accent/10' },
  delivered: { label: 'Delivered', color: 'text-success bg-success/10' },
  cancelled: { label: 'Cancelled', color: 'text-danger bg-danger/10' },
  refunded: { label: 'Refunded', color: 'text-muted bg-surface-3' },
}

export const PAYMENT_STATUS = {
  pending: { label: 'Pending', color: 'text-warning bg-warning/10' },
  submitted: { label: 'Submitted', color: 'text-info bg-info/10' },
  verified: { label: 'Verified', color: 'text-success bg-success/10' },
  rejected: { label: 'Rejected', color: 'text-danger bg-danger/10' },
}

export const PAYMENT_METHOD = {
  cod: 'Cash on Delivery',
  bkash: 'bKash',
  nagad: 'Nagad',
}

export const STAFF_ROLES = {
  superadmin: { label: 'Super Admin', color: 'text-accent bg-accent/10' },
  manager: { label: 'Manager', color: 'text-info bg-info/10' },
  staff: { label: 'Staff', color: 'text-muted bg-surface-3' },
}

export const ACCOUNT_TYPES = ['asset', 'liability', 'equity', 'revenue', 'expense']

export const NAV_ITEMS = [
  { path: '/', label: 'Dashboard', icon: 'grid' },
  { path: '/orders', label: 'Active Orders', icon: 'package' },
  { path: '/orders/all', label: 'All Orders', icon: 'list' },
  { path: '/orders/create', label: 'Create Order', icon: 'plus-circle' },
  { path: '/inventory', label: 'Inventory', icon: 'box' },
  { path: '/customers', label: 'Customers', icon: 'users' },
  { path: '/finance', label: 'Finance', icon: 'credit-card' },
  { path: '/accounting', label: 'Accounting', icon: 'book-open' },
  { path: '/reports', label: 'Reports', icon: 'bar-chart-2' },
  { path: '/staff', label: 'Staff', icon: 'user-check' },
]