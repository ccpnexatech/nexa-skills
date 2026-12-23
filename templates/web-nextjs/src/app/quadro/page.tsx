import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { StageBoard } from '@/features/board/components/stage-board'
import { readSystem } from '@/system'

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await readSystem()).board?.label }
}

export default async function StageBoardPage() {
  const { board } = await readSystem()
  if (!board) notFound()

  return <StageBoard board={board} />
}
