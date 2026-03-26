import type { VbenFormSchema } from '#/adapter/form';
import type { OnActionClickFn, VxeTableGridOptions } from '#/adapter/vxe-table';
import type { SystemConfigApi } from '#/api/system/config';

import { $t } from '#/locales';

export function useFormSchema(): VbenFormSchema[] {
  return [
    {
      fieldName: 'id',
      label: 'ID',
      component: 'InputNumber',
      disabled: true,
    },
    {
      component: 'Input',
      fieldName: 'symbol',
      label: '配置标识',
      rules: 'required',
    },
    {
      component: 'Input',
      fieldName: 'name',
      label: '配置名',
      rules: 'required',
    },
    {
      component: 'Input',
      componentProps: {
        type: 'textarea',
      },
      fieldName: 'value',
      label: '配置值',
    },
    {
      component: 'Input',
      componentProps: {
        type: 'textarea',
      },
      fieldName: 'description',
      label: '描述',
    },
    {
      component: 'InputNumber',
      componentProps: {
        placeholder: '请输入排序号',
      },
      fieldName: 'orderNo',
      label: '排序',
    },
  ];
}

export function useGridFormSchema(): VbenFormSchema[] {
  return [
    {
      component: 'Input',
      fieldName: 'name',
      label: '配置名',
    },
    {
      component: 'RangePicker',
      componentProps: {
        class: 'w-full',
        placeholder: ['开始时间', '结束时间'],
        showTime: true,
      },
      fieldName: 'createdAt',
      label: '创建时间',
    },
  ];
}

export function useColumns<T = SystemConfigApi.SystemConfig>(
  onActionClick: OnActionClickFn<T>,
): VxeTableGridOptions['columns'] {
  return [
    {
      field: 'id',
      title: 'ID',
      width: 100,
    },
    {
      field: 'did',
      title: '机构ID',
      width: 100,
    },
    {
      field: 'symbol',
      title: '配置标识',
      width: 150,
    },
    {
      field: 'name',
      title: '配置名',
      width: 150,
    },
    {
      field: 'value',
      title: '配置值',
      width: 200,
    },
    {
      field: 'orderNo',
      title: '排序',
      width: 100,
    },
    {
      field: 'createdAt',
      title: '创建时间',
      minWidth: 200,
    },
    {
      field: 'updatedAt',
      title: '修改时间',
      minWidth: 200,
    },
    {
      align: 'center',
      cellRender: {
        attrs: {
          nameField: 'name',
          nameTitle: '配置名',
          onClick: onActionClick,
        },
        name: 'CellOperation',
      },
      field: 'operation',
      fixed: 'right',
      title: $t('common.operation'),
      width: 130,
    },
  ];
}
