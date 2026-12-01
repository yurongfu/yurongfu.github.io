import { ArcanaPage } from './ArcanaPage'
import { BoardPage } from './BoardPage'

function App() {
  if (window.location.pathname.replace(/\/+$/, '') === '/arcana') {
    return <ArcanaPage />
  }
  return <BoardPage />
}

export default App
