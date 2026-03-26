import type { Recordable } from '@vben/types';

import { requestClient } from '#/api/request';

export namespace SystemDictApi {
  export interface SystemDict {
    [key: string]: any;
    id: string;
    did: number;
    pid: number;
    type: string;
    typeName: string;
    value?: string;
    label: string;
    icon?: string;
    description?: string;
    orderNo: number;
    createdAt?: string;
    updatedAt?: string;
  }
}

/**
 * 获取字典列表数据
 */
async function getDictList(params: Recordable<any>) {
  return requestClient.get<Array<SystemDictApi.SystemDict>>('/dicts', {
    params,
  });
}

/**
 * 创建字典
 * @param data 字典数据
 */
async function createDict(data: Omit<SystemDictApi.SystemDict, 'id'>) {
  return requestClient.post('/dicts', data);
}

/**
 * 更新字典
 *
 * @param id 字典 ID
 * @param data 字典数据
 */
async function updateDict(
  id: string,
  data: Omit<SystemDictApi.SystemDict, 'id'>,
) {
  return requestClient.put(`/dicts/${id}`, data);
}

/**
 * 删除字典
 * @param id 字典 ID
 */
async function deleteDict(id: string) {
  return requestClient.delete(`/dicts/${id}`);
}

/**
 * 获得所有的字典类型，便于下拉赋值
 */
async function getDictTypes() {
  return requestClient.get<Array<SystemDictApi.SystemDict>>(
    '/dicts/getDictTypes',
  );
}
/**
 * 根据类型获取字典列表
 */
async function getDictByType(params: Recordable<any>) {
  return requestClient.get<Array<SystemDictApi.SystemDict>>(
    '/dicts/getDictByType',
    {
      params,
    },
  );
}

export {
  createDict,
  deleteDict,
  getDictByType,
  getDictList,
  getDictTypes,
  updateDict,
};
