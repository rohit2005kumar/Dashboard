import { NavLink } from 'react-router-dom'
import { FiBarChart2, FiFileText, FiGrid, FiHelpCircle, FiLogOut, FiSettings } from 'react-icons/fi'

const nav = [["/dashboard", "Overview", FiGrid], ["/orders", "Orders", FiFileText], ["/gst", "GST reports", FiBarChart2]]
export default function SideBar() {
  return <aside className="sidebar">
    <NavLink to="/dashboard" className="brand"><span className="brand-mark">a</span><span>ayurveda<span className="brand-dot">.</span><small>FINANCE CONSOLE</small></span></NavLink>
    <div className="workspace-label">WORKSPACE</div>
    <nav>{nav.map(([path, label, Icon]) => <NavLink key={path} to={path} className={({isActive}) => `nav-item ${isActive ? 'active' : ''}`}><Icon /><span>{label}</span></NavLink>)}</nav>
    <div className="sidebar-bottom"><a className="nav-item" href="#support"><FiHelpCircle /><span>Support</span></a><a className="nav-item" href="#settings"><FiSettings /><span>Settings</span></a><div className="profile"><div className="avatar">AS</div><div><strong>Arjun Sharma</strong><small>Finance admin</small></div><FiLogOut /></div></div>
  </aside>
}
