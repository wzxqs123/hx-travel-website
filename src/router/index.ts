import { createRouter, createWebHashHistory } from 'vue-router'
import { manageRouter } from './manage'

const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    {
      path: '/',
      component: () => import('@/components/layout/index.vue'),
      children: [
        {
          path: '',
          name: 'Index',
          component: () => import('@/views/index/index.vue'),
          meta: { title: '首页', navIsOpacity: false, keepAlive: true, initNoBackTop: true },
        },
        {
          path: 'hotel',
          meta: { title: '酒店' },
          children: [
            // {
            //   path: 'hotel-list',
            //   name: 'HotelList',
            //   component: () => import('@/views/hotel-list/index.vue'),
            //   meta: { title: '酒店列表', navIsOpacity: false, keepAlive: true, initNoBackTop: true },
            // },
            {
              path: 'hotel-detail',
              name: 'HotelDetail',
              component: () => import('@/views/hotel-detail/index.vue'),
              meta: { title: '酒店详情', navIsOpacity: true },
            },
          ],
        },
        {
          path: 'personal-center',
          component: () => import('@/components/layout/management.vue'),
          children: manageRouter,
        },
      ],
    },
    {
      path: '/privacy-policy',
      name: 'PrivacyPolicy',
      component: () => import('@/views/privacy-policy/index.vue'),
      meta: { title: '隐私条款' },
    },
    {
      path: '/service-agreement',
      name: 'ServiceAgreement',
      component: () => import('@/views/service-agreement/index.vue'),
      meta: { title: '服务条款' },
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'NotFound',
      redirect: () => {
        return {
          path: '/',
        }
      },
    },
  ],
})

router.onError((error, to, from) => {
  // vue-router 在跳路由加载对应页面js文件失败时，错误信息是 Loading .. failed
  const pattern = /(Loading .*)|(TypeError: Failed)/g
  if (pattern.test(error)) {
    window.location.reload()
  }
})

// 全局前置守卫
// router.beforeEach((to, from, next) => {
//   //判断是否需要鉴权
//   if (to.meta.isAuth) {
//     // 验证用户权限
//     if (localStorage.getItem('token')) {
//       next() // 放行
//     } else {
//       alert('对不起，你没有权限访问该页面')
//       next('/login') // 重定向到登录页面
//     }
//   } else {
//     next() // 不需要鉴权，直接放行
//   }
// })
export default router
