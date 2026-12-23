import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { PlannerBoard } from '@/features/planner/components/planner-board'
import { readSystem } from '@/system'

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await readSystem()).plan?.label }
}

export default async function PlannerBoardPage() {
  const { plan } = await readSystem()
  if (!plan) notFound()

  return <PlannerBoard plan={plan} />
}
