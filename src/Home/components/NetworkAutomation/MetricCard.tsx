interface MetricCardProps {
  label: string
  value: string
}

export function MetricCard({ label, value }: MetricCardProps) {
  return (
    <div data-el="dash-metric" className="min-w-0 rounded-[3px] border border-line bg-paper px-2.5 py-1.5">
      <p className="truncate text-[10px] font-medium leading-[13px] text-ink-2">{label}</p>
      <p className="mt-0.5 truncate font-mono text-xs font-medium leading-4 text-ink tabular-nums">{value}</p>
    </div>
  )
}
