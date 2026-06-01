interface ChapterContentProps {
  title: string
  content: string
}

export function ChapterContent({ title, content }: ChapterContentProps) {
  return (
    <div className="bg-[#131210] rounded-xl border border-[#222018] shadow-2xl overflow-hidden">
      <header className="px-6 pt-8 pb-6 sm:px-10 sm:pt-10 border-b border-[#222018]">
        <p className="text-[10px] font-semibold tracking-[0.25em] text-[#5c5448] uppercase mb-3">
          Đang đọc
        </p>
        <h1 className="text-xl sm:text-2xl font-semibold text-[#e2d9c8] leading-snug font-[family-name:var(--font-lora)]">
          {title}
        </h1>
      </header>

      <div className="px-6 py-8 sm:px-10 sm:py-10">
        <article
          className="reading-body"
          dangerouslySetInnerHTML={{ __html: content }}
        />
      </div>

      <div className="px-6 pb-8 sm:px-10 sm:pb-10 flex items-center gap-4">
        <div className="flex-1 h-px bg-[#222018]" />
        <span className="text-[#3d3830] text-base select-none">✦</span>
        <div className="flex-1 h-px bg-[#222018]" />
      </div>
    </div>
  )
}
