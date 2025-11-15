import { useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function SyllabusCard({ syllabus }) {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(`/dashboard/${syllabus.id}`)}
      className="group p-6 bg-white rounded-xl border border-slate-200 hover:border-indigo-300 hover:shadow-lg transition-all cursor-pointer h-full flex flex-col"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="text-4xl">{syllabus.icon}</div>
        <ArrowRight 
          size={20} 
          className="text-slate-400 group-hover:text-indigo-600 group-hover:translate-x-1 transition-all" 
        />
      </div>
      
      <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-indigo-600 transition-colors">
        {syllabus.title}
      </h3>
      
      <p className="text-slate-600 text-sm mb-4 flex-grow">
        {syllabus.description}
      </p>
      
      <div className="flex items-center gap-4 text-sm mt-auto">
        <div className="flex items-center gap-1">
          <span className="font-semibold text-slate-900">{syllabus.videos}</span>
          <span className="text-slate-500">videos</span>
        </div>
        <div className="flex items-center gap-1">
          <span className="font-semibold text-slate-900">{syllabus.progress}%</span>
          <span className="text-slate-500">complete</span>
        </div>
      </div>
      
      <div className="mt-4 w-full bg-slate-100 rounded-full h-2 overflow-hidden">
        <div 
          className="h-full bg-gradient-to-r from-indigo-500 to-indigo-600 rounded-full transition-all duration-500"
          style={{ width: `${syllabus.progress}%` }}
        />
      </div>
    </div>
  );
}
