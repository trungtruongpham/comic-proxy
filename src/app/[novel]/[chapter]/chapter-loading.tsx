const PARAGRAPH_WIDTHS = [
  "95%", "82%", "90%", "76%", "96%", "88%", "71%",
  "93%", "85%", "78%", "97%", "80%",
]

export default function ChapterLoading() {
  return (
    <div className="min-h-dvh bg-[#0d0c0b]">
      <div className="fixed top-0 left-0 right-0 h-[2px] bg-[#1e1c19]" />
      <div className="max-w-3xl mx-auto px-4 py-6 flex flex-col gap-5">
        {/* Nav skeleton */}
        <div className="flex gap-3">
          <div className="flex-1 h-12 rounded-lg bg-[#1a1815] animate-pulse" />
          <div className="flex-[2] h-12 rounded-lg bg-[#1a1815] animate-pulse" />
        </div>

        {/* Content card skeleton */}
        <div className="bg-[#131210] rounded-xl border border-[#222018] overflow-hidden">
          <div className="px-6 pt-8 pb-6 sm:px-10 sm:pt-10 border-b border-[#222018]">
            <div className="h-2.5 w-14 bg-[#1e1c19] rounded animate-pulse mb-4" />
            <div className="h-6 w-3/4 bg-[#1e1c19] rounded animate-pulse" />
          </div>

          <div className="px-6 py-8 sm:px-10 sm:py-10 space-y-[1.5em]">
            {PARAGRAPH_WIDTHS.map((width, i) => (
              <div
                key={i}
                className="h-[1.0625rem] bg-[#1a1815] rounded animate-pulse"
                style={{ width }}
              />
            ))}
          </div>

          <div className="px-6 pb-8 sm:px-10 sm:pb-10 flex items-center gap-4">
            <div className="flex-1 h-px bg-[#222018]" />
            <div className="w-3 h-3 rounded-full bg-[#1e1c19] animate-pulse" />
            <div className="flex-1 h-px bg-[#222018]" />
          </div>
        </div>

        {/* Bottom nav skeleton */}
        <div className="flex gap-3 mb-16">
          <div className="flex-1 h-12 rounded-lg bg-[#1a1815] animate-pulse" />
          <div className="flex-[2] h-12 rounded-lg bg-[#1a1815] animate-pulse" />
        </div>
      </div>
    </div>
  )
}
