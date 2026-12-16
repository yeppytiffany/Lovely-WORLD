import React, { useMemo, useRef, useState } from 'react';
import { QUIZ_BANK } from '../data/quizBank';
import { QuizCategory, QuizQuestion } from '../types';

interface ExperienceTestScreenProps {
  quizAnswers: Record<string, number>;
  onSelectAnswer: (questionId: string, optionIndex: number) => void;
}

const CATEGORY_CHIPS: { id: QuizCategory; label: string }[] = [
  { id: 'money', label: '金錢控管節奏 (8)' },
  { id: 'security', label: '安全感與依附 (8)' },
  { id: 'material', label: '物質與消費觀 (8)' },
  { id: 'all', label: '全部綜合 (24)' },
];

const MODULES = [
  {
    id: 'money' as const,
    title: '金錢控管與支出節奏',
    countLabel: '8 題實景',
    description: '涵蓋共同錢包、大額消費報備、緊急預備金與理財透明度，對齊兩人的金錢安全邊界。',
    testedLabel: '1,680 對情侶測試過',
  },
  {
    id: 'security' as const,
    title: '安全感與依附界線',
    countLabel: '8 題實景',
    description: '針對已讀不回、聚會報備、前任界線與吵架冷靜期，找出彼此最舒服的安心距離。',
    testedLabel: '2,140 對情侶測試過',
  },
  {
    id: 'material' as const,
    title: '物質期待與消費觀',
    countLabel: '8 題實景',
    description: '從節日禮物預算、旅行住宿標準到儲蓄與享樂比例，減少「我覺得浪費、你覺得值得」的落差。',
    testedLabel: '1,310 對情侶測試過',
  },
];

export const ExperienceTestScreen: React.FC<ExperienceTestScreenProps> = ({
  quizAnswers,
  onSelectAnswer,
}) => {
  const [category, setCategory] = useState<QuizCategory>('money');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showSummary, setShowSummary] = useState(false);
  const activeQuizRef = useRef<HTMLElement | null>(null);

  const activeList: QuizQuestion[] = useMemo(() => {
    if (category === 'all') {
      return [...QUIZ_BANK.money, ...QUIZ_BANK.security, ...QUIZ_BANK.material];
    }
    return QUIZ_BANK[category];
  }, [category]);

  const currentQuestion = activeList[currentIndex] || activeList[0];
  const selectedOpt = quizAnswers[currentQuestion.id] ?? 0;

  const numStr = String(currentIndex + 1).padStart(2, '0');
  const totalStr = String(activeList.length).padStart(2, '0');
  const progressPercent = ((currentIndex + 1) / activeList.length) * 100;

  const switchCategory = (nextCat: QuizCategory, scroll = false) => {
    setCategory(nextCat);
    setCurrentIndex(0);
    setShowSummary(false);
    if (scroll) {
      activeQuizRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handlePrev = () => {
    setShowSummary(false);
    setCurrentIndex((prev) => (prev - 1 + activeList.length) % activeList.length);
  };

  const handleNext = () => {
    if (currentIndex === activeList.length - 1) {
      setShowSummary(true);
      return;
    }
    setCurrentIndex((prev) => prev + 1);
  };

  const answeredInModule = activeList.filter((q) => quizAnswers[q.id] !== undefined).length;

  return (
    <div className="flex flex-col gap-gutter-lg">
      {/* Page Header */}
      <section className="flex flex-col gap-gutter-xs">
        <div className="flex items-center justify-between gap-gutter-sm">
          <h1 className="font-headline text-headline-lg-mobile text-light-on-surface">
            體驗測試
          </h1>
          <span className="font-mono text-mono-sm text-light-primary tabular-nums">
            24 題實景題庫
          </span>
        </div>
        <p className="font-body text-body-md text-light-on-surface-variant">
          依主題選擇情境測驗，每題皆附關係解析與溝通建議
        </p>
      </section>

      {/* Category Switcher Chips */}
      <section
        aria-label="測驗類型切換"
        className="flex items-center gap-gutter-sm overflow-x-auto no-scrollbar pb-1"
      >
        {CATEGORY_CHIPS.map((chip) => {
          const isSelected = category === chip.id;
          return (
            <button
              key={chip.id}
              type="button"
              onClick={() => switchCategory(chip.id)}
              className={`inline-flex items-center px-gutter-md min-h-[38px] py-1.5 rounded-full font-label text-label-sm shrink-0 whitespace-nowrap transition-colors ${
                isSelected
                  ? 'bg-light-primary text-light-on-primary'
                  : 'bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface-variant hover:bg-light-surface-container-low'
              }`}
            >
              <span>{chip.label}</span>
            </button>
          );
        })}
      </section>

      {/* Desktop 2-Column Split: Active Quiz + Modules */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
        {/* Active Interactive Quiz Card */}
        <section
          ref={activeQuizRef}
          aria-label="進行中的體驗測試"
          className="lg:col-span-7"
        >
          {showSummary ? (
            <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-md flex flex-col gap-gutter-md">
              <header className="flex items-center justify-between">
                <span className="font-label text-label-sm text-light-tertiary">
                  本輪實景測驗完成
                </span>
                <span className="font-mono text-mono-sm text-light-primary tabular-nums">
                  {activeList.length} / {activeList.length}
                </span>
              </header>
              <h2 className="font-headline text-headline-sm text-light-on-surface">
                你們的關係節奏對話卡已生成
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                你已完成「{CATEGORY_CHIPS.find((c) => c.id === category)?.label}」全部情境題（共紀錄 {Math.max(answeredInModule, 1)} 題偏好）。把最讓你在意的兩題截圖或口頭聊五分鐘，就能把潛在摩擦轉化成日常共識。
              </p>
              <div className="p-gutter-md rounded-md bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm text-light-primary">
                  推薦今晚的對話開場
                </span>
                <p className="font-body text-body-md text-light-on-surface">
                  「我剛做完心語的實景測驗，裡面有一題關於『{currentQuestion.question.slice(0, 18)}⋯』讓我很有感，你平常是怎麼想的？」
                </p>
              </div>
              <footer className="pt-gutter-sm border-t border-light-outline-variant flex items-center justify-between gap-gutter-sm">
                <button
                  type="button"
                  onClick={() => {
                    setShowSummary(false);
                    setCurrentIndex(0);
                  }}
                  className="px-gutter-md min-h-[44px] py-2 rounded-full bg-light-surface-container-low text-light-on-surface-variant font-label text-label-lg"
                >
                  重新回顧題目
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const nextCat =
                      category === 'money'
                        ? 'security'
                        : category === 'security'
                        ? 'material'
                        : 'money';
                    switchCategory(nextCat);
                  }}
                  className="px-gutter-lg min-h-[44px] py-2 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors"
                >
                  挑戰下一組主題
                </button>
              </footer>
            </article>
          ) : (
            <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-md flex flex-col gap-gutter-md">
              <header className="flex flex-col gap-gutter-sm">
                <div className="flex items-center justify-between">
                  <span className="font-label text-label-sm text-light-primary">
                    {currentQuestion.catLabel}
                  </span>
                  <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                    {numStr} / {totalStr}
                  </span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-light-surface-container overflow-hidden">
                  <div
                    className="h-full rounded-full bg-light-primary transition-all duration-200"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
                <h2 className="font-headline text-headline-sm text-light-on-surface text-pretty pt-gutter-xs">
                  {currentQuestion.question}
                </h2>
              </header>

              {/* Quiz Options */}
              <div className="flex flex-col gap-gutter-sm" role="radiogroup" aria-label="情境選項">
                {currentQuestion.options.map((optText, idx) => {
                  const isSelected = idx === selectedOpt;
                  return (
                    <button
                      key={idx}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      onClick={() => onSelectAnswer(currentQuestion.id, idx)}
                      className={`w-full text-left p-gutter-md rounded-md flex items-center justify-between gap-gutter-sm transition-colors ${
                        isSelected
                          ? 'bg-light-surface-container-low border border-light-primary text-light-on-surface'
                          : 'bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface-variant hover:bg-light-surface-container-low'
                      }`}
                    >
                      <span className="font-body text-body-md">{optText}</span>
                      <span
                        className={`material-symbols-outlined shrink-0 ${
                          isSelected
                            ? 'material-symbols-filled text-light-primary'
                            : 'text-light-on-surface-variant'
                        }`}
                        aria-hidden="true"
                      >
                        {isSelected ? 'check_circle' : 'radio_button_unchecked'}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Instant Reasonable Answer Explanation */}
              <div className="p-gutter-md rounded-md bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-gutter-xs">
                <div className="flex items-center gap-gutter-xs text-light-tertiary">
                  <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                    lightbulb
                  </span>
                  <span className="font-label text-label-sm">答案解析與節奏建議</span>
                </div>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  {currentQuestion.explanations[selectedOpt]}
                </p>
              </div>

              <footer className="pt-gutter-sm border-t border-light-outline-variant flex items-center justify-between gap-gutter-sm">
                <button
                  type="button"
                  onClick={handlePrev}
                  className="px-gutter-md min-h-[44px] py-2 rounded-full bg-light-surface-container-low text-light-on-surface-variant font-label text-label-lg hover:text-light-on-surface transition-colors whitespace-nowrap"
                >
                  上一題
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex items-center justify-center px-gutter-lg min-h-[44px] py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg transition-colors hover:bg-light-primary-container whitespace-nowrap"
                >
                  {currentIndex === activeList.length - 1 ? '查看本輪小結' : '前往下一題'}
                </button>
              </footer>
            </article>
          )}
        </section>

        {/* Categorized Test Modules */}
        <section className="lg:col-span-5 flex flex-col gap-gutter-md">
          <h2 className="font-headline text-headline-sm text-light-on-surface">
            三大實景測驗專區
          </h2>

          {MODULES.map((mod) => (
            <article
              key={mod.id}
              className={`bg-light-surface-container-lowest border rounded-lg p-gutter-md flex flex-col gap-gutter-sm transition-colors ${
                category === mod.id ? 'border-light-primary/60' : 'border-light-outline-variant'
              }`}
            >
              <header className="flex items-center justify-between gap-gutter-sm">
                <h3 className="font-title text-title-md text-light-on-surface">{mod.title}</h3>
                <span className="font-mono text-mono-sm text-light-primary tabular-nums shrink-0">
                  {mod.countLabel}
                </span>
              </header>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                {mod.description}
              </p>
              <footer className="pt-gutter-sm border-t border-light-outline-variant flex items-center justify-between gap-gutter-sm">
                <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                  {mod.testedLabel}
                </span>
                <button
                  type="button"
                  onClick={() => switchCategory(mod.id, true)}
                  className="px-gutter-md min-h-[40px] py-2 rounded-full bg-light-surface-container-low text-light-primary border border-light-outline-variant font-label text-label-lg hover:bg-light-surface-container transition-colors whitespace-nowrap shrink-0"
                >
                  切換這組測試
                </button>
              </footer>
            </article>
          ))}
        </section>
      </div>
    </div>
  );
};
