import type { VbenFormSchema } from '#/adapter/form';
import type { OnActionClickFn, VxeTableGridOptions } from '#/adapter/vxe-table';
import type { SystemUserApi } from '#/api/system/user';

import { getDeptList } from '#/api/system/dept';
import { getRoleList } from '#/api/system/role';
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
      fieldName: 'username',
      label: $t('user.username'),
      rules: 'required',
    },
    {
      component: 'Input',
      fieldName: 'nickname',
      label: $t('user.nickname'),
      rules: 'required',
    },
    {
      component: 'InputPassword',
      componentProps: {
        placeholder: '请输入密码',
      },
      fieldName: 'password',
      label: $t('user.password'),
    },
    {
      component: 'RadioGroup',
      componentProps: {
        buttonStyle: 'solid',
        options: [
          { label: $t('common.enabled'), value: true },
          { label: $t('common.disabled'), value: false },
        ],
        optionType: 'button',
      },
      defaultValue: 1,
      fieldName: 'activated',
      label: $t('user.status'),
    },
    {
      component: 'ApiSelect',
      componentProps: {
        api: getRoleList,
        labelField: 'nameZh',
        resultField: 'records',
        valueField: 'id',
        mode: 'multiple',
        class: 'w-full',
      },
      fieldName: 'roleIds',
      label: $t('system.role.name'),
    },
    {
      component: 'ApiSelect',
      componentProps: {
        api: getDeptList,
        labelField: 'name',
        valueField: 'id',
        mode: 'multiple',
        class: 'w-full',
      },
      fieldName: 'deptIds',
      label: $t('system.dept.name'),
    },
    {
      component: 'Textarea',
      fieldName: 'remark',
      label: $t('user.remark'),
    },
  ];
}

export function useGridFormSchema(): VbenFormSchema[] {
  return [
    {
      component: 'Input',
      fieldName: 'username',
      label: $t('user.username'),
    },
    {
      component: 'Input',
      fieldName: 'nickname',
      label: $t('user.nickname'),
    },
    {
      component: 'Select',
      componentProps: {
        allowClear: true,
        options: [
          { label: $t('common.enabled'), value: 1 },
          { label: $t('common.disabled'), value: 0 },
        ],
      },
      fieldName: 'activated',
      label: $t('user.status'),
    },
  ];
}

export function useColumns<T = SystemUserApi.SystemUser>(
  onActionClick: OnActionClickFn<T>,
  onStatusChange?: (newStatus: any, row: T) => PromiseLike<boolean | undefined>,
): VxeTableGridOptions['columns'] {
  return [
    {
      field: 'username',
      title: $t('user.username'),
      width: 150,
    },
    {
      field: 'nickname',
      title: $t('user.nickname'),
      width: 150,
    },
    {
      field: 'id',
      title: $t('user.id'),
      width: 200,
    },
    {
      cellRender: {
        attrs: { beforeChange: onStatusChange },
        name: onStatusChange ? 'CellSwitch' : 'CellTag',
        options: [
          { color: 'success', label: $t('common.enabled'), value: true },
          { color: 'error', label: $t('common.disabled'), value: false },
        ],
      },
      field: 'activated',
      title: $t('user.status'),
      width: 100,
    },
    {
      field: 'roles',
      title: $t('system.role.name'),
      minWidth: 100,
      slots: { default: 'roles' },
    },
    {
      field: 'depts',
      title: $t('system.dept.name'),
      width: 100,
      slots: { default: 'depts' },
    },
    {
      field: 'createdAt',
      title: $t('user.createTime'),
      width: 200,
    },
    {
      align: 'center',
      cellRender: {
        attrs: {
          nameField: 'username',
          nameTitle: $t('user.username'),
          onClick: onActionClick,
        },
        name: 'CellOperation',
      },
      field: 'operation',
      fixed: 'right',
      title: $t('user.operation'),
      width: 130,
    },
  ];
}
