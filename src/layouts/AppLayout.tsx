import { Header } from '../components/navigation/Header'
import { Outlet } from 'react-router-dom'

export const AppLayout = () => {
  return (
    <div>
      <Header />
      <main>
        <Outlet />
      </main>
    </div>
  )
}
