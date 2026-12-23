import { Watermark } from '@/shared/ui/watermark'
import { Dashboard } from './dashboard'

export default function HomePage() {
  return (
    <>
      <Dashboard />
      <Watermark text="Exemplo" />
    </>
  )
}
