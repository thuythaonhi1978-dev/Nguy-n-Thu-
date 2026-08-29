import React, { useState, useEffect } from 'react';
import { Sparkles, Compass, CheckCircle2, User, School, GraduationCap, AlertCircle, ArrowRight, ShieldCheck, Target } from 'lucide-react';
import { StudentInfo } from '../types';

interface StartScreenProps {
  onStart: (info: StudentInfo) => void;
}

export const StartScreen: React.FC<StartScreenProps> = ({ onStart }) => {
  const [name, setName] = useState('');
  const [className, setClassName] = useState('');
  const [teacherName, setTeacherName] = useState('Cô / Thầy giáo bộ môn');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleStart = () => {
    const trimmedName = name.trim();
    const trimmedClass = className.trim();

    if (!trimmedName && !trimmedClass) {
      setErrorMsg('Em hãy điền đầy đủ Họ và tên cùng Lớp học để bắt đầu thử thách nhé!');
      return;
    }
    if (!trimmedName) {
      setErrorMsg('Em vui lòng nhập Họ và tên của mình nhé!');
      return;
    }
    if (!trimmedClass) {
      setErrorMsg('Em vui lòng nhập tên Lớp của mình nhé!');
      return;
    }

    setErrorMsg(null);
    onStart({
      name: trimmedName,
      className: trimmedClass,
      teacherName: teacherName.trim() || 'Giáo viên bộ môn',
    });
  };

  // Support Enter key submission
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Enter') {
        handleStart();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  });

  return (
    <div className="relative mx-auto w-full max-w-4xl px-4 py-8 sm:px-6">
      {/* Background glowing orbs */}
      <div className="pointer-events-none absolute -top-12 left-1/2 -z-10 h-72 w-72 -translate-x-1/2 rounded-full bg-emerald-500/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-10 right-10 -z-10 h-64 w-64 rounded-full bg-cyan-500/15 blur-3xl" />
      <div className="pointer-events-none absolute top-1/3 left-6 -z-10 h-56 w-56 rounded-full bg-purple-500/15 blur-3xl" />

      {/* Main Glassmorphism Card */}
      <div className="overflow-hidden rounded-3xl border border-emerald-500/30 bg-slate-900/80 p-6 sm:p-10 shadow-2xl backdrop-blur-xl ring-1 ring-white/10">
        {/* Top Header Badge */}
        <div className="mb-6 flex flex-wrap items-center justify-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/20 px-3.5 py-1 text-xs font-bold text-emerald-300 border border-emerald-400/30 shadow-sm">
            <Sparkles className="h-3.5 w-3.5" /> Ôn tập Ngữ văn 6 – Kết nối tri thức & Chân trời sáng tạo
          </span>
        </div>

        {/* Hero Title */}
        <div className="text-center mb-8">
          <h1 className="text-2xl sm:text-4xl md:text-5xl font-black tracking-tight text-white drop-shadow-md">
            GIA SƯ THÔNG THÁI <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 bg-clip-text text-transparent">NGỮ VĂN 6 – VB 1</span>
          </h1>
          <p className="mt-3 text-lg sm:text-2xl font-bold text-emerald-200">
            Khám phá Bài học đường đời đầu tiên
          </p>
          <p className="mt-2 text-sm sm:text-base text-slate-300 max-w-2xl mx-auto">
            Hành trình trải nghiệm và suy ngẫm cùng chàng Dế Mèn qua 15 thử thách trắc nghiệm phân hóa 3 cấp độ chuẩn mực.
          </p>
        </div>

        {/* 3 Stage Overview Cards */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 mb-8">
          <div className="rounded-2xl border border-cyan-500/30 bg-gradient-to-b from-cyan-950/40 to-slate-900/70 p-4 text-center shadow-lg transition-transform hover:-translate-y-1">
            <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/20 text-cyan-300 mb-2 border border-cyan-400/40">
              <span className="text-base font-black">1</span>
            </div>
            <h2 className="text-sm font-bold text-white">Chặng 1: NHẬN BIẾT</h2>
            <p className="text-xs text-cyan-300 font-semibold mt-0.5">5 câu hỏi cốt lõi</p>
            <p className="text-[11px] text-slate-400 mt-1">Tác giả, tác phẩm, thể loại, ngôi kể & ngoại hình nhân vật</p>
          </div>

          <div className="rounded-2xl border border-purple-500/30 bg-gradient-to-b from-purple-950/40 to-slate-900/70 p-4 text-center shadow-lg transition-transform hover:-translate-y-1">
            <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl bg-purple-500/20 text-purple-300 mb-2 border border-purple-400/40">
              <span className="text-base font-black">2</span>
            </div>
            <h2 className="text-sm font-bold text-white">Chặng 2: THÔNG HIỂU</h2>
            <p className="text-xs text-purple-300 font-semibold mt-0.5">5 câu hỏi phân tích</p>
            <p className="text-[11px] text-slate-400 mt-1">Tính cách, thái độ, nghệ thuật đồng thoại & diễn biến tâm lý</p>
          </div>

          <div className="rounded-2xl border border-amber-500/30 bg-gradient-to-b from-amber-950/40 to-slate-900/70 p-4 text-center shadow-lg transition-transform hover:-translate-y-1">
            <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/20 text-amber-300 mb-2 border border-amber-400/40">
              <span className="text-base font-black">3</span>
            </div>
            <h2 className="text-sm font-bold text-white">Chặng 3: VẬN DỤNG</h2>
            <p className="text-xs text-amber-300 font-semibold mt-0.5">5 câu hỏi tình huống</p>
            <p className="text-[11px] text-slate-400 mt-1">Bài học khiêm tốn, nhân ái, dũng cảm nhận lỗi & sửa sai</p>
          </div>
        </div>

        {/* Input Form Section */}
        <div className="rounded-2xl border border-slate-700/80 bg-slate-950/70 p-6 shadow-inner backdrop-blur-md">
          <div className="mb-4 flex items-center gap-2 border-b border-slate-800 pb-3">
            <GraduationCap className="h-5 w-5 text-emerald-400" />
            <h3 className="text-sm sm:text-base font-bold text-white">
              Thông tin học sinh tham gia thử thách
            </h3>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {/* Student Name */}
            <div>
              <label htmlFor="student-name-input" className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1.5 flex items-center gap-1.5">
                <User className="h-3.5 w-3.5 text-emerald-400" /> Họ và tên học sinh <span className="text-rose-400">*</span>
              </label>
              <input
                id="student-name-input"
                type="text"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (errorMsg) setErrorMsg(null);
                }}
                placeholder="Ví dụ: Nguyễn Văn An"
                className="w-full rounded-xl border border-slate-700 bg-slate-900/90 px-4 py-3 text-sm font-medium text-white placeholder-slate-500 shadow-sm transition-all focus:border-emerald-400 focus:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-400/30"
              />
            </div>

            {/* Class Name */}
            <div>
              <label htmlFor="student-class-input" className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1.5 flex items-center gap-1.5">
                <School className="h-3.5 w-3.5 text-cyan-400" /> Lớp <span className="text-rose-400">*</span>
              </label>
              <input
                id="student-class-input"
                type="text"
                value={className}
                onChange={(e) => {
                  setClassName(e.target.value);
                  if (errorMsg) setErrorMsg(null);
                }}
                placeholder="Ví dụ: 6A1, 6A2..."
                className="w-full rounded-xl border border-slate-700 bg-slate-900/90 px-4 py-3 text-sm font-medium text-white placeholder-slate-500 shadow-sm transition-all focus:border-cyan-400 focus:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-cyan-400/30"
              />
            </div>
          </div>

          {/* Teacher Name */}
          <div className="mt-4">
            <label htmlFor="teacher-name-input" className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1.5 flex items-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5 text-purple-400" /> Giáo viên hướng dẫn:
            </label>
            <input
              id="teacher-name-input"
              type="text"
              value={teacherName}
              onChange={(e) => setTeacherName(e.target.value)}
              placeholder="Nhập tên thầy/cô (hoặc để mặc định)"
              className="w-full rounded-xl border border-slate-700 bg-slate-900/90 px-4 py-2.5 text-sm font-medium text-slate-200 placeholder-slate-500 shadow-sm transition-all focus:border-purple-400 focus:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-purple-400/30"
            />
          </div>

          {/* Error Message Notice */}
          {errorMsg && (
            <div className="mt-4 flex items-center gap-2.5 rounded-xl border border-rose-500/40 bg-rose-950/50 p-3 text-xs sm:text-sm font-semibold text-rose-200 animate-pulse">
              <AlertCircle className="h-4 w-4 shrink-0 text-rose-400" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* Submit Button */}
          <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-ping" />
              <span>Nhấn <strong>Enter</strong> hoặc bấm nút để bắt đầu</span>
            </div>

            <button
              id="start-challenge-btn"
              type="button"
              onClick={handleStart}
              className="group relative flex w-full sm:w-auto items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 px-8 py-4 text-base font-extrabold text-white shadow-lg shadow-emerald-500/25 transition-all duration-300 hover:scale-[1.02] hover:shadow-emerald-500/40 active:scale-[0.98] border border-emerald-300/40"
            >
              <span>BẮT ĐẦU THỬ THÁCH</span>
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </div>

        {/* Feature Highlights / Rules */}
        <div className="mt-6 flex flex-wrap items-center justify-around gap-3 pt-4 border-t border-slate-800/80 text-xs text-slate-400">
          <div className="flex items-center gap-1.5">
            <CheckCircle2 className="h-4 w-4 text-emerald-400" />
            <span>15 câu hỏi trắc nghiệm chuẩn SGK</span>
          </div>
          <div className="flex items-center gap-1.5">
            <CheckCircle2 className="h-4 w-4 text-cyan-400" />
            <span>Chấm điểm & giải thích chi tiết tức thì</span>
          </div>
          <div className="flex items-center gap-1.5">
            <CheckCircle2 className="h-4 w-4 text-amber-400" />
            <span>Âm thanh & pháo hoa tương tác Web Audio</span>
          </div>
        </div>
      </div>
    </div>
  );
};
