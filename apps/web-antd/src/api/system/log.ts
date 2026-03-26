import type { Recordable } from '@vben/types';

import { requestClient } from '#/api/request';

export namespace SystemLogApi {
  /** 系统日志 */
  export interface SysLog {
    /** ID */
    id: number;
    /** 机构外键 */
    did: number;
    /** 操作用户id */
    uid: number;
    /** 用户名 */
    username?: string;
    /** 日志等级:1为行为日志,2为错误日志 */
    level: number;
    /** 操作描述 */
    description?: string;
    /** 请求参数 */
    reqParam?: string;
    /** 耗时 */
    takeUpTime?: number;
    /** 操作方法 */
    method?: string;
    /** 请求url */
    uri?: string;
    /** 请求IP */
    ip?: string;
    /** 请求地址 */
    address?: string;
    /** 版本号 */
    version?: string;
    /** 创建时间 */
    createdAt?: string;
    /** 修改时间 */
    updatedAt?: string;
  }
}

/**
 * 获取日志列表
 */
export async function getLogList(params: Recordable<any>) {
  return requestClient.get<Array<SystemLogApi.SysLog>>('/logs', {
    params,
  });
}

/**
 * 删除日志
 */
export async function deleteLog(id: number) {
  return requestClient.delete(`/logs/${id}`);
}
