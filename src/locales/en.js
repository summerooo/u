export default {
  header: {
    title: 'Unmanned System',
    login: 'Admin Login',
    lang: '中文',
    logo: 'Unmanned Management System'
  },
  home: {
    nav: {
      login: 'Login / Register'
    },
    hero: {
      title_part1: 'Unmanned System',
      title_part2: 'At Your Fingertips',
      title_part3: '',
      subtitle: 'Intelligent management for simpler and more efficient space operations.',
      start: 'Login Now',
      more: 'Learn More'
    },
    ecosystem: {
      title: 'Complete Ecosystem',
      subtitle: 'Integrated software and hardware solution',
      features: {
        map: {
          title: 'Find Shops',
          desc: 'Nearby shops at a glance'
        },
        nearby: {
          title: 'Quick Booking',
          desc: 'Pick a time and book instantly'
        },
        refresh: {
          title: 'Self Service',
          desc: 'Open doors and control power via phone'
        }
      }
    },
    roles: {
      title: 'Multiple Roles',
      subtitle: 'Meeting everyone\'s management and usage needs',
      merchant: {
        title: 'Merchant',
        tag: 'Manager',
        desc: 'Easily manage multiple venues',
        features: ['One-click shop creation', 'Remote device control', 'Real-time data monitoring']
      },
      user: {
        title: 'User',
        tag: 'User',
        desc: 'Conveniently enjoy various services',
        features: ['Flexible booking', 'Instant access, self-service', 'Secure private space']
      },
      cleaner: {
        title: 'Cleaner',
        tag: 'Maintainer',
        desc: 'Efficiently complete cleaning tasks',
        features: ['Smart task assignment', 'Exclusive time permissions', 'Easy access management']
      }
    }
  },

  // admin panel translations
  login: {
    title: 'Admin Login',
    phone: 'Phone Number',
    password: 'Password',
    captcha: 'Captcha',
    submit: 'Login',
    success: 'Login Successful',
    rule: {
      phone: 'Please input phone number',
      password: 'Please input password',
      captcha: 'Please input captcha'
    }
  },
  common: {
    cancel: 'Cancel',
    confirm: 'Confirm'
  },
  admin: {
    dashboard: 'Dashboard',
    users: 'User Management',
    shops: 'Shop Management',
    orders: 'Order Management',
    logout: 'Logout',
    welcome: 'Welcome',
    tab: {
      dashboard: 'Dashboard Overview',
      users: 'User Management',
      shops: 'Shop Management',
      orders: 'Order History'
    },
    dashboard_stats: {
      users: 'Total Users',
      users_desc: 'Total registered users',
      shops: 'Total Shops',
      shops_desc: 'Active unmanned shops',
      orders: 'Total Orders',
      orders_desc: 'Processed orders'
    },
    recent_orders: 'Recent Orders',
    columns: {
      orderNo: 'Order No',
      duration: 'Duration (min)',
      status: 'Status',
      createdAt: 'Created At',
      shopName: 'Shop Name',
      address: 'Address',
      amount: 'Amount (CNY)',
      userId: 'User ID',
      manage: 'Manage',
      registeredAt: 'Registered At'
    },

    dialog: {
      title: 'Edit User',
      username: 'Username',
      phone: 'Phone',
      roles: 'Roles'
    },
    role: {
      consumer: 'Consumer',
      merchant: 'Merchant',
      admin: 'Admin'
    },
    updateSuccess: 'Update Success',
    updateFailed: 'Update Failed'
  },
  order: {
    status: {
      pending: 'Pending',
      processing: 'Processing',
      early_end: 'Early End',
      auto_end: 'Auto End',
      cancelled: 'Cancelled',
      no_show: 'No Show',
      exception: 'Exception',
      refunded: 'Refunded'
    }
  },
  shop: {
    status: {
      open: 'Open',
      pending: 'Pending'
    }
  }
}
