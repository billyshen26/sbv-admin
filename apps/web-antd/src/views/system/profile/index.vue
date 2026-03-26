<script lang="ts" setup>
import { ref } from 'vue';

import { Page } from '@vben/common-ui';
import { useUserStore } from '@vben/stores';

import { Avatar, Card, Tabs } from 'ant-design-vue';

import { $t } from '#/locales';

import UpdateAvatar from './modules/avatar.vue';
import ProfileInfo from './modules/info.vue';
import ChangePassword from './modules/password.vue';

const userStore = useUserStore();
const activeTab = ref('info');

const userInfo = ref({
  username: userStore.userInfo?.username || '',
  nickname: userStore.userInfo?.realName || '',
  avatar: userStore.userInfo?.avatar || '',
  email: userStore.userInfo?.email || '',
  phone: userStore.userInfo?.phone || '',
});
</script>

<template>
  <Page :title="$t('profile.title')" auto-content-height>
    <div class="flex flex-col items-center pb-6">
      <Avatar :size="120" :src="userInfo.avatar" class="mb-4" />
      <h2 class="text-xl font-medium">{{ userInfo.nickname }}</h2>
      <p class="text-gray-500">{{ userInfo.username }}</p>
    </div>

    <Card :bordered="false">
      <Tabs v-model:active-key="activeTab">
        <Tabs.TabPane key="info" :tab="$t('profile.basicInfo')">
          <ProfileInfo v-model:user-info="userInfo" />
        </Tabs.TabPane>
        <Tabs.TabPane key="avatar" :tab="$t('profile.updateAvatar')">
          <UpdateAvatar v-model:avatar="userInfo.avatar" />
        </Tabs.TabPane>
        <Tabs.TabPane key="password" :tab="$t('profile.changePassword')">
          <ChangePassword />
        </Tabs.TabPane>
      </Tabs>
    </Card>
  </Page>
</template>

<style scoped>
:deep(.ant-tabs-top > .ant-tabs-nav) {
  margin-bottom: 24px;
}
</style>
