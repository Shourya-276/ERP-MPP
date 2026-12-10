import { Plus } from 'lucide-react';
import OperationsLayout from '../components/OperationsLayout';
import { useMastersState } from './useMastersState';
import UnitConfigurationsCard from './components/UnitConfigurationsCard';
import ParkingConfigurationCard from './components/ParkingConfigurationCard';
import LocationHierarchyCard from './components/LocationHierarchyCard';
import AmenitiesMasterCard from './components/AmenitiesMasterCard';
import ProjectAttributesCard from './components/ProjectAttributesCard';
import DocumentTemplatesCard from './components/DocumentTemplatesCard';
import RolesPermissionsCard from './components/RolesPermissionsCard';
import CustomMasterSectionCard from './components/CustomMasterSectionCard';
import InlineNameModal from './components/InlineNameModal';
import AddSectionModal from './components/AddSectionModal';

const MastersPage = () => {
  const state = useMastersState();

  return (
    <OperationsLayout>
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-xl font-extrabold text-[#1a1a1a]">
              Masters Sheets
            </h1>
            <p className="text-xs text-gray-500 mt-0.5">
              Manage predefined system configurations and reusable data.
            </p>
          </div>

          <button
            type="button"
            onClick={() => state.setIsAddSectionOpen(true)}
            className="assign_master_btn inline-flex items-center gap-1.5 h-9 px-4 rounded-lg bg-[#60337C ] hover:bg-[#60337C] text-white text-xs font-semibold transition-colors"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add New Section</span>
          </button>
        </div>

        <UnitConfigurationsCard
          items={state.unitConfigs}
          onAddClick={() => state.setNameDialogTarget({ kind: 'unit' })}
          onEditClick={(item) =>
            state.setNameDialogTarget({ kind: 'unit', editItem: item })
          }
          onToggleItem={state.toggleUnitConfig}
          onDeleteItem={state.deleteUnitConfig}
        />

        <ParkingConfigurationCard
          categories={state.parkingCategories}
          parkingTypes={state.parkingTypes}
          onAddCategory={() =>
            state.setNameDialogTarget({ kind: 'parkingCategory' })
          }
          onEditCategory={(item) =>
            state.setNameDialogTarget({
              kind: 'parkingCategory',
              editItem: item,
            })
          }
          onDeleteCategory={state.deleteParkingCategory}
          onAddParkingType={() =>
            state.setNameDialogTarget({ kind: 'parkingType' })
          }
          onEditParkingType={(item) =>
            state.setNameDialogTarget({ kind: 'parkingType', editItem: item })
          }
          onDeleteParkingType={state.deleteParkingType}
        />

        <LocationHierarchyCard
          hierarchy={state.locationHierarchy}
          onChangeHierarchy={state.setLocationHierarchy}
        />

        <AmenitiesMasterCard
          amenities={state.amenities}
          onAddClick={() => state.setNameDialogTarget({ kind: 'amenity' })}
          onEditClick={(item) =>
            state.setNameDialogTarget({ kind: 'amenity', editItem: item })
          }
          onToggleItem={state.toggleAmenity}
          onDeleteItem={state.deleteAmenity}
        />

        <ProjectAttributesCard
          viewTypes={state.viewTypes}
          constructionStatuses={state.constructionStatuses}
          towerNaming={state.towerNaming}
          onAddViewType={() => state.setNameDialogTarget({ kind: 'viewType' })}
          onEditViewType={(item) =>
            state.setNameDialogTarget({ kind: 'viewType', editItem: item })
          }
          onDeleteViewType={state.deleteViewType}
          onAddStatus={() =>
            state.setNameDialogTarget({ kind: 'constructionStatus' })
          }
          onEditStatus={(item) =>
            state.setNameDialogTarget({
              kind: 'constructionStatus',
              editItem: item,
            })
          }
          onChangeTowerNaming={state.setTowerNaming}
        />

        <DocumentTemplatesCard
          templates={state.documentTemplates}
          onToggleExpiryTracking={state.toggleTemplateExpiry}
          onToggleMandatory={state.toggleTemplateMandatory}
          onSelectTemplateFile={state.selectTemplateFile}
        />

        <RolesPermissionsCard
          roles={state.roles}
          onAddRole={() => state.setNameDialogTarget({ kind: 'role' })}
          onEditRole={(role) =>
            state.setNameDialogTarget({ kind: 'role', editRole: role })
          }
          onTogglePermission={state.toggleRolePermission}
        />

        {state.customSections.map((section) => (
          <CustomMasterSectionCard
            key={section.id}
            section={section}
            onAddItem={(sectionId) =>
              state.setNameDialogTarget({ kind: 'customItem', sectionId })
            }
            onEditItem={(sectionId, item) =>
              state.setNameDialogTarget({
                kind: 'customItem',
                sectionId,
                editItem: item,
              })
            }
            onToggleItem={state.toggleCustomSectionItem}
            onDeleteItem={state.deleteCustomSectionItem}
            onDeleteSection={state.deleteCustomSection}
          />
        ))}
      </div>

      <InlineNameModal
        open={Boolean(state.nameDialogTarget)}
        title={state.dialogMeta.title}
        fieldLabel={state.dialogMeta.fieldLabel}
        placeholder={state.dialogMeta.placeholder}
        initialValue={state.dialogMeta.initialValue}
        onClose={() => state.setNameDialogTarget(null)}
        onSubmit={state.handleSubmitNameDialog}
      />

      <AddSectionModal
        open={state.isAddSectionOpen}
        onClose={() => state.setIsAddSectionOpen(false)}
        onSaveSection={state.addCustomSection}
      />
    </OperationsLayout>
  );
};

export default MastersPage;
