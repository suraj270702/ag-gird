export function EmployeeCell({ data, value }) {
  return (
    <div className="flex h-full min-w-0 items-center gap-2.5">
      <span
        className="grid h-8 w-8 flex-none place-items-center rounded-lg bg-slate-800 text-xs font-extrabold text-white"
        aria-hidden="true"
      >
        {data.firstName[0]}
        {data.lastName[0]}
      </span>
      <span className="min-w-0">
        <strong className="block overflow-hidden text-ellipsis whitespace-nowrap">{value}</strong>
        
      </span>
    </div>
  )
}

export function DepartmentCell({ value }) {
  return (
    <span className="inline-flex min-h-6 items-center justify-center rounded-full bg-slate-100 px-2.5 text-xs font-extrabold text-slate-700">
      {value}
    </span>
  )
}

export function RatingCell({ value }) {
  return (
    <span
      className={`inline-flex min-h-6 min-w-10 items-center justify-center rounded-full text-xs font-extrabold ${
        value >= 4.5 ? 'bg-teal-50 text-teal-900' : 'bg-blue-50 text-blue-800'
      }`}
    >
      {value.toFixed(1)}
    </span>
  )
}

export function StatusCell({ value }) {
  return (
    <span
      className={`inline-flex min-h-6 min-w-18 items-center justify-center rounded-full px-2.5 text-xs font-extrabold ${
        value ? 'bg-green-50 text-green-800' : 'bg-orange-50 text-orange-800'
      }`}
    >
      {value ? 'Active' : 'Inactive'}
    </span>
  )
}

export function SkillsCell({ value }) {
  return (
    <div className="flex h-full items-center gap-1.5 overflow-hidden">
      {value.map((skill) => (
        <span
          key={skill}
          className="inline-flex min-h-6 flex-none items-center justify-center rounded-full bg-violet-50 px-2 text-xs font-extrabold text-violet-800"
        >
          {skill}
        </span>
      ))}
    </div>
  )
}
