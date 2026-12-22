
import { NavLink, Route, Routes } from 'react-router-dom'
import {
  BarChart3,
  LayoutDashboard,
  PlusCircle,
  ShoppingBag,
  UserPlus,
  Users,
  Utensils,
} from 'lucide-react'

import Dashboard from './pages/Dashboard.jsx'
import CreateBatch from './pages/CreateBatch.jsx'
import JoinBatch from './pages/JoinBatch.jsx'
import MyCart from './pages/MyCart.jsx'
import GroupCart from './pages/GroupCart.jsx'
import Impact from './pages/Impact.jsx'
import Restaurants from './pages/Restaurants.jsx'

const NAV = [
  { to: '/', label: 'Dashboard', short: 'Home', icon: LayoutDashboard },
  { to: '/restaurants', label: 'Restaurants', short: 'Food', icon: Utensils },
  { to: '/create', label: 'Create batch', short: 'Create', icon: PlusCircle },
  { to: '/join', label: 'Join batch', short: 'Join', icon: UserPlus },
  { to: '/my-cart', label: 'My cart', short: 'Cart', icon: ShoppingBag },
  { to: '/group-cart', label: 'Group cart', short: 'Group', icon: Users },
  { to: '/impact', label: 'Impact', short: 'Impact', icon: BarChart3 },
]

export default function App() {
  return (
    <div className="shell">
      <aside className="side">
        <div className="brand">
          <span className="logo">CB</span> CampusBatch
        </div>

        <nav>
          {NAV.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className="nav-link"
            >
              <Icon size={19} /> {label}
            </NavLink>
          ))}
        </nav>

        <p className="side-note">
          One hostel drop, many orders. Built for Swiggy Food for Thought 2.0.
        </p>
      </aside>

      <main className="main">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/restaurants" element={<Restaurants />} />
          <Route path="/create" element={<CreateBatch />} />
          <Route path="/join" element={<JoinBatch />} />
          <Route path="/my-cart" element={<MyCart />} />
          <Route path="/group-cart" element={<GroupCart />} />
          <Route path="/impact" element={<Impact />} />
        </Routes>
      </main>

      <nav className="bottom-nav" aria-label="Primary">
        {NAV.map(({ to, short, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className="bn-link"
          >
            <Icon size={20} />
            <span>{short}</span>
          </NavLink>
        ))}
      </nav>
    </div>
  )
}

