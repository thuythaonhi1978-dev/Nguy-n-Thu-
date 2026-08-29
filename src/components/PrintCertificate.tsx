import React from 'react';
import { StudentInfo, UserAnswerRecord } from '../types';

interface PrintCertificateProps {
  studentInfo: StudentInfo;
  score: number;
  totalQuestions: number;
  records: UserAnswerRecord[];
  stageBreakdown: {
    nhanBiet: { correct: number; total: number };
    thongHieu: { correct: number; total: number };
    vanDung: { correct: number; total: number };
  };
  ratingText: {
    tier: string;
    comment: string;
  };
}

export const PrintCertificate: React.FC<PrintCertificateProps> = ({
  studentInfo,
  score,
  totalQuestions,
  records,
  stageBreakdown,
  ratingText,
}) => {
  const score10 = ((score / totalQuestions) * 10).toFixed(1);
  const percentage = Math.round((score / totalQuestions) * 100);
  const wrongCount = totalQuestions - score;

  const today = new Date();
  const dateFormatted = `Ngày ${today.getDate()} tháng ${today.getMonth() + 1} năm ${today.getFullYear()}`;

  return (
    <div className="hidden print:block font-sans text-slate-900 bg-white p-8 max-w-4xl mx-auto">
      {/* Decorative Border Frame */}
      <div className="border-4 border-double border-emerald-800 p-6 rounded-2xl">
        {/* Header */}
        <div className="text-center pb-4 border-b-2 border-emerald-700">
          <p className="text-xs uppercase font-bold tracking-widest text-emerald-800">
            HỆ THỐNG ÔN TẬP VÀ ĐÁNH GIÁ NĂNG LỰC NGỮ VĂN 6
          </p>
          <h1 className="text-2xl font-black uppercase text-emerald-900 mt-1">
            PHIẾU BÁO CÁO KẾT QUẢ ÔN TẬP
          </h1>
          <h2 className="text-lg font-bold text-slate-800">
            GIA SƯ THÔNG THÁI NGỮ VĂN 6 – VB 1: BÀI HỌC ĐƯỜNG ĐỜI ĐẦU TIÊN
          </h2>
          <p className="text-xs italic text-slate-600 mt-1">
            (Tác phẩm "Dế Mèn phiêu lưu ký" – Nhà văn Tô Hoài)
          </p>
        </div>

        {/* Student Info Box */}
        <div className="my-6 grid grid-cols-2 gap-4 bg-slate-50 p-4 rounded-xl border border-slate-300 text-sm">
          <div>
            <p className="font-semibold text-slate-700">
              Họ và tên học sinh: <span className="font-bold text-slate-950 text-base">{studentInfo.name}</span>
            </p>
            <p className="font-semibold text-slate-700 mt-1">
              Lớp: <span className="font-bold text-slate-950">{studentInfo.className}</span>
            </p>
          </div>
          <div>
            <p className="font-semibold text-slate-700">
              Giáo viên hướng dẫn: <span className="font-bold text-slate-950">{studentInfo.teacherName}</span>
            </p>
            <p className="font-semibold text-slate-700 mt-1">
              Thời gian thực hiện: <span className="font-medium text-slate-900">{dateFormatted}</span>
            </p>
          </div>
        </div>

        {/* Score Summary Grid */}
        <div className="mb-6 grid grid-cols-4 gap-3 text-center">
          <div className="bg-emerald-50 border border-emerald-300 p-3 rounded-xl">
            <p className="text-xs font-bold uppercase text-emerald-800">Điểm số (Thang 10)</p>
            <p className="text-2xl font-black text-emerald-900 mt-1">{score10} / 10</p>
          </div>
          <div className="bg-blue-50 border border-blue-300 p-3 rounded-xl">
            <p className="text-xs font-bold uppercase text-blue-800">Số câu đúng</p>
            <p className="text-2xl font-black text-blue-900 mt-1">{score} / {totalQuestions}</p>
          </div>
          <div className="bg-amber-50 border border-amber-300 p-3 rounded-xl">
            <p className="text-xs font-bold uppercase text-amber-800">Tỉ lệ chính xác</p>
            <p className="text-2xl font-black text-amber-900 mt-1">{percentage}%</p>
          </div>
          <div className="bg-rose-50 border border-rose-300 p-3 rounded-xl">
            <p className="text-xs font-bold uppercase text-rose-800">Số câu chưa đúng</p>
            <p className="text-2xl font-black text-rose-900 mt-1">{wrongCount}</p>
          </div>
        </div>

        {/* Stage Breakdown Table */}
        <div className="mb-6">
          <h3 className="text-sm font-black uppercase text-slate-900 mb-2">
            Đánh giá năng lực theo từng cấp độ nhận thức:
          </h3>
          <table className="w-full text-left border-collapse border border-slate-300 text-sm">
            <thead>
              <tr className="bg-emerald-800 text-white font-bold">
                <th className="border border-slate-300 p-2 text-center w-16">STT</th>
                <th className="border border-slate-300 p-2">Mức độ nhận thức</th>
                <th className="border border-slate-300 p-2 text-center w-28">Số câu đúng</th>
                <th className="border border-slate-300 p-2 text-center w-32">Tỉ lệ đạt</th>
                <th className="border border-slate-300 p-2">Nhận xét chuyên môn</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-slate-300 p-2 text-center font-bold">1</td>
                <td className="border border-slate-300 p-2 font-bold text-cyan-900">
                  Chặng 1: NHẬN BIẾT
                </td>
                <td className="border border-slate-300 p-2 text-center font-bold">
                  {stageBreakdown.nhanBiet.correct} / {stageBreakdown.nhanBiet.total}
                </td>
                <td className="border border-slate-300 p-2 text-center font-semibold">
                  {Math.round((stageBreakdown.nhanBiet.correct / stageBreakdown.nhanBiet.total) * 100)}%
                </td>
                <td className="border border-slate-300 p-2 text-xs">
                  Nắm vững tác giả, tác phẩm, thể loại đồng thoại, ngôi kể và chi tiết chân dung nhân vật.
                </td>
              </tr>
              <tr className="bg-slate-50">
                <td className="border border-slate-300 p-2 text-center font-bold">2</td>
                <td className="border border-slate-300 p-2 font-bold text-purple-900">
                  Chặng 2: THÔNG HIỂU
                </td>
                <td className="border border-slate-300 p-2 text-center font-bold">
                  {stageBreakdown.thongHieu.correct} / {stageBreakdown.thongHieu.total}
                </td>
                <td className="border border-slate-300 p-2 text-center font-semibold">
                  {Math.round((stageBreakdown.thongHieu.correct / stageBreakdown.thongHieu.total) * 100)}%
                </td>
                <td className="border border-slate-300 p-2 text-xs">
                  Hiểu rõ tính cách, nghệ thuật từ láy nhân hóa, diễn biến tâm lý và lời khuyên thức tỉnh.
                </td>
              </tr>
              <tr>
                <td className="border border-slate-300 p-2 text-center font-bold">3</td>
                <td className="border border-slate-300 p-2 font-bold text-amber-900">
                  Chặng 3: VẬN DỤNG
                </td>
                <td className="border border-slate-300 p-2 text-center font-bold">
                  {stageBreakdown.vanDung.correct} / {stageBreakdown.vanDung.total}
                </td>
                <td className="border border-slate-300 p-2 text-center font-semibold">
                  {Math.round((stageBreakdown.vanDung.correct / stageBreakdown.vanDung.total) * 100)}%
                </td>
                <td className="border border-slate-300 p-2 text-xs">
                  Vận dụng bài học khiêm tốn, lòng nhân ái, sự sẻ chia và tinh thần dũng cảm sửa sai vào đời sống.
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Evaluation & Feedback */}
        <div className="mb-6 p-4 rounded-xl border border-emerald-300 bg-emerald-50/50">
          <p className="text-sm font-bold text-emerald-950">
            XẾP LOẠI: <span className="text-base uppercase text-emerald-900">{ratingText.tier}</span>
          </p>
          <p className="text-sm text-slate-800 mt-1 italic">
            "{ratingText.comment}"
          </p>
        </div>

        {/* Signatures */}
        <div className="grid grid-cols-3 text-center text-xs mt-8 pt-4 border-t border-slate-300">
          <div>
            <p className="font-bold uppercase text-slate-800">Học sinh ký tên</p>
            <p className="italic text-slate-500 mt-12">{studentInfo.name}</p>
          </div>
          <div>
            <p className="font-bold uppercase text-slate-800">Phụ huynh học sinh</p>
            <p className="italic text-slate-500 mt-12">(Ký và ghi rõ họ tên)</p>
          </div>
          <div>
            <p className="font-bold uppercase text-slate-800">Giáo viên chấm duyệt</p>
            <p className="italic text-slate-500 mt-12">{studentInfo.teacherName}</p>
          </div>
        </div>

        {/* Footer Motto */}
        <div className="text-center mt-6 pt-3 border-t border-slate-200">
          <p className="text-xs font-extrabold uppercase tracking-widest text-emerald-800">
            Học Văn bằng trải nghiệm – Trưởng thành từ mỗi bài học
          </p>
        </div>
      </div>
    </div>
  );
};
