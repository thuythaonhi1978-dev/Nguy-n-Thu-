import React from 'react';
import { Sparkles, Heart } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="mt-auto border-t border-slate-800/80 bg-slate-950/80 py-6 text-center backdrop-blur-md">
      <div className="mx-auto max-w-4xl px-4">
        <p className="text-xs sm:text-sm font-extrabold uppercase tracking-widest text-emerald-400">
          “Học Văn bằng trải nghiệm – Trưởng thành từ mỗi bài học”
        </p>
        <p className="mt-1 text-[11px] text-slate-500">
          Ứng dụng học tập Ngữ văn 6 – Văn bản 1: Bài học đường đời đầu tiên (Tô Hoài)
        </p>
      </div>
    </footer>
  );
};
