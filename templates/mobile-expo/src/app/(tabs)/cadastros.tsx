import { RecordsScreen } from '@/features/records/screens/records-screen'
import { useSystem } from '@/system'

export default function RecordsScreenRoute() {
  const { records } = useSystem()
  return records ? <RecordsScreen records={records} /> : null
}
