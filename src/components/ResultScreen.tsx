import React from 'react';
import {
  RotateCcw,
  Printer,
  FileQuestion,
  Trophy,
  Star,
  CheckCircle2,
  XCircle,
  Percent,
  Sparkles,
  Award,
  BookCheck,
  Flame,
} from 'lucide-react';
import { StudentInfo, UserAnswerRecord } from '../types';

interface ResultScreenProps {
  studentInfo: StudentInfo;
  score: number;
  totalQuestions: number;
  records: UserAnswerRecord[];
  onRestart: () => void;
  onOpenReview: () => void;
  onPrint: () => void;
}

export const ResultScreen: React.FC<ResultScreenProps> = ({
  studentInfo,
  score,
  totalQuestions,
  records,
  onRestart,
  onOpenReview,
  onPrint,
}) => {
  const score10 = Number(((score / totalQuestions) * 10).toFixed(1));
  const percentage = Math.round((score / totalQuestions) * 100);
  const wrongCount = totalQuestions - score;
  const isStarAward = score >= 13;

  // Breakdown calculation
  const nhanBietRecords = records.filter((r) => r.level === 'NHAN_BIET');
  const thongHieuRecords = records.filter((r) => r.level === 'THONG_HIEU');
  const vanDungRecords = records.filter((r) => r.level === 'VAN_DUNG');

  const nhanBietCorrect = nhanBietRecords.filter((r) => r.isCorrect).length;
  const thongHieuCorrect = thongHieuRecords.filter((r) => r.isCorrect).length;
  const vanDungCorrect = vanDungRecords.filter((r) => r.isCorrect).length;

  // Rating and feedback text
  const getRatingInfo = () => {
    if (score >= 13) {
      return {
        tier: 'XUẤT SẮC',
        message: 'XUẤT SẮC – Em là nhà khám phá văn học tài năng!',
        badgeClass: 'from-amber-400 via-yellow-300 to-amber-500 text-slate-950 border-amber-300',
        textColor: 'text-amber-300',
      };
    }
    if (score >= 10) {
      return {
        tier: 'RẤT TỐT',
        message: 'RẤT TỐT – Em đã nắm khá chắc bài học!',
        badgeClass: 'from-emerald-400 via-teal-300 to-emerald-500 text-slate-950 border-emerald-300',
        textColor: 'text-emerald-300',
      };
    }
    if (score >= 7) {
      return {
        tier: 'HOÀN THÀNH',
        message: 'HOÀN THÀNH – Em hãy ôn thêm một chút nhé!',
        badgeClass: 'from-blue-400 via-cyan-300 to-blue-500 text-slate-950 border-blue-300',
        textColor: 'text-cyan-300',
      };
    }
    return {
      tier: 'CỐ GẮNG THÊM',
      message: 'CỐ GẮNG THÊM – Mỗi lần luyện tập là một bước tiến!',
      badgeClass: 'from-purple-400 via-pink-300 to-purple-500 text-slate-950 border-purple-300',
      textColor: 'text-purple-300',
    };
  };

  const rating = getRatingInfo();

  return (
    <div className="relative mx-auto w-full max-w-4xl px-4 py-8 sm:px-6">
      {/* 3D Glassmorphism Result Container */}
      <div className="overflow-hidden rounded-3xl border border-emerald-500/30 bg-slate-900/90 p-6 sm:p-10 shadow-2xl backdrop-blur-xl ring-1 ring-white/10">
        {/* Star Badge for >= 13 */}
        {isStarAward && (
          <div className="mb-6 flex flex-col items-center justify-center animate-bounce duration-1000">
            <div className="relative flex items-center gap-2 rounded-2xl bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-500 px-6 py-2.5 text-slate-950 font-black shadow-lg shadow-amber-500/40 ring-4 ring-amber-300/50">
              <Star className="h-6 w-6 fill-current animate-spin" style={{ animationDuration: '6s' }} />
              <span className="text-sm sm:text-base uppercase tracking-wider">
                HUY HIỆU DANH DỰ: NGÔI SAO VĂN HỌC
              </span>
              <Sparkles className="h-6 w-6 fill-current" />
            </div>
          </div>
        )}

        {/* Student Meta Header */}
        <div className="text-center mb-8 border-b border-slate-800 pb-6">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/20 px-4 py-1 text-xs font-black uppercase tracking-wider text-emerald-300 border border-emerald-500/30 mb-2">
            <Trophy className="h-4 w-4" /> Báo cáo tổng kết thử thách
          </span>
          <h1 className="text-2xl sm:text-4xl font-black text-white">
            KẾT QUẢ ÔN TẬP VĂN BẢN 1
          </h1>
          <p className="text-sm sm:text-base font-medium text-slate-300 mt-1">
            Học sinh: <strong className="text-emerald-400">{studentInfo.name}</strong> — Lớp:{' '}
            <strong className="text-cyan-400">{studentInfo.className}</strong>
          </p>
        </div>

        {/* Big Score Displays */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 mb-8">
          {/* 10-scale Score */}
          <div className="rounded-2xl border border-amber-500/40 bg-gradient-to-b from-amber-950/40 to-slate-950/80 p-4 text-center shadow-lg">
            <p className="text-xs font-bold uppercase tracking-wider text-amber-400">Điểm số (Thang 10)</p>
            <p className="mt-1 text-3xl sm:text-4xl font-black text-amber-300">
              {score10}
              <span className="text-xs font-semibold text-slate-500">/10</span>
            </p>
          </div>

          {/* Correct Count */}
          <div className="rounded-2xl border border-emerald-500/40 bg-gradient-to-b from-emerald-950/40 to-slate-950/80 p-4 text-center shadow-lg">
            <p className="text-xs font-bold uppercase tracking-wider text-emerald-400">Số câu đúng</p>
            <p className="mt-1 text-3xl sm:text-4xl font-black text-emerald-300">
              {score}
              <span className="text-xs font-semibold text-slate-500">/{totalQuestions}</span>
            </p>
          </div>

          {/* Wrong Count */}
          <div className="rounded-2xl border border-rose-500/40 bg-gradient-to-b from-rose-950/40 to-slate-950/80 p-4 text-center shadow-lg">
            <p className="text-xs font-bold uppercase tracking-wider text-rose-400">Số câu chưa đúng</p>
            <p className="mt-1 text-3xl sm:text-4xl font-black text-rose-300">{wrongCount}</p>
          </div>

          {/* Percentage */}
          <div className="rounded-2xl border border-cyan-500/40 bg-gradient-to-b from-cyan-950/40 to-slate-950/80 p-4 text-center shadow-lg">
            <p className="text-xs font-bold uppercase tracking-wider text-cyan-400">Tỉ lệ hoàn thành</p>
            <p className="mt-1 text-3xl sm:text-4xl font-black text-cyan-300">{percentage}%</p>
          </div>
        </div>

        {/* Rating Message Box */}
        <div className="mb-8 rounded-2xl border border-slate-700/80 bg-slate-950/80 p-5 text-center shadow-inner">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">Xếp loại & Đánh giá</p>
          <h2 className={`text-lg sm:text-2xl font-black ${rating.textColor}`}>
            {rating.message}
          </h2>
        </div>

        {/* 3 Stage Breakdown Cards */}
        <div className="mb-8">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-2">
            <BookCheck className="h-4 w-4 text-emerald-400" /> Kết quả chi tiết theo 3 mức độ nhận thức:
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
            {/* Nhận biết */}
            <div className="rounded-2xl border border-cyan-500/30 bg-slate-950/60 p-4 shadow-md">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-cyan-300">Chặng 1: NHẬN BIẾT</span>
                <span className="text-xs font-black text-cyan-400">
                  {nhanBietCorrect}/{nhanBietRecords.length}
                </span>
              </div>
              <div className="h-2 w-full rounded-full bg-slate-800 overflow-hidden">
                <div
                  className="h-full bg-cyan-400"
                  style={{
                    width: `${Math.round((nhanBietCorrect / (nhanBietRecords.length || 1)) * 100)}%`,
                  }}
                />
              </div>
              <p className="text-[11px] text-slate-400 mt-2">
                Tác giả, tác phẩm, thể loại đồng thoại & ngoại hình nhân vật
              </p>
            </div>

            {/* Thông hiểu */}
            <div className="rounded-2xl border border-purple-500/30 bg-slate-950/60 p-4 shadow-md">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-purple-300">Chặng 2: THÔNG HIỂU</span>
                <span className="text-xs font-black text-purple-400">
                  {thongHieuCorrect}/{thongHieuRecords.length}
                </span>
              </div>
              <div className="h-2 w-full rounded-full bg-slate-800 overflow-hidden">
                <div
                  className="h-full bg-purple-400"
                  style={{
                    width: `${Math.round((thongHieuCorrect / (thongHieuRecords.length || 1)) * 100)}%`,
                  }}
                />
              </div>
              <p className="text-[11px] text-slate-400 mt-2">
                Tính cách, thái độ, nghệ thuật từ láy & chuyển biến tâm lý
              </p>
            </div>

            {/* Vận dụng */}
            <div className="rounded-2xl border border-amber-500/30 bg-slate-950/60 p-4 shadow-md">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-amber-300">Chặng 3: VẬN DỤNG</span>
                <span className="text-xs font-black text-amber-400">
                  {vanDungCorrect}/{vanDungRecords.length}
                </span>
              </div>
              <div className="h-2 w-full rounded-full bg-slate-800 overflow-hidden">
                <div
                  className="h-full bg-amber-400"
                  style={{
                    width: `${Math.round((vanDungCorrect / (vanDungRecords.length || 1)) * 100)}%`,
                  }}
                />
              </div>
              <p className="text-[11px] text-slate-400 mt-2">
                Bài học khiêm tốn, lòng nhân ái & dũng cảm sửa sai thực tế
              </p>
            </div>
          </div>
        </div>

        {/* 3 Main Action Buttons */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
          {/* LÀM LẠI */}
          <button
            id="restart-quiz-btn"
            type="button"
            onClick={onRestart}
            className="flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 px-6 py-3.5 text-sm sm:text-base font-extrabold text-white shadow-lg shadow-emerald-600/30 hover:scale-[1.02] active:scale-[0.98] transition-all border border-emerald-400/40"
          >
            <RotateCcw className="h-5 w-5" />
            <span>LÀM LẠI</span>
          </button>

          {/* XEM LẠI CÂU SAI */}
          <button
            id="review-wrong-answers-btn"
            type="button"
            onClick={onOpenReview}
            className="flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-purple-600 to-indigo-600 px-6 py-3.5 text-sm sm:text-base font-extrabold text-white shadow-lg shadow-purple-600/30 hover:scale-[1.02] active:scale-[0.98] transition-all border border-purple-400/40"
          >
            <FileQuestion className="h-5 w-5" />
            <span>XEM LẠI CÂU SAI</span>
          </button>

          {/* IN KẾT QUẢ */}
          <button
            id="print-certificate-btn"
            type="button"
            onClick={onPrint}
            className="flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-slate-800 to-slate-700 px-6 py-3.5 text-sm sm:text-base font-extrabold text-slate-100 shadow-lg hover:bg-slate-750 hover:scale-[1.02] active:scale-[0.98] transition-all border border-slate-600"
          >
            <Printer className="h-5 w-5" />
            <span>IN KẾT QUẢ</span>
          </button>
        </div>
      </div>
    </div>
  );
};
