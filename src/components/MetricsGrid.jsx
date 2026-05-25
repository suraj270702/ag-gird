import { currencyFormatter } from '../utils/formatters'

function MetricCard({ label, value, helper }) {
  return (
    <article className="min-h-32 rounded-lg border border-slate-200 bg-white p-4 shadow-[0_14px_32px_rgba(31,50,78,0.08)]">
      <span className="block text-xs font-extrabold uppercase tracking-[0.05em] text-slate-500">
        {label}
      </span>
      <strong className="mt-4 block text-3xl leading-none text-slate-950">{value}</strong>
      <small className="mt-3 block text-sm text-slate-500">{helper}</small>
    </article>
  )
}

function MetricsGrid({ metrics, topDepartment }) {
  return (
    <section
      className="mx-auto mb-4 grid max-w-[1500px] grid-cols-1 gap-3.5 sm:grid-cols-2 xl:grid-cols-4"
      aria-label="Dashboard summary"
    >
      <MetricCard
        label="Headcount"
        value={metrics.headcount}
        helper={`${metrics.activeRate}% active in current view`}
      />
      <MetricCard
        label="Average salary"
        value={currencyFormatter.format(metrics.avgSalary)}
        helper="Filtered employee average"
      />
      <MetricCard
        label="Average rating"
        value={metrics.avgRating.toFixed(1)}
        helper="Performance score out of 5.0"
      />
      <MetricCard
        label="Projects delivered"
        value={metrics.projects}
        helper={`Top department: ${topDepartment}`}
      />
    </section>
  )
}

export default MetricsGrid
