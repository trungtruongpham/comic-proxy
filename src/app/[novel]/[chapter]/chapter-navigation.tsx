"use client"

import Link from "next/link"
import { ChevronLeft, ChevronRight } from "lucide-react"

interface ChapterNavigationProps {
  novel: string
  chapter: number
  className?: string
}

interface NavButtonProps {
  direction: "prev" | "next"
  novel: string
  chapter: number
}

function NavButton({ direction, novel, chapter }: NavButtonProps) {
  const newChapter = direction === "next" ? chapter + 1 : chapter - 1
  const isDisabled = direction === "prev" && chapter === 1
  const label = direction === "next" ? "Chương sau" : "Chương trước"

  return (
    <Link
      href={isDisabled ? "#" : `/${novel}/chapter-${newChapter}`}
      tabIndex={isDisabled ? -1 : undefined}
      aria-disabled={isDisabled}
      aria-label={label}
      className={[
        "flex items-center justify-center gap-2 h-12 px-5 rounded-lg",
        "border border-[#2a2724] bg-[#1a1815]",
        "text-sm font-medium tracking-wide",
        "transition-all duration-200 select-none",
        direction === "next" ? "flex-[2]" : "flex-1",
        isDisabled
          ? "opacity-30 pointer-events-none cursor-not-allowed text-[#5c5448]"
          : "text-[#9a9080] hover:border-[#c9a96e] hover:text-[#c9a96e] hover:bg-[#1e1c18] active:scale-[0.97]",
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {direction === "prev" && <ChevronLeft className="w-4 h-4 shrink-0" />}
      <span>{label}</span>
      {direction === "next" && <ChevronRight className="w-4 h-4 shrink-0" />}
    </Link>
  )
}

export function ChapterNavigation({
  novel,
  chapter,
  className,
}: ChapterNavigationProps) {
  return (
    <nav
      className={`flex gap-3 ${className ?? ""}`}
      aria-label="Chapter navigation"
    >
      <NavButton direction="prev" novel={novel} chapter={chapter} />
      <NavButton direction="next" novel={novel} chapter={chapter} />
    </nav>
  )
}
