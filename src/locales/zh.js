export default {
  header: {
    title: '无人系统',
    login: '管理员登录',
    lang: 'English',
    logo: '无人管理系统'
  },
  home: {
    nav: {
      login: '登录 / 注册'
    },
    hero: {
      title_part1: '无人系统',
      title_part2: '触手可及',
      title_part3: '',
      subtitle: '智能化管理，让空间运营更简单高效。',
      start: '立即登录',
      more: '了解更多'
    },
    ecosystem: {
      title: '完整生态',
      subtitle: '软硬件一体化解决方案',
      features: {
        map: {
          title: '地图找店',
          desc: '附近门店位置一目了然'
        },
        nearby: {
          title: '快速预定',
          desc: '选择心仪时段，即时下单'
        },
        refresh: {
          title: '自助控制',
          desc: '手机一键开门，控制电源'
        }
      }
    },
    roles: {
      title: '适用多种角色',
      subtitle: '满足不同人群的管理与使用需求',
      merchant: {
        title: '商家',
        tag: '管理者',
        desc: '轻松管理多个场所',
        features: ['一键开店，快速入驻', '远程设备控制', '实时数据监控']
      },
      user: {
        title: '用户',
        tag: '使用者',
        desc: '便捷享受各类服务',
        features: ['灵活分时预订', '到店即用，自助服务', '安全私密空间']
      },
      cleaner: {
        title: '保洁',
        tag: '维护者',
        desc: '高效完成清洁任务',
        features: ['智能任务分配', '专属时段权限', '便捷进出管理']
      }
    }
  },


  // admin panel translations
  login: {
    title: '管理员登录',
    phone: '手机号',
    password: '密码',
    captcha: '验证码',
    submit: '登录',
    success: '登录成功',
    rule: {
      phone: '请输入手机号',
      password: '请输入密码',
      captcha: '请输入验证码'
    }
  },
  common: {
    cancel: '取消',
    confirm: '确认'
  },
  admin: {
    dashboard: '仪表盘',
    users: '用户管理',
    shops: '店铺管理',
    orders: '订单管理',
    logout: '退出登录',
    welcome: '欢迎',
    tab: {
      dashboard: '仪表盘概览',
      users: '用户管理',
      shops: '店铺管理',
      orders: '订单历史'
    },
    dashboard_stats: {
      users: '用户总数',
      users_desc: '总注册用户',
      shops: '店铺总数',
      shops_desc: '活跃无人店铺',
      orders: '订单总数',
      orders_desc: '已处理订单'
    },
    recent_orders: '最近订单',
    columns: {
      orderNo: '订单号',
      duration: '时长 (分)',
      status: '状态',
      createdAt: '创建时间',
      shopName: '店铺名称',
      address: '地址',
      amount: '金额 (¥)',
      userId: '用户ID',
      manage: '管理',
      registeredAt: '注册时间'
    },

    dialog: {
      title: '编辑用户',
      username: '用户名',
      phone: '手机号',
      roles: '角色'
    },
    role: {
      consumer: '普通用户',
      merchant: '商家',
      admin: '管理员'
    },
    updateSuccess: '更新成功',
    updateFailed: '更新失败'
  },
  order: {
    status: {
      pending: '待支付',
      processing: '进行中',
      early_end: '提前结束',
      auto_end: '自动结束',
      cancelled: '已取消',
      no_show: '爽约',
      exception: '异常',
      refunded: '已退款'
    }
  },
  shop: {
    status: {
      open: '营业中',
      pending: '审核中'
    }
  }
}
