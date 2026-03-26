import type { VbenFormSchema } from '#/adapter/form';
import type { OnActionClickFn, VxeTableGridOptions } from '#/adapter/vxe-table';
import type { SystemDictApi } from '#/api/system/dict';

import { getDictByType, getDictTypes } from '#/api/system/dict';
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
      component: 'ApiSelect',
      componentProps: {
        api: getDictTypes,
        labelField: 'typeName',
        valueField: 'type',
        class: 'w-full',
      },
      fieldName: 'type',
      label: $t('dict.type'),
    },
    {
      component: 'ApiSelect',
      componentProps: {
        api: getDictByType,
        labelField: 'label',
        valueField: 'id',
        class: 'w-full',
      },
      dependencies: {
        componentProps: (values) => ({ params: { type: values.type } }),
        triggerFields: ['type'],
      },
      fieldName: 'pid',
      defaultValue: 0,
      label: $t('dict.pid'),
    },
    {
      component: 'Input',
      fieldName: 'value',
      label: '字典值',
    },
    {
      component: 'Input',
      fieldName: 'label',
      label: '字典名',
      rules: 'required',
    },
    {
      component: 'IconPicker',
      fieldName: 'icon',
      label: '图标',
    },
    {
      component: 'Input',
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
      component: 'ApiSelect',
      componentProps: {
        api: getDictTypes,
        labelField: 'typeName',
        valueField: 'type',
        class: 'w-full',
      },
      fieldName: 'type',
      label: $t('dict.type'),
    },
    {
      component: 'Input',
      fieldName: 'label',
      label: '字典名',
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

export function useColumns<T = SystemDictApi.SystemDict>(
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
      field: 'pid',
      title: '父级ID',
      width: 100,
    },
    {
      field: 'type',
      title: '字典类型',
      width: 150,
    },
    {
      field: 'typeName',
      title: '字典类型名',
      width: 150,
    },
    {
      field: 'label',
      title: '字典名',
      width: 150,
    },
    {
      field: 'value',
      title: '字典值',
      width: 150,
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
      align: 'center',
      cellRender: {
        attrs: {
          nameField: 'label',
          nameTitle: '字典名',
          onClick: onActionClick,
        },
        name: 'CellOperation',
      },
      field: 'operation',
      fixed: 'right',
      title: $t('system.dict.operation'),
      width: 130,
    },
  ];
}
