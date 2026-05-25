import { useMemo } from 'react'
import { AgGridReact } from 'ag-grid-react'
import { AllCommunityModule, ModuleRegistry } from 'ag-grid-community'
import 'ag-grid-community/styles/ag-grid.css'
import 'ag-grid-community/styles/ag-theme-quartz.css'
import {
  DepartmentCell,
  EmployeeCell,
  RatingCell,
  SkillsCell,
  StatusCell,
} from './GridCellRenderers'
import { currencyFormatter, dateFormatter } from '../utils/formatters'

ModuleRegistry.registerModules([AllCommunityModule])

function EmployeeGrid({ employees, quickFilterText, onGridReady }) {
  const columnDefs = useMemo(
    () => [
      {
        field: 'id',
        headerName: 'ID',
        width: 88,
        pinned: 'left',
        checkboxSelection: true,
        headerCheckboxSelection: true,
      },
      {
        headerName: 'Employee',
        pinned: 'left',
        minWidth: 220,
        valueGetter: ({ data }) => `${data.firstName} ${data.lastName}`,
        cellRenderer: EmployeeCell,
      },
      {
        field: 'department',
        minWidth: 150,
        filter: 'agSetColumnFilter',
        cellRenderer: DepartmentCell,
      },
      { field: 'position', minWidth: 210, filter: 'agTextColumnFilter' },
      {
        field: 'salary',
        type: 'rightAligned',
        minWidth: 135,
        valueFormatter: ({ value }) => currencyFormatter.format(value),
      },
      {
        field: 'performanceRating',
        headerName: 'Rating',
        type: 'rightAligned',
        minWidth: 120,
        cellRenderer: RatingCell,
      },
      {
        field: 'projectsCompleted',
        headerName: 'Projects',
        type: 'rightAligned',
        minWidth: 120,
      },
      {
        field: 'isActive',
        headerName: 'Status',
        minWidth: 120,
        cellRenderer: StatusCell,
      },
      {
        field: 'skills',
        minWidth: 280,
        valueFormatter: ({ value }) => value.join(', '),
        cellRenderer: SkillsCell,
      },
      { field: 'manager', minWidth: 170, valueFormatter: ({ value }) => value || 'Executive' },
      { field: 'location', minWidth: 140, filter: 'agSetColumnFilter' },
      {
        field: 'hireDate',
        headerName: 'Hired',
        minWidth: 145,
        valueFormatter: ({ value }) => dateFormatter.format(new Date(`${value}T00:00:00`)),
      },
      { field: 'age', type: 'rightAligned', width: 105 },
    ],
    [],
  )

  const defaultColDef = useMemo(
    () => ({
      sortable: true,
      filter: true,
      floatingFilter: true,
      resizable: true,
      editable: true,
    }),
    [],
  )

  return (
    <div className="ag-theme-quartz h-[620px] min-h-[520px] overflow-hidden rounded-b-lg border border-slate-200 bg-white shadow-[0_18px_42px_rgba(31,50,78,0.10)] lg:h-[min(66vh,760px)]">
      <AgGridReact
        rowData={employees}
        columnDefs={columnDefs}
        defaultColDef={defaultColDef}
        quickFilterText={quickFilterText}
        rowSelection="multiple"
        pagination
        paginationPageSize={10}
        paginationPageSizeSelector={[10, 20, 50]}
        animateRows
        suppressCellFocus={false}
        onGridReady={({ api }) => onGridReady(api)}
      />
    </div>
  )
}

export default EmployeeGrid
