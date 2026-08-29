import React, { useState } from 'react';
import { X, Check, AlertTriangle, Filter, BookOpen, Lightbulb, CheckCircle2, XCircle } from 'lucide-react';
import { UserAnswerRecord } from '../types';

interface ReviewModalProps {
  records: UserAnswerRecord[];
  onClose: () => void;
}

const OPTION_PREFIXES = ['A', 'B', 'C', 'D'];

export const ReviewModal: React.FC<ReviewModalProps> = ({ records, onClose }) => {
  const [filterMode, setFilterMode] = useState<'wrong_only' | 'all'>('wrong_only');

  const wrongRecords = records.filter((r) => !r.isCorrect);
  const displayedRecords = filterMode === 'wrong_only' ? wrongRecords : records;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/85 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative flex max-h-[90vh] w-full max-w-4xl flex-col rounded-3xl border border-emerald-500/30 bg-slate-900 shadow-2xl overflow-hidden ring-1 ring-white/10">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 bg-slate-950/80 px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
              <BookOpen className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-black text-white">Xem lại chi tiết câu hỏi</h2>
              <p className="text-xs text-slate-400">
                Ôn tập lại các câu trả lời và ghi nhớ kiến thức cốt lõi
              </p>
            </div>
          </div>

          <button
            id="close-review-modal-btn"
            type="button"
            onClick={onClose}
            className="rounded-xl border border-slate-700 bg-slate-800 p-2 text-slate-300 hover:bg-slate-700 hover:text-white transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Filter Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 bg-slate-900/90 px-6 py-3">
          <div className="flex items-center gap-2">
            <Filter className="h-4 w-4 text-slate-400" />
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Chế độ xem:</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setFilterMode('wrong_only')}
              className={`rounded-xl px-3 py-1.5 text-xs font-extrabold transition-all ${
                filterMode === 'wrong_only'
                  ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40 shadow-sm'
                  : 'bg-slate-800 text-slate-400 hover:bg-slate-750'
              }`}
            >
              Chỉ câu làm sai ({wrongRecords.length})
            </button>
            <button
              type="button"
              onClick={() => setFilterMode('all')}
              className={`rounded-xl px-3 py-1.5 text-xs font-extrabold transition-all ${
                filterMode === 'all'
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 shadow-sm'
                  : 'bg-slate-800 text-slate-400 hover:bg-slate-750'
              }`}
            >
              Tất cả các câu ({records.length})
            </button>
          </div>
        </div>

        {/* Content List */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {displayedRecords.length === 0 ? (
            <div className="py-12 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-500/20 text-emerald-400 mb-3 border border-emerald-500/30">
                <CheckCircle2 className="h-10 w-10" />
              </div>
              <h3 className="text-lg font-bold text-white">Xuất sắc! Em không làm sai câu nào!</h3>
              <p className="text-sm text-slate-400 mt-1">
                Em đã hoàn thành tất cả các câu hỏi với kết quả tuyệt đối 100%.
              </p>
            </div>
          ) : (
            displayedRecords.map((item, idx) => (
              <div
                key={idx}
                className={`rounded-2xl border p-5 shadow-lg ${
                  item.isCorrect
                    ? 'border-emerald-500/30 bg-slate-950/60'
                    : 'border-rose-500/30 bg-slate-950/60'
                }`}
              >
                {/* Meta */}
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2">
                    <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-slate-800 text-xs font-black text-slate-200">
                      {item.questionId}
                    </span>
                    <span className="text-xs font-bold text-cyan-400">{item.levelTitle}</span>
                  </div>

                  <div className="flex items-center gap-1.5">
                    {item.isCorrect ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-xs font-extrabold text-emerald-400 border border-emerald-500/30">
                        <Check className="h-3.5 w-3.5" /> Đúng
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 rounded-full bg-rose-500/20 px-2.5 py-0.5 text-xs font-extrabold text-rose-400 border border-rose-500/30">
                        <X className="h-3.5 w-3.5" /> Chưa đúng
                      </span>
                    )}
                  </div>
                </div>

                {/* Question */}
                <h3 className="text-sm sm:text-base font-bold text-white mb-4">
                  {item.questionText}
                </h3>

                {/* Options List */}
                <div className="space-y-2 mb-4">
                  {item.options.map((optText, optIdx) => {
                    const isSelected = item.userSelected === optIdx;
                    const isCorrectAnswer = item.correctAnswer === optIdx;

                    let rowStyle = 'border-slate-800 bg-slate-900/50 text-slate-400';
                    let badgeStyle = 'bg-slate-800 text-slate-400';

                    if (isCorrectAnswer) {
                      rowStyle = 'border-emerald-500/60 bg-emerald-950/40 text-emerald-200 font-bold';
                      badgeStyle = 'bg-emerald-500 text-white';
                    } else if (isSelected && !item.isCorrect) {
                      rowStyle = 'border-rose-500/60 bg-rose-950/40 text-rose-200 line-through';
                      badgeStyle = 'bg-rose-600 text-white';
                    }

                    return (
                      <div
                        key={optIdx}
                        className={`flex items-center justify-between rounded-xl border p-3 text-xs sm:text-sm ${rowStyle}`}
                      >
                        <div className="flex items-center gap-3">
                          <span
                            className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-black ${badgeStyle}`}
                          >
                            {OPTION_PREFIXES[optIdx]}
                          </span>
                          <span>{optText}</span>
                        </div>
                        {isCorrectAnswer && (
                          <span className="text-[11px] font-bold text-emerald-400 uppercase tracking-wider">
                            Đáp án đúng
                          </span>
                        )}
                        {isSelected && !item.isCorrect && (
                          <span className="text-[11px] font-bold text-rose-400 uppercase tracking-wider">
                            Em đã chọn
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Explanation */}
                <div className="flex items-start gap-2 rounded-xl bg-slate-900/90 border border-slate-800 p-3 text-xs sm:text-sm text-slate-300">
                  <Lightbulb className="h-4 w-4 shrink-0 text-amber-400 mt-0.5" />
                  <div>
                    <strong className="text-amber-300">Lời giải thích: </strong>
                    <span className="text-slate-200 leading-relaxed">{item.explanation}</span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="border-t border-slate-800 bg-slate-950/90 px-6 py-4 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl bg-slate-800 px-6 py-2.5 text-sm font-bold text-white hover:bg-slate-700 transition-colors"
          >
            Đóng cửa sổ
          </button>
        </div>
      </div>
    </div>
  );
};
