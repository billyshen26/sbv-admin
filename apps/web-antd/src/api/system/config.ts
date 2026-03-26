import type { Recordable } from '@vben/types';

import { requestClient } from '#/api/request';

export namespace SystemConfigApi {
  /** 系统配置 */
  export interface SystemConfig {
    /** ID */
    id: number;
    /** 机构外键 */
    did: number;
    /** 配置标识 */
    symbol: string;
    /** 配置值 */
    value?: string;
    /** 配置名 */
    name: string;
    /** 描述 */
    description?: string;
    /** 排序 */
    orderNo: number;
    /** 创建时间 */
    createdAt?: string;
    /** 修改时间 */
    updatedAt?: string;
  }
}

/**
 * 获取配置列表
 */
export async function getConfigList(params: Recordable<any>) {
  return requestClient.get<Array<SystemConfigApi.SystemConfig>>('/configs', {
    params,
  });
}

/**
 * 创建配置
 */
export async function createConfig(data: any) {
  return requestClient.post('/configs', data);
}

/**
 * 更新配置
 */
export async function updateConfig(id: number, data: any) {
  return requestClient.put(`/configs/${id}`, data);
}

/**
 * 删除配置
 */
export async function deleteConfig(id: number) {
  return requestClient.delete(`/configs/${id}`);
}
