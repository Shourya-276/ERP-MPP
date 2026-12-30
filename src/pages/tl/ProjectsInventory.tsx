import TlCostSheetModal from '@/features/tl/components/inventory/TlCostSheetModal';
import TlLayout from '@/features/tl/components/TlLayout';
import TlAvailableUnitsModal from '@/features/tl/components/inventory/TlAvailableUnitsModal';
import TlCarInventorySection from '@/features/tl/components/inventory/TlCarInventorySection';
import TlCommentsModal from '@/features/tl/components/inventory/TlCommentsModal';
import TlCustomerDetailsModal from '@/features/tl/components/inventory/TlCustomerDetailsModal';
import TlDynamicPricingSection from '@/features/tl/components/inventory/TlDynamicPricingSection';
import TlInventoryAccordion from '@/features/tl/components/inventory/TlInventoryAccordion';
import TlInventoryHeaderSection from '@/features/tl/components/inventory/TlInventoryHeaderSection';
import TlLedgerDetailsModal from '@/features/tl/components/inventory/TlLedgerDetailsModal';
import TlLedgerNotesModal from '@/features/tl/components/inventory/TlLedgerNotesModal';
import TlPaymentReceiptsModal from '@/features/tl/components/inventory/TlPaymentReceiptsModal';
import TlSearchInventorySection from '@/features/tl/components/inventory/TlSearchInventorySection';
import TlUnitInventorySection from '@/features/tl/components/inventory/TlUnitInventorySection';
import { useTlInventory } from '@/features/tl/hooks/useTlInventory';

const TlProjectsInventoryPage = () => {
  const state = useTlInventory();
  const isOpen = (id: 'dynamic-pricing' | 'search-result' | 'unit-inventory' | 'car-inventory') =>
    state.openAccordions.includes(id);

  return (
    <TlLayout
      activeNav="projects"
      searchQuery={state.headerSearch}
      onSearchChange={state.setHeaderSearch}
    >
      <div className="space-y-4">
        <div className="flex items-center gap-1.5 text-xs font-medium text-gray-400">
          <span>Projects</span>
          <span>&gt;</span>
          <span className="text-[#1E142D] font-bold">Inventory</span>
        </div>

        <TlInventoryHeaderSection
          projectContext={state.projectContext}
          onSelectProjectIndex={state.setProjectIndex}
          onOpenSummary={() => state.setIsSummaryModalOpen(true)}
        />

        <div className="space-y-3">
          <TlInventoryAccordion
            title="Dynamic Pricing"
            isOpen={isOpen('dynamic-pricing')}
            onToggle={() => state.toggleAccordion('dynamic-pricing')}
          >
            <TlDynamicPricingSection
              selectedWings={state.selectedWings}
              selectedFlats={state.selectedFlats}
              selectedAreas={state.selectedAreas}
              onToggleWing={state.toggleWing}
              onToggleFlat={state.toggleFlat}
              onToggleArea={state.toggleArea}
              onReset={state.resetDynamicSearch}
              stats={state.dynamicPricingStats}
            />
          </TlInventoryAccordion>

          <TlInventoryAccordion
            title="Search Inventory Result (Unsold/Blocked)"
            isOpen={isOpen('search-result')}
            onToggle={() => state.toggleAccordion('search-result')}
          >
            <TlSearchInventorySection
              floorFilter={state.floorFilter}
              onFloorChange={state.setFloorFilter}
              bhkFilter={state.bhkFilter}
              onBhkChange={state.setBhkFilter}
              areaFilter={state.areaFilter}
              onAreaChange={state.setAreaFilter}
              onReset={state.resetInventorySearch}
              rows={state.filteredSearchRows}
              visibleColumns={state.visibleSearchCols}
              onChangeVisibleColumns={state.setVisibleSearchCols}
              onExportCsv={state.exportSearchCsv}
            />
          </TlInventoryAccordion>

          <TlInventoryAccordion
            title="Unit Inventory"
            isOpen={isOpen('unit-inventory')}
            onToggle={() => state.toggleAccordion('unit-inventory')}
          >
            <TlUnitInventorySection
              activeWing={state.activeWing}
              onSelectWing={state.setActiveWing}
              units={state.wingUnits}
              searchQuery={state.unitSearch}
              onSearchChange={state.setUnitSearch}
              selectedBhk={state.selectedBhkFilters}
              onChangeBhk={state.setSelectedBhkFilters}
              selectedStatus={state.selectedStatusFilters}
              onChangeStatus={state.setSelectedStatusFilters}
              legendFilter={state.legendFilter}
              onToggleLegendFilter={state.setLegendFilter}
              onSelectUnit={state.setSelectedUnit}
            />
          </TlInventoryAccordion>

          <TlInventoryAccordion
            title="Car Inventory"
            isOpen={isOpen('car-inventory')}
            onToggle={() => state.toggleAccordion('car-inventory')}
          >
            <TlCarInventorySection
              activeFilter={state.parkingFilter}
              onChangeFilter={state.setParkingFilter}
              premiumSlots={state.filteredParking.premium}
              regularSlots={state.filteredParking.regular}
            />
          </TlInventoryAccordion>
        </div>
      </div>

      <TlAvailableUnitsModal
        isOpen={state.isSummaryModalOpen}
        onClose={() => state.setIsSummaryModalOpen(false)}
        projectTitle={state.projectContext.projectName}
      />

      <TlCustomerDetailsModal
        unit={state.selectedUnit}
        onClose={() => state.setSelectedUnit(null)}
        onOpenCostSheet={() => state.setIsCostSheetOpen(true)}
        onOpenLedger={() => state.setIsLedgerOpen(true)}
        onOpenComments={() => state.setIsCommentsOpen(true)}
        onOpenReceipts={() => state.setIsReceiptsOpen(true)}
      />

      <TlPaymentReceiptsModal
        isOpen={state.isReceiptsOpen}
        onClose={() => state.setIsReceiptsOpen(false)}
        unit={state.selectedUnit}
      />

      <TlLedgerDetailsModal
        isOpen={state.isLedgerOpen}
        onClose={() => state.setIsLedgerOpen(false)}
        unit={state.selectedUnit}
        activeTab={state.ledgerTab}
        onChangeTab={state.setLedgerTab}
        visibleColumns={state.visibleLedgerCols}
        onChangeVisibleColumns={state.setVisibleLedgerCols}
        onExportCsv={state.exportLedgerCsv}
        onOpenNote={state.setActiveNoteRow}
      />

      <TlLedgerNotesModal
        row={state.activeNoteRow}
        onClose={() => state.setActiveNoteRow(null)}
      />

      <TlCommentsModal
        isOpen={state.isCommentsOpen}
        onClose={() => state.setIsCommentsOpen(false)}
        unit={state.selectedUnit}
        comments={state.comments}
        onAddComment={state.addComment}
        onDeleteComment={state.deleteComment}
      />

      <TlCostSheetModal
        isOpen={state.isCostSheetOpen}
        onClose={() => state.setIsCostSheetOpen(false)}
        lead={
          state.selectedUnit
            ? {
                id: state.selectedUnit.unitNo,
                name: state.selectedUnit.ownerName ?? state.selectedUnit.unitNo,
                client: state.selectedUnit.ownerName ?? state.selectedUnit.unitNo,
              }
            : null
        }
      />
    </TlLayout>
  );
};

export default TlProjectsInventoryPage;
