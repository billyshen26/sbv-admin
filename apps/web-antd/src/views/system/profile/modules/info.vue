<script lang="ts" setup>
import { ref, watch } from 'vue';

import { useUserStore } from '@vben/stores';

import { message } from 'ant-design-vue';

import { useVbenForm } from '#/adapter/form';
import { $t } from '#/locales';

const props = defineProps({
  userInfo: {
    type: Object,
    required: true,
  },
});
const emit = defineEmits(['update:userInfo']);

const userStore = useUserStore();

// 表单字段
const formFields = ref({
  username: props.userInfo.username || '',
  nickname: props.userInfo.nickname || '',
  email: props.userInfo.email || '',
  phone: props.userInfo.phone || '',
});

// 监听父组件传入的用户信息变化
watch(
  () => props.userInfo,
  (newVal) => {
    formFields.value = {
      username: newVal.username || '',
      nickname: newVal.nickname || '',
      email: newVal.email || '',
      phone: newVal.phone || '',
    };
  },
  { deep: true },
);

// 定义表单结构
const [Form, formApi] = useVbenForm({
  handleValuesChange: (values) => {
    emit('update:userInfo', { ...props.userInfo, ...values });
  },
  schema: [
    {
      component: 'Input',
      fieldName: 'username',
      label: $t('user.username'),
      disabled: true,
    },
    {
      component: 'Input',
      fieldName: 'nickname',
      label: $t('user.nickname'),
      rules: 'required',
    },
    {
      component: 'Input',
      fieldName: 'email',
      label: $t('profile.email'),
    },
    {
      component: 'Input',
      fieldName: 'phone',
      label: $t('profile.phone'),
    },
  ],
  showDefaultActions: false,
});

// 初始化表单值
formApi.setValues(formFields.value);

// 保存用户信息
const handleSave = async () => {
  try {
    const { valid } = await formApi.validate();
    if (!valid) return;

    const values = await formApi.getValues();
    // 这里应该调用更新用户信息的API
    // 暂时用模拟方式更新用户信息
    userStore.setUserInfo({
      ...userStore.userInfo,
      realName: values.nickname,
      email: values.email,
      phone: values.phone,
      avatar: userStore.userInfo?.avatar || '',
      userId: userStore.userInfo?.userId || '',
      username: userStore.userInfo?.username || '',
    });

    message.success($t('ui.actionMessage.updateSuccess'));
  } catch {
    message.error($t('ui.actionMessage.updateFailed'));
  }
};
</script>

<template>
  <div>
    <Form />
    <div class="flex justify-end">
      <a-button type="primary" @click="handleSave">
        {{ $t('common.save') }}
      </a-button>
    </div>
  </div>
</template>
