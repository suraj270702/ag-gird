function DashboardToolbar({
  departments,
  departmentFilter,
  onDepartmentChange,
  quickFilterText,
  onQuickFilterChange,
  statusFilter,
  onStatusFilterChange,
}) {
  return (
    <div className="grid items-end gap-3.5 rounded-t-lg border border-b-0 border-slate-200 bg-white p-3.5 lg:grid-cols-[minmax(250px,360px)_1fr_auto]">
      <label>
        <span className="block text-xs font-extrabold uppercase tracking-[0.05em] text-slate-500">
          Search people, skills, locations
        </span>
        <input
          type="search"
          value={quickFilterText}
          onChange={(event) => onQuickFilterChange(event.target.value)}
          placeholder="Search the grid"
          className="mt-2 min-h-10 w-full rounded-lg border border-slate-300 bg-slate-50 px-3 text-slate-900 outline-none transition focus:border-teal-800 focus:ring-4 focus:ring-teal-800/15"
        />
      </label>

      <div className="flex flex-wrap gap-2" aria-label="Filter by department">
        {departments.map((department) => {
          const isSelected = departmentFilter === department

          return (
            <button
              key={department}
              type="button"
              className={`min-h-10 rounded-lg border px-3 font-bold transition hover:-translate-y-0.5 ${
                isSelected
                  ? 'border-teal-800 bg-teal-50 text-teal-900'
                  : 'border-slate-300 bg-white text-slate-700 hover:border-slate-500'
              }`}
              onClick={() => onDepartmentChange(department)}
            >
              {department}
            </button>
          )
        })}
      </div>

      <select
        value={statusFilter}
        onChange={(event) => onStatusFilterChange(event.target.value)}
        aria-label="Filter by status"
        className="min-h-10 w-full rounded-lg border border-slate-300 bg-slate-50 px-3 text-slate-900 outline-none transition focus:border-teal-800 focus:ring-4 focus:ring-teal-800/15 lg:min-w-40"
      >
        <option value="All">All statuses</option>
        <option value="Active">Active only</option>
        <option value="Inactive">Inactive only</option>
      </select>
    </div>
  )
}

export default DashboardToolbar
