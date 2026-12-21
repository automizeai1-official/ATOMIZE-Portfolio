export function HeroMockup() {
  const rows = [
    { client: 'Northfield Clinic', stage: 'Proposal sent', value: '$14,200' },
    { client: 'Harbor Logistics', stage: 'In review', value: '$28,500' },
    { client: 'Bramwell Retail', stage: 'Approved', value: '$19,800' },
    { client: 'Alder Services', stage: 'Onboarding', value: '$9,400' },
  ]

  const bars = [42, 58, 51, 74, 66, 88, 79]

  return (
    <div
      className="atom-card p-5 md:p-6"
      role="img"
      aria-label="Product interface mockup showing a custom business dashboard with metrics, activity chart, and client pipeline"
    >
      <div className="flex items-center justify-between pb-4 mb-5 border-b border-white/[0.08]">
        <div className="flex items-center gap-2.5">
          <span className="inline-block w-3 h-3 bg-white/20" aria-hidden="true" />
          <span className="text-[13px] font-normal text-white/80">Operations Console</span>
        </div>
        <span className="text-[12px] font-light text-white/50">This quarter</span>
      </div>

      <div className="grid grid-cols-3 gap-3 mb-5">
        <div className="border border-white/[0.08] rounded-[8px] p-3">
          <p className="text-[11px] font-light text-white/60 mb-1">Active jobs</p>
          <p className="text-[20px] font-medium text-white">48</p>
        </div>
        <div className="border border-white/[0.08] rounded-[8px] p-3">
          <p className="text-[11px] font-light text-white/60 mb-1">Open quotes</p>
          <p className="text-[20px] font-medium text-white">12</p>
        </div>
        <div className="border border-white/[0.08] rounded-[8px] p-3">
          <p className="text-[11px] font-light text-white/60 mb-1">Avg. reply</p>
          <p className="text-[20px] font-medium text-white">2h</p>
        </div>
      </div>

      <div className="border border-white/[0.08] rounded-[8px] p-4 mb-5">
        <div className="flex items-center justify-between mb-3">
          <span className="text-[12px] font-normal text-white/75">Weekly deliveries</span>
          <span className="text-[12px] font-light text-white/50">Mon to Sun</span>
        </div>
        <div className="grid grid-cols-7 gap-2 items-end h-[88px]">
          {bars.map((height, index) => (
            <div key={index} className="flex flex-col justify-end h-full">
              <div
                className={
                  index === 5
                    ? 'w-full rounded-[3px] bg-lime-brand'
                    : 'w-full rounded-[3px] bg-white/15'
                }
                style={{ height: `${height}%` }}
              />
            </div>
          ))}
        </div>
      </div>

      <div className="border border-white/[0.08] rounded-[8px] overflow-hidden">
        <div className="grid grid-cols-12 px-3 py-2 border-b border-white/[0.08] text-[11px] font-normal text-white/50">
          <span className="col-span-5">Account</span>
          <span className="col-span-4">Stage</span>
          <span className="col-span-3 text-right">Value</span>
        </div>
        {rows.map((row) => (
          <div
            key={row.client}
            className="grid grid-cols-12 px-3 py-2.5 border-b last:border-b-0 border-white/[0.06] text-[12px]"
          >
            <span className="col-span-5 font-normal text-white/90 truncate">{row.client}</span>
            <span className="col-span-4 font-light text-white/60 truncate">{row.stage}</span>
            <span className="col-span-3 font-normal text-white/90 text-right tabular-nums">{row.value}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
