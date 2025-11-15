import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { LayoutDashboard, CreditCard, BookOpen } from 'lucide-react';

export default function Sidebar() {
  const location = useLocation();
  const navigate = useNavigate();
  const params = useParams();
  
  // Get syllabusId from URL or default to 'philosophy'
  const syllabusId = params.syllabusId || location.pathname.split('/')[2] || 'philosophy';

  const menuItems = [
    {
      icon: LayoutDashboard,
      label: 'Dashboard',
      path: `/dashboard/${syllabusId}`,
      active: location.pathname.includes('/dashboard')
    },
    {
      icon: CreditCard,
      label: 'Flashcards',
      path: `/flashcards/${syllabusId}`,
      active: location.pathname.includes('/flashcards')
    },
    {
      icon: BookOpen,
      label: 'Syllabus',
      path: '/syllabus',
      active: location.pathname === '/syllabus'
    }
  ];

  return (
    <aside className="fixed left-0 top-0 h-screen w-20 bg-slate-900 flex flex-col items-center py-8 gap-8 z-50">
      {/* Logo */}
      <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-primary-700 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg">
        B
      </div>

      {/* Menu Items */}
      <nav className="flex-1 flex flex-col gap-4">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className={`
                relative w-14 h-14 rounded-xl flex items-center justify-center
                transition-all duration-300 group
                ${item.active 
                  ? 'bg-primary-600 text-white shadow-lg shadow-primary-500/50' 
                  : 'text-slate-400 hover:text-white hover:bg-slate-800'
                }
              `}
              title={item.label}
            >
              <Icon size={24} />
              
              {/* Active Indicator */}
              {item.active && (
                <div className="absolute -left-1 top-1/2 -translate-y-1/2 w-1 h-8 bg-primary-400 rounded-r-full" />
              )}

              {/* Tooltip */}
              <div className="absolute left-full ml-4 px-3 py-2 bg-slate-800 text-white text-sm rounded-lg opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity whitespace-nowrap shadow-xl">
                {item.label}
                <div className="absolute right-full top-1/2 -translate-y-1/2 border-8 border-transparent border-r-slate-800" />
              </div>
            </button>
          );
        })}
      </nav>

      {/* User Avatar */}
      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white font-semibold shadow-lg cursor-pointer hover:scale-110 transition-transform">
        A
      </div>
    </aside>
  );
}
