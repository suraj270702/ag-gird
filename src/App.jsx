import { useCallback, useMemo, useState } from 'react'
import './App.css'
import DashboardHeader from './components/DashboardHeader'
import DashboardToolbar from './components/DashboardToolbar'
import EmployeeGrid from './components/EmployeeGrid'
import MetricsGrid from './components/MetricsGrid'
import { employees } from './data/employees'

function App() {
  const [quickFilterText, setQuickFilterText] = useState('')
  const [departmentFilter, setDepartmentFilter] = useState('All')
  const [statusFilter, setStatusFilter] = useState('All')
  const [gridApi, setGridApi] = useState(null)

  const departments = useMemo(
    () => ['All', ...new Set(employees.map((employee) => employee.department))],
    [],
  )

  const filteredEmployees = useMemo(() => {
    return employees.filter((employee) => {
      const matchesDepartment =
        departmentFilter === 'All' || employee.department === departmentFilter
      const matchesStatus =
        statusFilter === 'All' ||
        (statusFilter === 'Active' ? employee.isActive : !employee.isActive)

      return matchesDepartment && matchesStatus
    })
  }, [departmentFilter, statusFilter])

  const metrics = useMemo(() => {
    const activeCount = filteredEmployees.filter((employee) => employee.isActive).length
    const salaryTotal = filteredEmployees.reduce((total, employee) => total + employee.salary, 0)
    const ratingTotal = filteredEmployees.reduce(
      (total, employee) => total + employee.performanceRating,
      0,
    )
    const projectTotal = filteredEmployees.reduce(
      (total, employee) => total + employee.projectsCompleted,
      0,
    )

    return {
      headcount: filteredEmployees.length,
      activeRate: filteredEmployees.length
        ? Math.round((activeCount / filteredEmployees.length) * 100)
        : 0,
      avgSalary: filteredEmployees.length ? salaryTotal / filteredEmployees.length : 0,
      avgRating: filteredEmployees.length ? ratingTotal / filteredEmployees.length : 0,
      projects: projectTotal,
    }
  }, [filteredEmployees])

  const topDepartment = useMemo(() => {
    const departmentCounts = employees.reduce((counts, employee) => {
      counts[employee.department] = (counts[employee.department] || 0) + 1
      return counts
    }, {})

    return Object.entries(departmentCounts).sort((a, b) => b[1] - a[1])[0]?.[0] || 'N/A'
  }, [])

  const autoSizeColumns = useCallback(() => {
    gridApi?.autoSizeAllColumns()
  }, [gridApi])

  const exportCsv = useCallback(() => {
    gridApi?.exportDataAsCsv({
      fileName: 'factwise-employee-dashboard.csv',
    })
  }, [gridApi])

  return (
    <main className="min-h-screen bg-slate-100 bg-[linear-gradient(180deg,rgba(255,255,255,0.74),rgba(238,243,248,0.9))] p-4 text-slate-900 sm:p-7">
      <DashboardHeader onAutoSizeColumns={autoSizeColumns} onExportCsv={exportCsv} />
      <MetricsGrid metrics={metrics} topDepartment={topDepartment} />

      <section className="mx-auto max-w-[1500px]">
        <DashboardToolbar
          departments={departments}
          departmentFilter={departmentFilter}
          onDepartmentChange={setDepartmentFilter}
          quickFilterText={quickFilterText}
          onQuickFilterChange={setQuickFilterText}
          statusFilter={statusFilter}
          onStatusFilterChange={setStatusFilter}
        />
        <EmployeeGrid
          employees={filteredEmployees}
          quickFilterText={quickFilterText}
          onGridReady={setGridApi}
        />
      </section>
    </main>
  )
}

export default App
