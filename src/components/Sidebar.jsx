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
      {/* Abstract Logo */}
      <div className="relative w-12 h-12 flex items-center justify-center group cursor-pointer">
        {/* Outer ring */}
        <div className="absolute inset-0 rounded-full border-2 border-white/20 group-hover:border-white/40 transition-all duration-300" />
        
        {/* Inner abstract shape - brain wave pattern */}
        <svg 
          viewBox="0 0 40 40" 
          className="w-8 h-8 text-white"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Abstract wave/brain pattern */}
          <path
            d="M8 20 Q 12 12, 16 20 T 24 20 Q 28 28, 32 20"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="group-hover:stroke-primary-400 transition-colors duration-300"
          />
          <path
            d="M8 26 Q 12 18, 16 26 T 24 26 Q 28 34, 32 26"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.6"
            className="group-hover:stroke-primary-300 transition-colors duration-300"
          />
          <circle
            cx="20"
            cy="20"
            r="2"
            fill="currentColor"
            className="group-hover:fill-primary-400 transition-colors duration-300"
          />
        </svg>
        
        {/* Glow effect on hover */}
        <div className="absolute inset-0 rounded-full bg-white/0 group-hover:bg-white/5 transition-all duration-300" />
      </div>

      {/* Menu Items */}
      <nav className="flex-1 flex flex-col gap-4 justify-center">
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
      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-semibold shadow-lg cursor-pointer hover:scale-110 transition-transform">
        A
      </div>
    </aside>
  );
}
