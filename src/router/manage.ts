/**
 * 个人中心路由
 */
export const manageRouter = [
  {
    path: 'base-info',
    name: 'BaseInfo',
    component: () => import('@/views/management/personal-center/base-info.vue'),
    meta: {
      title: '基础信息',
      icon: 'https://hx-mp-res.hitrips.cn/b2b-official-website/base-info-icon.png',
      iconSelect: 'https://hx-mp-res.hitrips.cn/b2b-official-website/base-info-select-icon.png',
    },
  },
]
