import { NavLink } from 'react-router-dom';
import Logo from './Logo';

const links = [
  { name: 'Home', to: '/' },
  { name: 'Events', to: '/events' },
  { name: 'Register', to: '/register' },
];

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-sm border-b border-[#D902EE]/20">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-4 sm:px-6 lg:px-8 h-16">
        <Logo variant="static" className="h-10 w-10" />
        <div className="flex items-center gap-2 sm:gap-6">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                `text-sm font-medium tracking-[0.3em] transition-colors ${
                  isActive
                    ? 'text-[#D902EE]'
                    : 'text-gray-400 hover:text-white'
                }`
              }
            >
              {l.name}
            </NavLink>
          ))}
        </div>
      </div>
    </nav>
  );
}
