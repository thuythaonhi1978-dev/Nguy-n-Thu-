import React from 'react';
import {
  Check,
  X,
  ArrowRight,
  Sparkles,
  HelpCircle,
  Award,
  Layers,
  CheckCircle2,
  AlertCircle,
  Lightbulb,
} from 'lucide-react';
import { Question } from '../types';

interface QuizCardProps {
  question: Question;
  currentIndex: number;
  totalQuestions: number;
  selectedOption: number | null;
  isAnswered: boolean;
  onSelectOption: (optionIndex: number) => void;
  onNextQuestion: () => void;
}

const OPTION_PREFIXES = ['A', 'B', 'C', 'D'];

const PRAISE_MESSAGES = [
  'Chính xác! Em nắm kiến thức bài học rất vững vàng! ✨',
  'Tuyệt vời! Câu trả lời rất chuẩn xác và sâu sắc! 👏',
  'Xuất sắc! Em có tư duy văn học rất nhạy bén! 🌟',
  'Đúng rồi! Cố gắng phát huy phong độ này nhé! 🚀',
  'Chính xác hoàn toàn! Em hiểu rất rõ nhân vật! 🏆',
];

export const QuizCard: React.FC<QuizCardProps> = ({
  question,
  currentIndex,
  totalQuestions,
  selectedOption,
  isAnswered,
  onSelectOption,
  onNextQuestion,
}) => {
  const isLastQuestion = currentIndex === totalQuestions - 1;
  const isCorrect = selectedOption !== null && selectedOption === question.answer;

  // Praise message based on index for variety
  const praiseText = PRAISE_MESSAGES[currentIndex % PRAISE_MESSAGES.length];

  // Stage Badge Styles
  const getLevelBadge = () => {
    switch (question.level) {
      case 'NHAN_BIET':
        return {
          label: 'Chặng 1: NHẬN BIẾT',
          bgColor: 'bg-cyan-500/20 text-cyan-300 border-cyan-400/40',
          indicatorColor: 'bg-cyan-400',
        };
      case 'THONG_HIEU':
        return {
          label: 'Chặng 2: THÔNG HIỂU',
          bgColor: 'bg-purple-500/20 text-purple-300 border-purple-400/40',
          indicatorColor: 'bg-purple-400',
        };
      case 'VAN_DUNG':
        return {
          label: 'Chặng 3: VẬN DỤNG',
          bgColor: 'bg-amber-500/20 text-amber-300 border-amber-400/40',
          indicatorColor: 'bg-amber-400',
        };
      default:
        return {
          label: 'ÔN TẬP',
          bgColor: 'bg-emerald-500/20 text-emerald-300 border-emerald-400/40',
          indicatorColor: 'bg-emerald-400',
        };
    }
  };

  const levelInfo = getLevelBadge();
  const progressPercent = Math.round(((currentIndex + 1) / totalQuestions) * 100);

  // Specific Base Color for each letter A, B, C, D
  // A: Blue | B: Purple | C: Orange | D: Green
  const getOptionBaseStyle = (index: number) => {
    switch (index) {
      case 0: // A - Blue (xanh dương)
        return {
          badge: 'bg-blue-600 text-white shadow-blue-500/30',
          border: 'border-blue-500/40 hover:border-blue-400',
          bg: 'bg-slate-900/90 hover:bg-blue-950/40',
          glow: 'hover:shadow-blue-500/20',
          text: 'group-hover:text-blue-200',
        };
      case 1: // B - Purple (tím)
        return {
          badge: 'bg-purple-600 text-white shadow-purple-500/30',
          border: 'border-purple-500/40 hover:border-purple-400',
          bg: 'bg-slate-900/90 hover:bg-purple-950/40',
          glow: 'hover:shadow-purple-500/20',
          text: 'group-hover:text-purple-200',
        };
      case 2: // C - Orange (cam)
        return {
          badge: 'bg-amber-500 text-slate-950 font-black shadow-amber-500/30',
          border: 'border-amber-500/40 hover:border-amber-400',
          bg: 'bg-slate-900/90 hover:bg-amber-950/40',
          glow: 'hover:shadow-amber-500/20',
          text: 'group-hover:text-amber-200',
        };
      case 3: // D - Green (xanh lá)
      default:
        return {
          badge: 'bg-emerald-600 text-white shadow-emerald-500/30',
          border: 'border-emerald-500/40 hover:border-emerald-400',
          bg: 'bg-slate-900/90 hover:bg-emerald-950/40',
          glow: 'hover:shadow-emerald-500/20',
          text: 'group-hover:text-emerald-200',
        };
    }
  };

  return (
    <div className="relative mx-auto w-full max-w-4xl px-4 py-6 sm:px-6">
      {/* Top Meta & Progress Container */}
      <div className="mb-6 rounded-2xl border border-slate-700/70 bg-slate-900/90 p-4 shadow-xl backdrop-blur-md">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
          {/* Level Badge */}
          <div className="flex items-center gap-2">
            <span
              className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1 text-xs font-black uppercase tracking-wider border shadow-sm ${levelInfo.bgColor}`}
            >
              <span className={`h-2 w-2 rounded-full ${levelInfo.indicatorColor} animate-pulse`} />
              {levelInfo.label}
            </span>
            <span className="text-xs font-bold text-slate-400">| Chủ đề: {question.topic}</span>
          </div>

          {/* Question Counter */}
          <div className="flex items-center gap-2 rounded-xl bg-slate-950/80 px-3 py-1 border border-slate-800">
            <span className="text-xs font-bold text-slate-400">Câu hỏi:</span>
            <span className="text-sm font-black text-white">
              {currentIndex + 1}
              <span className="text-slate-500">/{totalQuestions}</span>
            </span>
          </div>
        </div>

        {/* Dynamic Progress Bar */}
        <div className="relative h-2.5 w-full overflow-hidden rounded-full bg-slate-800">
          <div
            className="h-full bg-gradient-to-r from-emerald-500 via-teal-400 to-cyan-400 transition-all duration-500 ease-out shadow-sm"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* Main Question Card */}
      <div className="overflow-hidden rounded-3xl border border-emerald-500/30 bg-slate-900/90 p-6 sm:p-8 shadow-2xl backdrop-blur-xl ring-1 ring-white/10">
        {/* Question Header & Body */}
        <div className="mb-6">
          <div className="flex items-start gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-teal-700 text-white font-black text-sm shadow-md ring-1 ring-white/20">
              Q{currentIndex + 1}
            </div>
            <h2 className="text-base sm:text-xl font-bold leading-snug text-white tracking-wide">
              {question.question}
            </h2>
          </div>
        </div>

        {/* 4 Large Option Cards */}
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
          {question.options.map((optionText, optIndex) => {
            const baseStyle = getOptionBaseStyle(optIndex);
            const isThisSelected = selectedOption === optIndex;
            const isThisCorrect = optIndex === question.answer;

            let cardStateClasses = `${baseStyle.bg} ${baseStyle.border} ${baseStyle.glow} shadow-md`;
            let iconElement = null;

            if (isAnswered) {
              if (isThisCorrect) {
                // Correct answer glows vibrant green with checkmark
                cardStateClasses =
                  'border-emerald-400 bg-emerald-950/80 shadow-lg shadow-emerald-500/30 ring-2 ring-emerald-400/80 text-emerald-100';
                iconElement = (
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-emerald-500 text-white shadow-md">
                    <Check className="h-5 w-5 stroke-[3]" />
                  </div>
                );
              } else if (isThisSelected && !isThisCorrect) {
                // User picked wrong answer turns red with cross
                cardStateClasses =
                  'border-rose-500 bg-rose-950/80 shadow-lg shadow-rose-500/20 ring-2 ring-rose-500 text-rose-100';
                iconElement = (
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-rose-600 text-white shadow-md">
                    <X className="h-5 w-5 stroke-[3]" />
                  </div>
                );
              } else {
                // Other non-selected incorrect answers fade out
                cardStateClasses = 'border-slate-800/80 bg-slate-950/50 opacity-40 text-slate-400';
              }
            }

            return (
              <button
                key={optIndex}
                id={`quiz-option-${currentIndex}-${optIndex}`}
                type="button"
                disabled={isAnswered}
                onClick={() => onSelectOption(optIndex)}
                className={`group relative flex w-full items-center justify-between gap-3 rounded-2xl border p-4 text-left transition-all duration-200 ${cardStateClasses} ${
                  !isAnswered
                    ? 'cursor-pointer hover:scale-[1.015] active:scale-[0.985]'
                    : 'cursor-default'
                }`}
              >
                <div className="flex items-center gap-3.5 flex-1 min-w-0">
                  {/* Letter Badge (A, B, C, D) */}
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-sm font-black transition-transform ${
                      isAnswered && isThisCorrect
                        ? 'bg-emerald-500 text-white'
                        : isAnswered && isThisSelected
                        ? 'bg-rose-600 text-white'
                        : baseStyle.badge
                    }`}
                  >
                    {OPTION_PREFIXES[optIndex]}
                  </div>

                  {/* Option Text */}
                  <span
                    className={`text-xs sm:text-sm font-semibold leading-relaxed break-words flex-1 ${
                      isAnswered
                        ? isThisCorrect
                          ? 'text-emerald-100 font-bold'
                          : isThisSelected
                          ? 'text-rose-100 font-bold'
                          : 'text-slate-400'
                        : 'text-slate-100 ' + baseStyle.text
                    }`}
                  >
                    {optionText}
                  </span>
                </div>

                {/* Status Icon */}
                {iconElement}
              </button>
            );
          })}
        </div>

        {/* Explanation & Next Button (Shows ONLY after answering) */}
        {isAnswered && (
          <div className="mt-6 space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
            {/* Feedback Banner */}
            <div
              className={`rounded-2xl border p-4 shadow-lg ${
                isCorrect
                  ? 'border-emerald-500/50 bg-gradient-to-r from-emerald-950/90 to-teal-950/70 text-emerald-200'
                  : 'border-rose-500/50 bg-gradient-to-r from-rose-950/90 to-slate-950/80 text-rose-200'
              }`}
            >
              <div className="flex items-start gap-3">
                {isCorrect ? (
                  <CheckCircle2 className="h-6 w-6 shrink-0 text-emerald-400 mt-0.5" />
                ) : (
                  <AlertCircle className="h-6 w-6 shrink-0 text-rose-400 mt-0.5" />
                )}
                <div>
                  <h3 className="text-sm sm:text-base font-extrabold">
                    {isCorrect ? praiseText : 'Chưa chính xác rồi em nhé!'}
                  </h3>
                  <div className="mt-2 flex items-start gap-2 text-xs sm:text-sm text-slate-200">
                    <Lightbulb className="h-4 w-4 shrink-0 text-amber-400 mt-0.5" />
                    <div>
                      <span className="font-bold text-amber-300">Giải thích chi tiết: </span>
                      <span className="leading-relaxed text-slate-200">{question.explanation}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Next / Result Action Button */}
            <div className="flex justify-end pt-2">
              <button
                id="next-question-btn"
                type="button"
                onClick={onNextQuestion}
                className="group flex items-center gap-3 rounded-2xl bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 px-8 py-3.5 text-sm sm:text-base font-extrabold text-white shadow-lg shadow-emerald-500/30 transition-all duration-200 hover:scale-[1.02] hover:shadow-emerald-500/50 active:scale-[0.98] border border-emerald-300/40"
              >
                <span>{isLastQuestion ? 'XEM KẾT QUẢ' : 'CÂU TIẾP THEO'}</span>
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
