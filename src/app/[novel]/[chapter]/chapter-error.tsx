"use client"

import { useEffect } from "react"
import { AlertTriangle } from "lucide-react"

interface ChapterErrorProps {
  error: Error
  reset: () => void
}

export default function ChapterError({ error, reset }: ChapterErrorProps) {
  useEffect(() => {
    console.error("Chapter error:", error)
  }, [error])

  return (
    <div className="min-h-dvh bg-[#0d0c0b] flex items-center justify-center p-6">
      <div className="bg-[#131210] border border-[#2a2724] rounded-xl p-8 max-w-sm w-full text-center">
        <div className="flex justify-center mb-5">
          <div className="w-12 h-12 rounded-full bg-[#1e1c19] flex items-center justify-center">
            <AlertTriangle className="w-5 h-5 text-[#c9a96e]" />
          </div>
        </div>
        <h2 className="text-lg font-semibold text-[#e2d9c8] mb-2">
          Không tải được chương
        </h2>
        <p className="text-[#5c5448] text-sm mb-7 leading-relaxed">
          Đã xảy ra lỗi khi tải nội dung. Vui lòng thử lại.
        </p>
        <button
          onClick={reset}
          className="px-6 py-2.5 bg-[#c9a96e] text-[#0d0c0b] rounded-lg text-sm font-semibold
            hover:bg-[#d4b878] transition-colors active:scale-[0.97] cursor-pointer"
        >
          Thử lại
        </button>
      </div>
    </div>
  )
}
