import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Video, Clock, CheckCircle, Target } from 'lucide-react';
import MetricCard from '../components/MetricCard';
import YoutubeUploadForm from '../components/YoutubeUploadForm';
import { syllabi } from '../lib/mockData';

export default function DashboardPage() {
  const { syllabusId } = useParams();
  const navigate = useNavigate();
  const syllabus = syllabi.find(s => s.id === syllabusId);

  if (!syllabus) {
    return (
      <div className="min-h-screen flex items-center justify-center ml-20">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-slate-900 mb-4">Syllabus not found</h2>
          <button onClick={() => navigate('/syllabus')} className="text-indigo-600 hover:text-indigo-700 font-medium">
            Back to Syllabus
          </button>
        </div>
      </div>
    );
  }

  const metrics = [
    { icon: Video, label: 'Videos Watched', value: '12/15', color: 'indigo' },
    { icon: Clock, label: 'Hours Watched', value: '8.5h', color: 'slate' },
    { icon: CheckCircle, label: 'Notes Mastered', value: '34/47', color: 'indigo' },
    { icon: Target, label: 'Mastery Rate', value: '72%', color: 'slate' },
  ];

  return (
    <div className="min-h-screen p-4 md:p-8 ml-20">
      <div className="max-w-7xl mx-auto">
        <button onClick={() => navigate('/syllabus')} className="flex items-center gap-2 text-slate-600 hover:text-indigo-600 transition-colors mb-6 font-medium">
          <ArrowLeft size={20} />
          <span>Back to Syllabi</span>
        </button>

        <div className="flex items-center gap-4 mb-8">
          <div className="text-5xl">{syllabus.icon}</div>
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-slate-900">{syllabus.title}</h1>
            <p className="text-slate-600 mt-1">{syllabus.description}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {metrics.map((metric) => (
            <MetricCard key={metric.label} {...metric} />
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Upload Form & Curriculum */}
          <div className="lg:col-span-1 space-y-6">
            <YoutubeUploadForm />
            
            {/* Curriculum / Study Plan */}
            <div className="card">
              <h3 className="text-xl font-bold text-slate-900 mb-4">Study Plan</h3>
              <div className="space-y-2">
                {syllabus.curriculum?.map((topic, index) => (
                  <div 
                    key={topic.id}
                    className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer group"
                  >
                    <div className={`flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                      topic.completed 
                        ? 'bg-indigo-600 text-white' 
                        : 'bg-slate-200 text-slate-600'
                    }`}>
                      {topic.completed ? '✓' : index + 1}
                    </div>
                    <span className={`text-sm font-medium flex-1 ${
                      topic.completed 
                        ? 'text-slate-500 line-through' 
                        : 'text-slate-900 group-hover:text-indigo-600'
                    }`}>
                      {topic.title}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Progress & Activity */}
          <div className="lg:col-span-2 space-y-6">
            {/* Learning Progress */}
            <div className="card">
              <h3 className="text-xl font-bold text-slate-900 mb-4">Learning Progress</h3>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium text-slate-700">Overall Completion</span>
                    <span className="text-sm font-semibold text-indigo-600">{syllabus.progress}%</span>
                  </div>
                  <div className="w-full bg-slate-200 rounded-full h-3">
                    <div 
                      className="bg-gradient-to-r from-indigo-500 to-indigo-600 h-3 rounded-full transition-all duration-500"
                      style={{ width: `${syllabus.progress}%` }}
                    ></div>
                  </div>
                </div>
                
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium text-slate-700">Notes Mastery</span>
                    <span className="text-sm font-semibold text-indigo-600">72%</span>
                  </div>
                  <div className="w-full bg-slate-200 rounded-full h-3">
                    <div 
                      className="bg-gradient-to-r from-indigo-500 to-indigo-600 h-3 rounded-full transition-all duration-500"
                      style={{ width: '72%' }}
                    ></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium text-slate-700">Video Progress</span>
                    <span className="text-sm font-semibold text-indigo-600">80%</span>
                  </div>
                  <div className="w-full bg-slate-200 rounded-full h-3">
                    <div 
                      className="bg-gradient-to-r from-indigo-500 to-indigo-600 h-3 rounded-full transition-all duration-500"
                      style={{ width: '80%' }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Recent Activity */}
            <div className="card">
              <h3 className="text-xl font-bold text-slate-900 mb-4">Recent Activity</h3>
              <div className="space-y-3">
                <div className="flex items-start gap-3 p-3 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors">
                  <div className="w-2 h-2 bg-indigo-600 rounded-full mt-2"></div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-slate-900">Completed "Introduction to Philosophy"</p>
                    <p className="text-xs text-slate-500 mt-1">2 hours ago</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3 p-3 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors">
                  <div className="w-2 h-2 bg-indigo-600 rounded-full mt-2"></div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-slate-900">Mastered 12 new flashcards</p>
                    <p className="text-xs text-slate-500 mt-1">5 hours ago</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3 p-3 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors">
                  <div className="w-2 h-2 bg-indigo-600 rounded-full mt-2"></div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-slate-900">Added notes from "Ancient Greek Philosophers"</p>
                    <p className="text-xs text-slate-500 mt-1">Yesterday</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors">
                  <div className="w-2 h-2 bg-slate-400 rounded-full mt-2"></div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-slate-900">Started studying {syllabus.title}</p>
                    <p className="text-xs text-slate-500 mt-1">3 days ago</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="card">
              <h3 className="text-xl font-bold text-slate-900 mb-4">Quick Actions</h3>
              <div className="grid grid-cols-2 gap-3">
                <button 
                  onClick={() => navigate(`/flashcards/${syllabusId}`)}
                  className="p-4 bg-indigo-50 hover:bg-indigo-100 rounded-lg transition-colors text-left group"
                >
                  <div className="text-2xl mb-2">🎴</div>
                  <p className="text-sm font-semibold text-slate-900 group-hover:text-indigo-600">Practice Flashcards</p>
                </button>
                
                <button className="p-4 bg-slate-50 hover:bg-slate-100 rounded-lg transition-colors text-left group">
                  <div className="text-2xl mb-2">📝</div>
                  <p className="text-sm font-semibold text-slate-900 group-hover:text-indigo-600">Review Notes</p>
                </button>
                
                <button className="p-4 bg-slate-50 hover:bg-slate-100 rounded-lg transition-colors text-left group">
                  <div className="text-2xl mb-2">🎯</div>
                  <p className="text-sm font-semibold text-slate-900 group-hover:text-indigo-600">Practice Quiz</p>
                </button>
                
                <button className="p-4 bg-slate-50 hover:bg-slate-100 rounded-lg transition-colors text-left group">
                  <div className="text-2xl mb-2">📊</div>
                  <p className="text-sm font-semibold text-slate-900 group-hover:text-indigo-600">View Stats</p>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
