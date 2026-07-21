import { Outlet } from 'react-router-dom'
import SideBar from './SideBar'

export default function Layout() {
  return <div className="app-shell"><SideBar /><main className="page-area"><Outlet /></main></div>
}
