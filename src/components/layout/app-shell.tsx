import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth'
import { Button } from '../ui/button'

const items = [
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/skill-tree', label: 'Skill Tree' },
  { to: '/review', label: 'Revisão' },
  { to: '/achievements', label: 'Conquistas' },
  { to: '/profile', label: 'Perfil' },
]

export function AppShell() {
  const { signOut } = useAuth()
  const navigate = useNavigate()

  return (
    <div className="mx-auto min-h-screen w-full max-w-6xl px-4 py-5 md:px-6">
      <header className="glass mb-6 flex flex-wrap items-center justify-between gap-4 px-4 py-3">
        <Link to="/dashboard" className="text-lg font-bold">
          CalcMaster
        </Link>
        <nav className="flex flex-wrap gap-2 text-sm">
          {items.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) => `rounded-lg px-3 py-1.5 transition ${isActive ? 'bg-[#7C3AED] text-white' : 'text-[#9CA3AF] hover:bg-white/5 hover:text-white'}`}
            >
              {item.label}
            </NavLink>
          ))}
          <NavLink to="/admin" className="rounded-lg px-3 py-1.5 text-[#9CA3AF] hover:bg-white/5 hover:text-white">
            Admin
          </NavLink>
        </nav>
        <Button
          variant="ghost"
          onClick={async () => {
            await signOut()
            navigate('/auth/login')
          }}
        >
          Sair
        </Button>
      </header>
      <Outlet />
    </div>
  )
}
