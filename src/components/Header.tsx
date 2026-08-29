import React from 'react';
import { Volume2, VolumeX, BookOpen, Sparkles, Award } from 'lucide-react';
import { StudentInfo } from '../types';

interface HeaderProps {
  studentInfo: StudentInfo | null;
  score: number;
  totalAnswered: number;
  totalQuestions: number;
  isMuted: boolean;
  onToggleMute: () => void;
  inQuiz: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  studentInfo,
  score,
  totalAnswered,
  totalQuestions,
  isMuted,
  onToggleMute,
  inQuiz,
}) => {
  return (
    <header className="sticky top-0 z-30 w-full border-b border-emerald-500/20 bg-slate-950/80 backdrop-blur-md shadow-lg shadow-emerald-950/20">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        {/* Brand & Titles */}
        <div className="flex items-center space-x-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-400 via-teal-500 to-cyan-600 shadow-md shadow-emerald-500/30 ring-1 ring-emerald-300/40">
            <BookOpen className="h-6 w-6 text-white" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="inline-flex items-center rounded-md bg-emerald-500/15 px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider text-emerald-300 border border-emerald-500/30">
                Ngữ Văn 6
              </span>
              <h1 className="text-sm font-extrabold tracking-tight text-white sm:text-base md:text-lg">
                GIA SƯ THÔNG THÁI <span className="text-emerald-400">– VB 1</span>
              </h1>
            </div>
            <p className="text-xs font-medium text-slate-300 sm:text-sm">
              Khám phá Bài học đường đời đầu tiên
            </p>
          </div>
        </div>

        {/* Right Info & Audio Toggle */}
        <div className="flex items-center space-x-2 sm:space-x-4">
          {inQuiz && studentInfo && (
            <div className="hidden sm:flex items-center space-x-2 rounded-xl bg-slate-900/90 px-3 py-1.5 border border-slate-700/60 shadow-inner">
              <div className="text-right">
                <p className="text-xs font-bold text-slate-200">{studentInfo.name}</p>
                <p className="text-[11px] font-semibold text-emerald-400">Lớp: {studentInfo.className}</p>
              </div>
            </div>
          )}

          {inQuiz && (
            <div className="flex items-center space-x-1.5 rounded-xl bg-gradient-to-r from-emerald-950/80 to-slate-900 px-3 py-1.5 border border-emerald-500/30 shadow-md">
              <Award className="h-4 w-4 text-amber-400" />
              <span className="text-xs font-medium text-slate-300">Điểm:</span>
              <span className="text-sm font-black text-amber-300">{score}</span>
              <span className="text-xs font-medium text-slate-400">/{totalQuestions}</span>
            </div>
          )}

          <button
            id="audio-toggle-btn"
            type="button"
            onClick={onToggleMute}
            className={`flex h-10 w-10 items-center justify-center rounded-xl border transition-all duration-200 ${
              isMuted
                ? 'border-slate-700 bg-slate-800 text-slate-400 hover:bg-slate-750 hover:text-slate-200'
                : 'border-emerald-500/40 bg-emerald-950/60 text-emerald-300 hover:bg-emerald-900/60 hover:text-emerald-200 shadow-sm shadow-emerald-500/20'
            }`}
            title={isMuted ? 'Bật âm thanh' : 'Tắt âm thanh'}
            aria-label={isMuted ? 'Bật âm thanh' : 'Tắt âm thanh'}
          >
            {isMuted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
          </button>
        </div>
      </div>
    </header>
  );
};
