import { ChapterService } from "@/services/chapter.service"
import { ChapterParams } from "@/types/chapter.types"
import { ChapterNavigation } from "./chapter-navigation"
import { ChapterContent } from "./chapter-content"
import { ReadingProgress } from "./reading-progress"

export default async function ChapterPage({
  params,
}: {
  params: Promise<ChapterParams>
}) {
  const novelInfo = await params
  const chapterNumber = novelInfo.chapter.replace("chapter-", "")

  const response = await ChapterService.fetchChapter(
    novelInfo.novel,
    chapterNumber
  )

  if (!response.ok)
    throw new Error(`Failed to fetch chapter ${chapterNumber}`)

  const html = await response.text()
  const { title, content } = ChapterService.parseContent(html)

  return (
    <div className="min-h-dvh bg-[#0d0c0b]">
      <ReadingProgress />
      <div className="max-w-3xl mx-auto px-4 py-6 flex flex-col gap-5">
        <ChapterNavigation
          novel={novelInfo.novel}
          chapter={Number(chapterNumber)}
        />
        <ChapterContent title={title} content={content} />
        <ChapterNavigation
          novel={novelInfo.novel}
          chapter={Number(chapterNumber)}
          className="mb-16"
        />
      </div>
    </div>
  )
}
