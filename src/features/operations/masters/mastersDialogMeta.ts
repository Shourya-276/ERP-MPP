import type {
  MasterConfigItem,
  MasterLabelItem,
  RolePermissionItem,
} from './mastersTypes';

export type NameDialogTarget =
  | { kind: 'unit'; editItem?: MasterConfigItem }
  | { kind: 'parkingCategory'; editItem?: MasterLabelItem }
  | { kind: 'parkingType'; editItem?: MasterLabelItem }
  | { kind: 'amenity'; editItem?: MasterConfigItem }
  | { kind: 'viewType'; editItem?: MasterLabelItem }
  | { kind: 'constructionStatus'; editItem?: MasterLabelItem }
  | { kind: 'role'; editRole?: RolePermissionItem }
  | { kind: 'customItem'; sectionId: string; editItem?: MasterConfigItem };

export interface DialogMeta {
  title: string;
  fieldLabel: string;
  placeholder: string;
  initialValue: string;
}

export function getDialogMeta(target: NameDialogTarget | null): DialogMeta {
  if (!target) {
    return { title: '', fieldLabel: '', placeholder: '', initialValue: '' };
  }

  switch (target.kind) {
    case 'unit':
      return {
        title: target.editItem ? 'Edit Configuration' : 'Add New Configuration',
        fieldLabel: 'Configuration Name',
        placeholder: 'ex. 4 BHK',
        initialValue: target.editItem?.label ?? '',
      };
    case 'parkingCategory':
      return {
        title: target.editItem ? 'Edit Parking Category' : 'Add Parking Category',
        fieldLabel: 'Category Name',
        placeholder: 'ex. VIP',
        initialValue: target.editItem?.label ?? '',
      };
    case 'parkingType':
      return {
        title: target.editItem ? 'Edit Parking Type' : 'Add Parking Type',
        fieldLabel: 'Parking Type Name',
        placeholder: 'ex. Mechanical',
        initialValue: target.editItem?.label ?? '',
      };
    case 'amenity':
      return {
        title: target.editItem ? 'Edit Amenity' : 'Add New Amenity',
        fieldLabel: 'Amenity Name',
        placeholder: 'ex. EV Charging Station',
        initialValue: target.editItem?.label ?? '',
      };
    case 'viewType':
      return {
        title: target.editItem ? 'Edit View Type' : 'Add View Type',
        fieldLabel: 'View Type',
        placeholder: 'ex. Lake View',
        initialValue: target.editItem?.label ?? '',
      };
    case 'constructionStatus':
      return {
        title: target.editItem
          ? 'Edit Construction Status'
          : 'Add Construction Status',
        fieldLabel: 'Status Name',
        placeholder: 'ex. Excavation',
        initialValue: target.editItem?.label ?? '',
      };
    case 'role':
      return {
        title: target.editRole ? 'Edit Role' : 'Add New Role',
        fieldLabel: 'Role Name',
        placeholder: 'ex. CRM Manager',
        initialValue: target.editRole?.roleName ?? '',
      };
    case 'customItem':
      return {
        title: target.editItem ? 'Edit Item' : 'Add Item',
        fieldLabel: 'Item Name',
        placeholder: 'Enter name',
        initialValue: target.editItem?.label ?? '',
      };
  }
}
