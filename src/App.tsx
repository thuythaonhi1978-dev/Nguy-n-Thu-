import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { StartScreen } from './components/StartScreen';
import { QuizCard } from './components/QuizCard';
import { ResultScreen } from './components/ResultScreen';
import { ReviewModal } from './components/ReviewModal';
import { PrintCertificate } from './components/PrintCertificate';
import { Footer } from './components/Footer';
import { FireworksCanvas } from './components/FireworksCanvas';
import { getPreparedQuiz } from './data/questions';
import { StudentInfo, Question, UserAnswerRecord } from './types';
import {
  playCorrectSound,
  playIncorrectSound,
  playVictorySound,
  playClickSound,
  setAudioMuted,
  getAudioMuted,
} from './utils/audio';

type ScreenMode = 'start' | 'quiz' | 'result';

export default function App() {
  const [screen, setScreen] = useState<ScreenMode>('start');
  const [studentInfo, setStudentInfo] = useState<StudentInfo | null>(null);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [records, setRecords] = useState<UserAnswerRecord[]>([]);
  const [isMuted, setIsMuted] = useState(false);
  const [isReviewOpen, setIsReviewOpen] = useState(false);
  const [fireworksMode, setFireworksMode] = useState<'celebrate' | 'burst' | 'idle'>('idle');
  const [fireworksTrigger, setFireworksTrigger] = useState(0);

  // Toggle Mute
  const handleToggleMute = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    setAudioMuted(nextMuted);
  };

  // Start Quiz
  const handleStart = (info: StudentInfo) => {
    playClickSound();
    setStudentInfo(info);
    const prepared = getPreparedQuiz();
    setQuestions(prepared);
    setCurrentIndex(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setScore(0);
    setRecords([]);
    setFireworksMode('idle');
    setScreen('quiz');
  };

  // Select Option
  const handleSelectOption = (optIndex: number) => {
    if (isAnswered || !questions[currentIndex]) return;

    setSelectedOption(optIndex);
    setIsAnswered(true);

    const currentQ = questions[currentIndex];
    const isCorrect = optIndex === currentQ.answer;

    if (isCorrect) {
      setScore((prev) => prev + 1);
      playCorrectSound();
      setFireworksMode('burst');
      setFireworksTrigger((prev) => prev + 1);
    } else {
      playIncorrectSound();
    }

    // Save record
    const newRecord: UserAnswerRecord = {
      questionId: currentIndex + 1,
      questionText: currentQ.question,
      options: currentQ.options,
      userSelected: optIndex,
      correctAnswer: currentQ.answer,
      isCorrect,
      explanation: currentQ.explanation,
      level: currentQ.level,
      levelTitle: currentQ.levelTitle,
    };

    setRecords((prev) => [...prev, newRecord]);
  };

  // Next Question or Finish
  const handleNextQuestion = () => {
    playClickSound();
    setFireworksMode('idle');

    if (currentIndex < questions.length - 1) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      // Completed quiz!
      setScreen('result');
      const finalScore = score + (selectedOption === questions[currentIndex]?.answer ? 0 : 0);
      if (finalScore >= 13) {
        setFireworksMode('celebrate');
        setFireworksTrigger((prev) => prev + 1);
        playVictorySound();
      }
    }
  };

  // Restart Quiz
  const handleRestart = () => {
    playClickSound();
    const prepared = getPreparedQuiz();
    setQuestions(prepared);
    setCurrentIndex(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setScore(0);
    setRecords([]);
    setFireworksMode('idle');
    setScreen('quiz');
  };

  // Trigger Print
  const handlePrint = () => {
    playClickSound();
    window.print();
  };

  // Calculate Breakdown for Print Certificate
  const stageBreakdown = {
    nhanBiet: {
      correct: records.filter((r) => r.level === 'NHAN_BIET' && r.isCorrect).length,
      total: records.filter((r) => r.level === 'NHAN_BIET').length || 5,
    },
    thongHieu: {
      correct: records.filter((r) => r.level === 'THONG_HIEU' && r.isCorrect).length,
      total: records.filter((r) => r.level === 'THONG_HIEU').length || 5,
    },
    vanDung: {
      correct: records.filter((r) => r.level === 'VAN_DUNG' && r.isCorrect).length,
      total: records.filter((r) => r.level === 'VAN_DUNG').length || 5,
    },
  };

  const getRatingSummary = () => {
    if (score >= 13) {
      return {
        tier: 'XUẤT SẮC',
        comment: 'Em là nhà khám phá văn học tài năng! Nắm chắc toàn bộ văn bản và vận dụng sâu sắc.',
      };
    }
    if (score >= 10) {
      return {
        tier: 'RẤT TỐT',
        comment: 'Em đã nắm khá chắc bài học! Hiểu rõ tư tưởng tác phẩm và bài học nhân sinh.',
      };
    }
    if (score >= 7) {
      return {
        tier: 'HOÀN THÀNH',
        comment: 'Em hãy ôn thêm một chút nhé! Chú ý các chi tiết nghệ thuật và bài học vận dụng.',
      };
    }
    return {
      tier: 'CỐ GẮNG THÊM',
      comment: 'Mỗi lần luyện tập là một bước tiến! Hãy đọc kỹ lại văn bản và thử sức lại nhé!',
    };
  };

  return (
    <div className="relative min-h-screen bg-slate-950 text-slate-100 flex flex-col antialiased selection:bg-emerald-500 selection:text-white">
      {/* Background Neon Gradients */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden print:hidden">
        <div className="absolute -top-40 left-1/4 h-96 w-96 rounded-full bg-emerald-600/10 blur-[120px]" />
        <div className="absolute top-1/3 -right-20 h-96 w-96 rounded-full bg-teal-600/10 blur-[120px]" />
        <div className="absolute -bottom-20 left-1/3 h-96 w-96 rounded-full bg-cyan-600/10 blur-[120px]" />
      </div>

      {/* Self-contained Canvas Fireworks System */}
      <FireworksCanvas mode={fireworksMode} triggerCount={fireworksTrigger} />

      {/* App Header */}
      <div className="print:hidden">
        <Header
          studentInfo={studentInfo}
          score={score}
          totalAnswered={records.length}
          totalQuestions={questions.length || 15}
          isMuted={isMuted}
          onToggleMute={handleToggleMute}
          inQuiz={screen === 'quiz'}
        />
      </div>

      {/* Main Content Area */}
      <main className="relative z-10 flex-1 flex flex-col justify-center py-4 print:hidden">
        {screen === 'start' && <StartScreen onStart={handleStart} />}

        {screen === 'quiz' && questions[currentIndex] && (
          <QuizCard
            question={questions[currentIndex]}
            currentIndex={currentIndex}
            totalQuestions={questions.length}
            selectedOption={selectedOption}
            isAnswered={isAnswered}
            onSelectOption={handleSelectOption}
            onNextQuestion={handleNextQuestion}
          />
        )}

        {screen === 'result' && studentInfo && (
          <ResultScreen
            studentInfo={studentInfo}
            score={score}
            totalQuestions={questions.length || 15}
            records={records}
            onRestart={handleRestart}
            onOpenReview={() => setIsReviewOpen(true)}
            onPrint={handlePrint}
          />
        )}
      </main>

      {/* Review Modal */}
      {isReviewOpen && (
        <ReviewModal records={records} onClose={() => setIsReviewOpen(false)} />
      )}

      {/* Dedicated Printable Certificate (Shows only on window.print()) */}
      {studentInfo && (
        <PrintCertificate
          studentInfo={studentInfo}
          score={score}
          totalQuestions={questions.length || 15}
          records={records}
          stageBreakdown={stageBreakdown}
          ratingText={getRatingSummary()}
        />
      )}

      {/* App Footer */}
      <div className="print:hidden">
        <Footer />
      </div>
    </div>
  );
}
