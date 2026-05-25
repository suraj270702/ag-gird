function DashboardHeader({ onAutoSizeColumns, onExportCsv }) {
  return (
    <section className="mx-auto mb-5 flex max-w-[1500px] flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
      <div>
       
        <h1 className="max-w-4xl text-[2rem] font-extrabold leading-[1.02] text-slate-950 sm:text-5xl lg:text-[3.6rem]">
          Employee Dashboard
        </h1>
        
      </div>

      <div className="flex w-full flex-wrap justify-stretch gap-2.5 sm:w-auto sm:justify-end">
        <button
          type="button"
          onClick={onAutoSizeColumns}
          className="min-h-10 flex-1 rounded-lg border border-slate-300 bg-white px-4 font-bold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-slate-500 sm:flex-none"
        >
          Fit columns
        </button>
        <button
          type="button"
          onClick={onExportCsv}
          className="min-h-10 flex-1 rounded-lg border border-teal-800 bg-teal-800 px-4 font-bold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-teal-900 sm:flex-none"
        >
          Export CSV
        </button>
      </div>
    </section>
  )
}

export default DashboardHeader
