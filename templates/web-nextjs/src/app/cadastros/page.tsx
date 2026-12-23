import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { RecordList } from '@/features/records/components/record-list'
import { PageTitle } from '@/shared/ui/page-title'
import { readSystem } from '@/system'

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await readSystem()).records?.label }
}

export default async function RecordListPage() {
  const { records } = await readSystem()
  if (!records) notFound()

  return (
    <>
      <PageTitle title={records.title} hint={records.hint} />
      <RecordList records={records} />
    </>
  )
}
