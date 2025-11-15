import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, BookOpen } from 'lucide-react';
import SyllabusCard from '../components/SyllabusCard';
import { syllabi } from '../lib/mockData';

export default function SyllabusPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen p-4 md:p-8 ml-20">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <button
            onClick={() => navigate('/')}
            className="flex items-center gap-2 text-slate-600 hover:text-indigo-600 transition-colors mb-6 font-medium"
          >
            <ArrowLeft size={20} />
            <span>Back to Home</span>
          </button>

          <div className="flex items-center gap-4 mb-4">
            <div className="bg-gradient-to-br from-indigo-500 to-indigo-600 p-4 rounded-2xl shadow-lg">
              <BookOpen size={32} className="text-white" />
            </div>
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-slate-900">
                Choose Your Path
              </h1>
              <p className="text-lg text-slate-600 mt-2">
                Select a subject to start your learning journey
              </p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch"
        >
          {syllabi.map((syllabus, index) => (
            <motion.div
              key={syllabus.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
              className="h-full"
            >
              <SyllabusCard syllabus={syllabus} />
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.7 }}
          className="mt-12 p-6 bg-indigo-50 border border-indigo-100 rounded-xl"
        >
          <div className="flex items-start gap-4">
            <div className="text-3xl">💡</div>
            <div>
              <h3 className="font-semibold text-slate-900 mb-2">
                How it works
              </h3>
              <p className="text-slate-600 leading-relaxed">
                Choose a subject, upload YouTube videos, and let our AI create structured notes and flashcards. 
                Track your progress and master any topic efficiently.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
