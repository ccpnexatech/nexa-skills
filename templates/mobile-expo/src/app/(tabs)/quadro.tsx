import { BoardScreen } from '@/features/board/screens/board-screen'
import { useSystem } from '@/system'

export default function BoardScreenRoute() {
  const { board } = useSystem()
  return board ? <BoardScreen board={board} /> : null
}
