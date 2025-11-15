import { useState } from 'react';
import { motion, useMotionValue, useTransform, AnimatePresence } from 'framer-motion';
import { useParams, useNavigate } from 'react-router-dom';
import { useSwipeable } from 'react-swipeable';
import { ArrowLeft, Brain, CheckCircle, XCircle, Link2, RotateCcw } from 'lucide-react';
import { syllabi, getMockStats, getAtomicNotes } from '../lib/mockData';

export default function FlashcardsPage() {
  const { syllabusId } = useParams();
  const navigate = useNavigate();
  const syllabus = syllabi.find(s => s.id === syllabusId);
  const stats = getMockStats(syllabusId);
  const notes = getAtomicNotes(syllabusId);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [swipeDirection, setSwipeDirection] = useState(null);
  const [masteryStats, setMasteryStats] = useState({
    known: 0,
    unknown: 0,
  });

  const currentNote = notes[currentIndex];
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-200, 200], [-25, 25]);
  const opacity = useTransform(x, [-200, -100, 0, 100, 200], [0, 1, 1, 1, 0]);

  if (!syllabus) {
    return <div className="min-h-screen p-8 ml-20">Syllabus not found</div>;
  }

  const handleSwipe = (direction) => {
    setSwipeDirection(direction);
    
    if (direction === 'right') {
      setMasteryStats(prev => ({ ...prev, known: prev.known + 1 }));
    } else {
      setMasteryStats(prev => ({ ...prev, unknown: prev.unknown + 1 }));
    }

    setTimeout(() => {
      if (currentIndex < notes.length - 1) {
        setCurrentIndex(currentIndex + 1);
        setIsFlipped(false);
        setSwipeDirection(null);
        x.set(0);
      }
    }, 300);
  };

  const handlers = useSwipeable({
    onSwipedLeft: () => handleSwipe('left'),
    onSwipedRight: () => handleSwipe('right'),
    preventDefaultTouchmoveEvent: true,
    trackMouse: true
  });

  const handleReset = () => {
    setCurrentIndex(0);
    setIsFlipped(false);
    setMasteryStats({ known: 0, unknown: 0 });
    x.set(0);
  };

  const getMasteryColor = (mastery) => {
    switch (mastery) {
      case 'fully_understood': return 'text-indigo-700 bg-indigo-50';
      case 'partially_understood': return 'text-slate-700 bg-slate-100';
      case 'not_understood': return 'text-slate-500 bg-slate-50';
      default: return 'text-slate-600 bg-slate-50';
    }
  };

  const getMasteryLabel = (mastery) => {
    switch (mastery) {
      case 'fully_understood': return 'Mastered';
      case 'partially_understood': return 'Learning';
      case 'not_understood': return 'To Review';
      default: return 'Unknown';
    }
  };

  if (currentIndex >= notes.length) {
    return (
      <div className="min-h-screen p-2 sm:p-4 md:p-8 ml-16 sm:ml-20">
        <div className="max-w-2xl mx-auto">
          <button
            onClick={() => navigate(`/dashboard/${syllabusId}`)}
            className="flex items-center gap-2 text-slate-600 hover:text-indigo-600 transition-colors mb-4 sm:mb-6 font-medium text-sm sm:text-base"
          >
            <ArrowLeft size={18} className="sm:w-5 sm:h-5" />
            <span>Back to Dashboard</span>
          </button>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="card p-4 sm:p-8 md:p-12 text-center"
          >
            <div className="text-5xl sm:text-6xl mb-4 sm:mb-6">🎉</div>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-3 sm:mb-4">
              Session Complete!
            </h2>
            <p className="text-base sm:text-lg text-slate-600 mb-6 sm:mb-8">
              You've reviewed all {notes.length} notes
            </p>

            <div className="grid grid-cols-2 gap-3 sm:gap-6 max-w-md mx-auto mb-6 sm:mb-8">
              <div className="p-4 sm:p-6 bg-indigo-50 rounded-xl border border-indigo-100">
                <div className="text-2xl sm:text-3xl font-bold text-indigo-600 mb-1 sm:mb-2">
                  {masteryStats.known}
                </div>
                <div className="text-xs sm:text-sm text-indigo-700">Known</div>
              </div>
              <div className="p-4 sm:p-6 bg-slate-100 rounded-xl border border-slate-200">
                <div className="text-2xl sm:text-3xl font-bold text-slate-600 mb-1 sm:mb-2">
                  {masteryStats.unknown}
                </div>
                <div className="text-xs sm:text-sm text-slate-700">Need Review</div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
              <button
                onClick={handleReset}
                className="flex items-center justify-center gap-2 px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg transition-colors font-medium text-sm sm:text-base"
              >
                <RotateCcw size={18} className="sm:w-5 sm:h-5" />
                Review Again
              </button>
              <button
                onClick={() => navigate(`/dashboard/${syllabusId}`)}
                className="px-6 py-3 bg-slate-200 hover:bg-slate-300 text-slate-900 rounded-lg transition-colors font-medium text-sm sm:text-base"
              >
                Back to Dashboard
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-2 sm:p-4 md:p-8 ml-16 sm:ml-20">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-4 sm:mb-8"
        >
          <button
            onClick={() => navigate(`/dashboard/${syllabusId}`)}
            className="flex items-center gap-2 text-slate-600 hover:text-indigo-600 transition-colors mb-4 sm:mb-6 font-medium text-sm sm:text-base"
          >
            <ArrowLeft size={18} className="sm:w-5 sm:h-5" />
            <span>Back to Dashboard</span>
          </button>

          <div className="mb-4 sm:mb-6">
            <div className="flex items-center gap-3 mb-3 sm:mb-4">
              <div className="bg-gradient-to-br from-indigo-500 to-indigo-600 p-3 sm:p-4 rounded-2xl shadow-lg flex-shrink-0">
                <Brain size={24} className="sm:w-8 sm:h-8 text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <h1 className="text-xl sm:text-3xl md:text-4xl font-bold text-slate-900 truncate">
                  {syllabus.name} Flashcards
                </h1>
                <p className="text-xs sm:text-sm text-slate-600 mt-1">
                  Swipe to practice
                </p>
              </div>
            </div>
            <div className="flex items-center justify-between px-1">
              <div className="text-sm sm:text-base font-medium text-slate-700">
                Card {currentIndex + 1} of {notes.length}
              </div>
              <div className="text-sm sm:text-base font-semibold text-indigo-600">
                {Math.round(((currentIndex + 1) / notes.length) * 100)}%
              </div>
            </div>
          </div>

          {/* Session Stats */}
          <div className="grid grid-cols-2 gap-3 sm:gap-4 mb-4 sm:mb-8">
            <div className="card text-center border border-indigo-100 py-3 sm:py-4">
              <div className="text-xl sm:text-2xl font-bold text-indigo-600">{masteryStats.known}</div>
              <div className="text-xs sm:text-sm text-slate-600">Known</div>
            </div>
            <div className="card text-center border border-slate-200 py-3 sm:py-4">
              <div className="text-xl sm:text-2xl font-bold text-slate-600">{masteryStats.unknown}</div>
              <div className="text-xs sm:text-sm text-slate-600">Need Review</div>
            </div>
          </div>
        </motion.div>

        {/* Swipe Instructions */}
        <div className="flex items-center justify-between mb-3 sm:mb-4 px-2 sm:px-4">
          <div className="flex items-center gap-1 sm:gap-2 text-slate-500">
            <XCircle size={16} className="sm:w-5 sm:h-5" />
            <span className="text-xs sm:text-sm font-medium">Swipe Left</span>
          </div>
          <div className="flex items-center gap-1 sm:gap-2 text-indigo-600">
            <span className="text-xs sm:text-sm font-medium">Swipe Right</span>
            <CheckCircle size={16} className="sm:w-5 sm:h-5" />
          </div>
        </div>

        {/* Flashcard */}
        <div className="relative h-[400px] sm:h-[500px] flex items-center justify-center mb-6 sm:mb-8">
          <AnimatePresence>
            {currentNote && (
              <motion.div
                key={currentNote.id}
                {...handlers}
                style={{ x, rotate, opacity }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                onDragEnd={(e, { offset, velocity }) => {
                  const swipe = Math.abs(offset.x) * velocity.x;
                  if (swipe > 10000) {
                    handleSwipe(offset.x > 0 ? 'right' : 'left');
                  } else {
                    x.set(0);
                  }
                }}
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                className="absolute w-full max-w-2xl cursor-grab active:cursor-grabbing px-2 sm:px-0"
              >
                <div
                  onClick={() => setIsFlipped(!isFlipped)}
                  className="card p-4 sm:p-8 min-h-[350px] sm:min-h-[400px] flex flex-col relative overflow-hidden"
                  style={{
                    transformStyle: 'preserve-3d',
                    transition: 'transform 0.6s',
                    transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
                  }}
                >
                  {/* Front Side - Title */}
                  <div
                    style={{
                      backfaceVisibility: 'hidden',
                      position: isFlipped ? 'absolute' : 'relative',
                      width: '100%',
                    }}
                    className="flex flex-col h-full"
                  >
                    <div className="flex items-start justify-between mb-4 sm:mb-6">
                      <span className={`px-2 sm:px-3 py-1 rounded-full text-xs font-semibold ${getMasteryColor(currentNote.mastery)}`}>
                        {getMasteryLabel(currentNote.mastery)}
                      </span>
                      <span className="text-xs sm:text-sm text-slate-500 hidden sm:block">
                        Tap to flip
                      </span>
                    </div>

                    <div className="flex-grow flex items-center justify-center px-2">
                      <h2 className="text-xl sm:text-3xl font-bold text-slate-900 text-center">
                        {currentNote.title}
                      </h2>
                    </div>

                    <div className="text-center text-slate-400 text-xs sm:text-sm mt-4 sm:mt-6">
                      Tap card to see content
                    </div>
                  </div>

                  {/* Back Side - Content */}
                  <div
                    style={{
                      backfaceVisibility: 'hidden',
                      transform: 'rotateY(180deg)',
                      position: isFlipped ? 'relative' : 'absolute',
                      width: '100%',
                    }}
                    className="flex flex-col h-full"
                  >
                    <div className="flex items-start justify-between mb-4 sm:mb-6">
                      <h3 className="text-base sm:text-xl font-bold text-indigo-600">
                        {currentNote.title}
                      </h3>
                      <span className="text-xs sm:text-sm text-slate-500 hidden sm:block">
                        Tap to flip back
                      </span>
                    </div>

                    <div className="flex-grow overflow-y-auto">
                      <p className="text-sm sm:text-base text-slate-700 leading-relaxed mb-4 sm:mb-6">
                        {currentNote.content}
                      </p>

                      {currentNote.relatedNotes.length > 0 && (
                        <div className="mt-4 sm:mt-6 pt-4 sm:pt-6 border-t border-slate-200">
                          <div className="flex items-center gap-2 mb-3">
                            <Link2 size={14} className="sm:w-4 sm:h-4 text-indigo-600" />
                            <span className="text-xs sm:text-sm font-semibold text-slate-700">
                              Related Notes:
                            </span>
                          </div>
                          <div className="flex flex-wrap gap-1.5 sm:gap-2">
                            {currentNote.relatedNotes.map(relatedId => {
                              const relatedNote = notes.find(n => n.id === relatedId);
                              return relatedNote ? (
                                <span
                                  key={relatedId}
                                  className="px-2 sm:px-3 py-1 bg-indigo-50 text-indigo-700 rounded-full text-xs font-medium hover:bg-indigo-100 transition-colors cursor-pointer"
                                >
                                  {relatedNote.title}
                                </span>
                              ) : null;
                            })}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Button Controls */}
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center px-2">
          <button
            onClick={() => handleSwipe('left')}
            className="flex items-center justify-center gap-2 px-6 sm:px-8 py-3 sm:py-4 bg-slate-200 hover:bg-slate-300 text-slate-900 rounded-xl transition-colors font-medium shadow-lg hover:shadow-xl text-sm sm:text-base"
          >
            <XCircle size={20} className="sm:w-6 sm:h-6" />
            Don&apos;t Know
          </button>
          <button
            onClick={() => handleSwipe('right')}
            className="flex items-center justify-center gap-2 px-6 sm:px-8 py-3 sm:py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl transition-colors font-medium shadow-lg hover:shadow-xl text-sm sm:text-base"
          >
            <CheckCircle size={20} className="sm:w-6 sm:h-6" />
            Know It
          </button>
        </div>
      </div>
    </div>
  );
}
