import type { RouteRecordRaw } from 'vue-router';

import { $t } from '#/locales';

const routes: RouteRecordRaw[] = [
  {
    meta: {
      icon: 'mdi:account-cog',
      order: 100,
      title: $t('system.title'),
    },
    name: 'SystemManagement',
    path: '/system',
    children: [
      {
        name: 'Profile',
        path: '/system/profile',
        component: () => import('#/views/system/profile/index.vue'),
        meta: {
          icon: 'mdi:account',
          title: $t('profile.personalCenter'),
        },
      },
    ],
  },
];

export default routes;
