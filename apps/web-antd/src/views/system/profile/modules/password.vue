<script lang="ts" setup>
import { ref } from 'vue';

import { useUserStore } from '@vben/stores';

import { message } from 'ant-design-vue';

import { useVbenForm } from '#/adapter/form';
import { requestClient } from '#/api/request';
import { $t } from '#/locales';

const userStore = useUserStore();
const loading = ref(false);

// 定义表单结构
const [Form, formApi] = useVbenForm({
  schema: [
    {
      component: 'InputPassword',
      fieldName: 'oldPassword',
      label: $t('profile.oldPassword'),
      rules: 'required',
    },
    {
      component: 'InputPassword',
      fieldName: 'newPassword',
      label: $t('profile.newPassword'),
      rules: 'required',
    },
    {
      component: 'InputPassword',
      fieldName: 'confirmPassword',
      label: $t('profile.confirmPassword'),
      rules: 'required',
    },
  ],
  showDefaultActions: false,
});

// 验证两次输入的密码是否一致
const validatePasswords = (formData: any) => {
  if (formData.newPassword !== formData.confirmPassword) {
    message.error($t('profile.passwordNotMatch'));
    return false;
  }
  return true;
};

// 提交修改密码
const handleSubmit = async () => {
  try {
    const { valid } = await formApi.validate();
    if (!valid) return;

    const formData = await formApi.getValues();

    // 验证两次输入的密码是否一致
    if (!validatePasswords(formData)) return;

    loading.value = true;

    // 调用修改密码接口
    const response = await requestClient.post('/users/changePassword', {
      id: userStore.userInfo?.userId,
      passwordOld: formData.oldPassword,
      passwordNew: formData.newPassword,
    });

    if (response) {
      message.success($t('profile.passwordUpdateSuccess'));
      formApi.resetForm();
    }
  } catch (error: any) {
    message.error(error.message || $t('profile.passwordUpdateFailed'));
  } finally {
    loading.value = false;
  }
};
</script>

<template>
  <div>
    <Form />
    <div class="flex justify-end">
      <a-button :loading="loading" type="primary" @click="handleSubmit">
        {{ $t('profile.updatePassword') }}
      </a-button>
    </div>
  </div>
</template>
