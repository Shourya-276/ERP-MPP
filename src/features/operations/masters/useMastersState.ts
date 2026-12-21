import { useState } from 'react';
import { toast } from 'sonner';
import {
  INITIAL_AMENITIES,
  INITIAL_CONSTRUCTION_STATUSES,
  INITIAL_DOCUMENT_TEMPLATES,
  INITIAL_LOCATION_HIERARCHY,
  INITIAL_PARKING_CATEGORIES,
  INITIAL_PARKING_TYPES,
  INITIAL_ROLE_PERMISSIONS,
  INITIAL_TOWER_NAMING,
  INITIAL_UNIT_CONFIGURATIONS,
  INITIAL_VIEW_TYPES,
} from './mastersSampleData';
import type {
  CustomMasterSection,
  DocumentTemplateItem,
  LocationHierarchyState,
  MasterConfigItem,
  MasterLabelItem,
  PermissionKey,
  RolePermissionItem,
  TowerNamingConfig,
} from './mastersTypes';
import {
  removeMasterItem,
  toggleConfigItem,
  toggleRolePermissionFlag,
  upsertLabelItem,
} from './mastersUtils';
import { getDialogMeta, type NameDialogTarget } from './mastersDialogMeta';

/** Encapsulates local preview state and CRUD handlers for the Masters page. */
export function useMastersState() {
  const [unitConfigs, setUnitConfigs] = useState<MasterConfigItem[]>(
    INITIAL_UNIT_CONFIGURATIONS
  );
  const [parkingCategories, setParkingCategories] = useState<MasterLabelItem[]>(
    INITIAL_PARKING_CATEGORIES
  );
  const [parkingTypes, setParkingTypes] = useState<MasterLabelItem[]>(
    INITIAL_PARKING_TYPES
  );
  const [locationHierarchy, setLocationHierarchy] =
    useState<LocationHierarchyState>(INITIAL_LOCATION_HIERARCHY);
  const [amenities, setAmenities] =
    useState<MasterConfigItem[]>(INITIAL_AMENITIES);
  const [viewTypes, setViewTypes] =
    useState<MasterLabelItem[]>(INITIAL_VIEW_TYPES);
  const [constructionStatuses, setConstructionStatuses] = useState<
    MasterLabelItem[]
  >(INITIAL_CONSTRUCTION_STATUSES);
  const [towerNaming, setTowerNaming] =
    useState<TowerNamingConfig>(INITIAL_TOWER_NAMING);
  const [documentTemplates, setDocumentTemplates] = useState<
    DocumentTemplateItem[]
  >(INITIAL_DOCUMENT_TEMPLATES);
  const [roles, setRoles] = useState<RolePermissionItem[]>(
    INITIAL_ROLE_PERMISSIONS
  );
  const [customSections, setCustomSections] = useState<CustomMasterSection[]>(
    []
  );
  const [nameDialogTarget, setNameDialogTarget] =
    useState<NameDialogTarget | null>(null);
  const [isAddSectionOpen, setIsAddSectionOpen] = useState(false);

  const handleSubmitNameDialog = (value: string) => {
    if (!nameDialogTarget) return;

    switch (nameDialogTarget.kind) {
      case 'unit':
        setUnitConfigs((prev) =>
          upsertLabelItem(
            prev,
            value,
            nameDialogTarget.editItem?.id,
            () => ({ enabled: true })
          )
        );
        break;
      case 'parkingCategory':
        setParkingCategories((prev) =>
          upsertLabelItem(prev, value, nameDialogTarget.editItem?.id)
        );
        break;
      case 'parkingType':
        setParkingTypes((prev) =>
          upsertLabelItem(prev, value, nameDialogTarget.editItem?.id)
        );
        break;
      case 'amenity':
        setAmenities((prev) =>
          upsertLabelItem(
            prev,
            value,
            nameDialogTarget.editItem?.id,
            () => ({ enabled: true })
          )
        );
        break;
      case 'viewType':
        setViewTypes((prev) =>
          upsertLabelItem(prev, value, nameDialogTarget.editItem?.id)
        );
        break;
      case 'constructionStatus':
        setConstructionStatuses((prev) =>
          upsertLabelItem(prev, value, nameDialogTarget.editItem?.id)
        );
        break;
      case 'role':
        if (nameDialogTarget.editRole) {
          const editId = nameDialogTarget.editRole.id;
          setRoles((prev) =>
            prev.map((role) =>
              role.id === editId ? { ...role, roleName: value } : role
            )
          );
        } else {
          setRoles((prev) => [
            ...prev,
            {
              id: `role-${Date.now()}`,
              roleName: value,
              permissions: { read: false, write: false, approve: false },
            },
          ]);
        }
        break;
      case 'customItem':
        setCustomSections((prev) =>
          prev.map((section) =>
            section.id === nameDialogTarget.sectionId
              ? {
                  ...section,
                  items: upsertLabelItem(
                    section.items,
                    value,
                    nameDialogTarget.editItem?.id,
                    () => ({ enabled: true })
                  ),
                }
              : section
          )
        );
        break;
    }
  };

  return {
    unitConfigs,
    parkingCategories,
    parkingTypes,
    locationHierarchy,
    setLocationHierarchy,
    amenities,
    viewTypes,
    constructionStatuses,
    towerNaming,
    setTowerNaming,
    documentTemplates,
    roles,
    customSections,
    nameDialogTarget,
    setNameDialogTarget,
    dialogMeta: getDialogMeta(nameDialogTarget),
    isAddSectionOpen,
    setIsAddSectionOpen,
    handleSubmitNameDialog,
    toggleUnitConfig: (id: string) =>
      setUnitConfigs((prev) => toggleConfigItem(prev, id)),
    deleteUnitConfig: (id: string) =>
      setUnitConfigs((prev) => removeMasterItem(prev, id)),
    deleteParkingCategory: (id: string) =>
      setParkingCategories((prev) => removeMasterItem(prev, id)),
    deleteParkingType: (id: string) =>
      setParkingTypes((prev) => removeMasterItem(prev, id)),
    toggleAmenity: (id: string) =>
      setAmenities((prev) => toggleConfigItem(prev, id)),
    deleteAmenity: (id: string) =>
      setAmenities((prev) => removeMasterItem(prev, id)),
    deleteViewType: (id: string) =>
      setViewTypes((prev) => removeMasterItem(prev, id)),
    toggleTemplateExpiry: (id: string) =>
      setDocumentTemplates((prev) =>
        prev.map((tpl) =>
          tpl.id === id ? { ...tpl, expiryTracking: !tpl.expiryTracking } : tpl
        )
      ),
    toggleTemplateMandatory: (id: string) =>
      setDocumentTemplates((prev) =>
        prev.map((tpl) =>
          tpl.id === id ? { ...tpl, mandatory: !tpl.mandatory } : tpl
        )
      ),
    selectTemplateFile: (id: string, fileName: string) => {
      setDocumentTemplates((prev) =>
        prev.map((tpl) =>
          tpl.id === id ? { ...tpl, templateFileName: fileName } : tpl
        )
      );
      toast.info(
        `Preview only — selected template "${fileName}" locally; changes were not saved.`
      );
    },
    toggleRolePermission: (roleId: string, permission: PermissionKey) =>
      setRoles((prev) => toggleRolePermissionFlag(prev, roleId, permission)),
    toggleCustomSectionItem: (sectionId: string, itemId: string) =>
      setCustomSections((prev) =>
        prev.map((sec) =>
          sec.id === sectionId
            ? { ...sec, items: toggleConfigItem(sec.items, itemId) }
            : sec
        )
      ),
    deleteCustomSectionItem: (sectionId: string, itemId: string) =>
      setCustomSections((prev) =>
        prev.map((sec) =>
          sec.id === sectionId
            ? { ...sec, items: removeMasterItem(sec.items, itemId) }
            : sec
        )
      ),
    deleteCustomSection: (sectionId: string) =>
      setCustomSections((prev) => removeMasterItem(prev, sectionId)),
    addCustomSection: (section: CustomMasterSection) => {
      setCustomSections((prev) => [...prev, section]);
      toast.info(
        `Preview only — added section "${section.title}" locally; changes were not saved.`
      );
    },
  };
}
