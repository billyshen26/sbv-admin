import type { VbenFormSchema } from '#/adapter/form';
import type { OnActionClickFn, VxeTableGridOptions } from '#/adapter/vxe-table';
import type { SystemLogApi } from '#/api/system/log';

// 已移除 useFormSchema 函数，因为日志模块不需要表单编辑功能
import { $t } from '#/locales';

export function useGridFormSchema(): VbenFormSchema[] {
  return [
    {
      component: 'Input',
      fieldName: 'username',
      label: $t('log.username'),
    },
    {
      component: 'Select',
      componentProps: {
        options: [
          { label: $t('log.levelBehavior'), value: 1 },
          { label: $t('log.levelError'), value: 2 },
        ],
        placeholder: $t('log.level'),
      },
      fieldName: 'level',
      label: $t('log.level'),
    },
    {
      component: 'RangePicker',
      componentProps: {
        class: 'w-full',
        placeholder: [$t('common.startTime'), $t('common.endTime')],
        showTime: true,
      },
      fieldName: 'createdAt',
      label: $t('log.createTime'),
    },
  ];
}

export function useColumns<T = SystemLogApi.SysLog>(
  _onActionClick: OnActionClickFn<T>,
): VxeTableGridOptions['columns'] {
  return [
    {
      field: 'id',
      title: $t('log.id'),
      width: 100,
    },
    {
      field: 'did',
      title: $t('log.did'),
      width: 100,
    },
    {
      field: 'uid',
      title: $t('log.uid'),
      width: 100,
    },
    {
      field: 'username',
      title: $t('log.username'),
      width: 120,
    },
    {
      field: 'level',
      title: $t('log.level'),
      width: 120,
      formatter: ({ cellValue }) => {
        return cellValue === 1 ? $t('log.levelBehavior') : $t('log.levelError');
      },
    },
    {
      field: 'description',
      title: $t('log.description'),
      width: 150,
    },
    {
      field: 'method',
      title: $t('log.method'),
      width: 120,
    },
    {
      field: 'uri',
      title: $t('log.uri'),
      width: 200,
    },
    {
      field: 'ip',
      title: $t('log.ip'),
      width: 150,
    },
    {
      field: 'takeUpTime',
      title: $t('log.takeUpTime'),
      width: 100,
    },
    {
      field: 'createdAt',
      title: $t('log.createTime'),
      minWidth: 200,
    },
  ];
}
