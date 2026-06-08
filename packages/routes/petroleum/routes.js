export const petroleumRoutes = {
  login: '/login',
  home: '/',
  forgotPassword: '/forgotPassword',
  profileView: '/profile',
  editProfile: '/editProfile',

  otp: '/otpVerification',
  otpSplash: '/otpSplash',
  resetPassword: '/resetPassword',

  onboarding: '/onboarding',

  // Company
  company: '/company',

  // Contract
  contract: '/contract',
  addContract: '/add/contract',
  viewContract: '/contract/:contract_id',

  // Admin user
  adminUser: '/adminUser',
  addAdminUser: '/add/adminUser',
  editAdminUser: '/edit/adminUser/:admin_user_id',

  // Location
  location: '/location',

  // Location manager user
  locationManagerUser: '/locationManagerUser',
  addLocationManagerUser: '/add/locationManagerUser',
  editLocationManagerUser:
    '/edit/locationManagerUser/:location_manager_user_id',

  // Branch
  branch: '/branch',

  // Branch manager user
  branchManagerUser: '/branchManagerUser',
  addBranchManagerUser: '/add/branchManagerUser',
  editBranchManagerUser: '/edit/branchManagerUser/:branch_manager_user_id',

  // Employee user
  employeeUser: '/employeeUser',
  addEmployeeUser: '/add/employeeUser',
  editEmployeeUser: '/edit/employeeUser/:employee_user_id',

  // Pump
  pump: '/pump',

  // Price
  price: '/price',
  // Price audit
  priceAudit: '/priceAudit/:location_id',

  // Worksheet
  worksheet: '/worksheet',
  addWorksheet: '/add/worksheet',
  viewWorksheet: '/worksheet/:worksheet_id',

  // Attendance
  attendance: '/attendance',
  employeeAttendance: '/attendance/:employee_id',

  // Notification
  notification: '/notification',

  // Fuel stock
  fuelStock: '/fuelStock',

  // Fuel stock history
  fuelStockHistory: '/fuelStockHistory/:branch_id',

  // Credit customer
  creditCustomer: '/creditCustomer',
  addCreditCustomer: '/add/creditCustomer',
  editCreditCustomer: '/edit/creditCustomer/:credit_customer_id',

  // Credit transaction
  creditTransaction: '/creditCustomer/:credit_customer_id/creditTransaction',
  addCreditTransaction:
    '/creditCustomer/:credit_customer_id/add/creditTransaction',
  editCreditTransaction:
    '/creditCustomer/:credit_customer_id/edit/creditTransaction/:credit_transaction_id',
};
