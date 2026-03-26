<script lang="ts" setup>
import { ref } from 'vue';

import { useUserStore } from '@vben/stores';

import { Avatar, message, Upload } from 'ant-design-vue';

import { requestClient } from '#/api/request';
import { $t } from '#/locales';

const props = defineProps({
  avatar: {
    type: String,
    default: '',
  },
});

const emit = defineEmits(['update:avatar']);

const userStore = useUserStore();
const loading = ref(false);
const previewImage = ref(props.avatar);

// 上传头像前的处理
const beforeUpload = (file: File) => {
  const isJpgOrPng = file.type === 'image/jpeg' || file.type === 'image/png';
  if (!isJpgOrPng) {
    message.error($t('profile.avatarFormatTips'));
  }
  const isLt2M = file.size / 1024 / 1024 < 2;
  if (!isLt2M) {
    message.error($t('profile.avatarSizeTips'));
  }
  return isJpgOrPng && isLt2M;
};

// 自定义上传请求
const customRequest = async (options: any) => {
  const { file, onSuccess, onError, onProgress } = options;

  const formData = new FormData();
  formData.append('file', file);

  loading.value = true;

  try {
    // 这里应该调用实际的上传接口
    // 由于没有具体的上传接口文档，暂时使用模拟方式
    const response = await requestClient.post('/upload', formData, {
      onUploadProgress: (progressEvent) => {
        if (progressEvent.total) {
          const percentCompleted = Math.round(
            (progressEvent.loaded * 100) / progressEvent.total,
          );
          onProgress({ percent: percentCompleted });
        }
      },
    });

    // 假设返回的数据结构包含 avatar 字段
    if (response.data) {
      const avatarUrl = response.data.url || URL.createObjectURL(file);
      previewImage.value = avatarUrl;
      emit('update:avatar', avatarUrl);

      // 更新用户存储中的头像
      userStore.setUserInfo({
        avatar: avatarUrl,
        realName: userStore.userInfo?.realName || '',
        roles: userStore.userInfo?.roles,
        userId: userStore.userInfo?.userId || '',
        username: userStore.userInfo?.username || '',
      });

      onSuccess(response.data);
      message.success($t('profile.avatarUpdateSuccess'));
    }
  } catch (error) {
    onError(error);
    message.error($t('profile.avatarUpdateFailed'));
  } finally {
    loading.value = false;
  }
};

// 处理预览图片变化
const handlePreviewChange = (info: any) => {
  if (info.file.status === 'done') {
    previewImage.value = info.file.response?.url || previewImage.value;
  }
};
</script>

<template>
  <div class="flex flex-col items-center">
    <Avatar :size="120" :src="previewImage" class="mb-6" />

    <Upload
      :before-upload="beforeUpload"
      :custom-request="customRequest"
      :max-count="1"
      :show-upload-list="false"
      @change="handlePreviewChange"
    >
      <a-button :loading="loading">
        <Upload class="mr-2" />
        {{ $t('profile.uploadAvatar') }}
      </a-button>
    </Upload>

    <div class="mt-4 text-sm text-gray-500">
      {{ $t('profile.avatarTips') }}
    </div>
  </div>
</template>
