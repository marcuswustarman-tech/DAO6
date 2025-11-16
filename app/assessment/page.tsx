'use client';

import { useState } from 'react';
import { DynamicBackground } from '@/components/backgrounds/DynamicBackground';
import { Brain, Target, Zap, Shield, TrendingUp, CheckCircle } from 'lucide-react';
import InterviewModal from '@/components/InterviewModal';

interface Question {
  id: number;
  text: string;
  dimension: string;
  options: { value: number; text: string }[];
}

const AssessmentPage = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [showResults, setShowResults] = useState(false);
  const [showModal, setShowModal] = useState(false);

  const questions: Question[] = [
    {
      id: 1,
      dimension: '风险承受能力',
      text: '当您的交易出现浮动亏损5%时，您的第一反应是什么？',
      options: [
        { value: 4, text: '保持冷静，按照止损计划执行' },
        { value: 3, text: '感到紧张，但仍能理性应对' },
        { value: 2, text: '非常焦虑，考虑立即平仓' },
        { value: 1, text: '恐慌，可能会违反交易计划' },
      ],
    },
    {
      id: 2,
      dimension: '情绪控制能力',
      text: '连续三天交易都出现小额亏损，您会如何应对？',
      options: [
        { value: 4, text: '仔细分析原因，调整策略后继续交易' },
        { value: 3, text: '暂停交易，重新评估系统' },
        { value: 2, text: '感到沮丧，但勉强继续' },
        { value: 1, text: '情绪失控，想要快速回本' },
      ],
    },
    {
      id: 3,
      dimension: '决策能力',
      text: '当市场出现与您预期相反的信号时，您会：',
      options: [
        { value: 4, text: '立即重新评估，必要时调整或平仓' },
        { value: 3, text: '观察一段时间再决定' },
        { value: 2, text: '犹豫不决，难以做出选择' },
        { value: 1, text: '坚持原有想法，不愿承认错误' },
      ],
    },
    {
      id: 4,
      dimension: '纪律性',
      text: '您制定了交易计划，但市场出现"更好"的机会，您会：',
      options: [
        { value: 4, text: '严格遵守计划，不轻易改变' },
        { value: 3, text: '仔细评估后可能会调整' },
        { value: 2, text: '经常因"机会"而偏离计划' },
        { value: 1, text: '完全依赖盘感，不遵守计划' },
      ],
    },
    {
      id: 5,
      dimension: '压力管理',
      text: '在持仓过程中，您能保持多久的专注和耐心？',
      options: [
        { value: 4, text: '能够长时间保持专注，不受干扰' },
        { value: 3, text: '大部分时间可以保持专注' },
        { value: 2, text: '容易分心，需要努力集中注意力' },
        { value: 1, text: '很难保持专注，经常查看账户' },
      ],
    },
    {
      id: 6,
      dimension: '风险承受能力',
      text: '您愿意承受多大程度的资金回撤？',
      options: [
        { value: 4, text: '能够接受系统性的合理回撤(10-15%)' },
        { value: 3, text: '可以接受适度回撤(5-10%)' },
        { value: 2, text: '只能接受小幅回撤(3-5%)' },
        { value: 1, text: '几乎无法承受任何回撤' },
      ],
    },
    {
      id: 7,
      dimension: '情绪控制能力',
      text: '获得一次大额盈利后，您的下一步行动是：',
      options: [
        { value: 4, text: '继续按照系统执行，不受影响' },
        { value: 3, text: '稍感兴奋，但能恢复冷静' },
        { value: 2, text: '变得过度自信，可能放大仓位' },
        { value: 1, text: '完全失去纪律，追求更大盈利' },
      ],
    },
    {
      id: 8,
      dimension: '决策能力',
      text: '面对复杂的市场信息，您更倾向于：',
      options: [
        { value: 4, text: '系统化分析，基于数据做决策' },
        { value: 3, text: '综合考虑多方信息' },
        { value: 2, text: '依赖部分信息和直觉' },
        { value: 1, text: '凭感觉和情绪决策' },
      ],
    },
    {
      id: 9,
      dimension: '纪律性',
      text: '您对每日的交易复盘和记录的态度是：',
      options: [
        { value: 4, text: '每次交易都详细记录和分析' },
        { value: 3, text: '重要交易会记录和复盘' },
        { value: 2, text: '偶尔记录，不够系统' },
        { value: 1, text: '很少或从不记录' },
      ],
    },
    {
      id: 10,
      dimension: '压力管理',
      text: '在高压力的市场环境下，您的表现如何？',
      options: [
        { value: 4, text: '压力下反而更加冷静和专注' },
        { value: 3, text: '能够维持基本的冷静' },
        { value: 2, text: '感到明显压力，表现下降' },
        { value: 1, text: '无法应对高压环境' },
      ],
    },
  ];

  const dimensions = [
    { name: '风险承受能力', icon: Shield, color: 'text-blue-500' },
    { name: '情绪控制能力', icon: Brain, color: 'text-purple-500' },
    { name: '决策能力', icon: Target, color: 'text-green-500' },
    { name: '纪律性', icon: Zap, color: 'text-yellow-500' },
    { name: '压力管理', icon: TrendingUp, color: 'text-pink-500' },
  ];

  const handleAnswer = (value: number) => {
    const newAnswers = [...answers];
    newAnswers[currentQuestion] = value;
    setAnswers(newAnswers);

    if (currentQuestion < questions.length - 1) {
      setTimeout(() => setCurrentQuestion(currentQuestion + 1), 300);
    } else {
      setTimeout(() => setShowResults(true), 300);
    }
  };

  const calculateDimensionScore = (dimension: string) => {
    const dimQuestions = questions.filter((q) => q.dimension === dimension);
    const dimAnswers = dimQuestions.map((q, i) => {
      const qIndex = questions.findIndex((qq) => qq.id === q.id);
      return answers[qIndex] || 0;
    });
    const sum = dimAnswers.reduce((a, b) => a + b, 0);
    return (sum / (dimQuestions.length * 4)) * 100;
  };

  const calculateTotalScore = () => {
    const totalScore = answers.reduce((a, b) => a + b, 0);
    return (totalScore / (questions.length * 4)) * 100;
  };

  if (showResults) {
    const totalScore = calculateTotalScore();
    const passed = totalScore >= 70;

    return (
      <>
        <DynamicBackground type="neural" />
        <main className="min-h-screen pt-32 pb-20">
          <div className="container-custom max-w-4xl">
            <div className="glass p-8 md:p-12 rounded-2xl">
              <div className="text-center mb-12">
                <div
                  className={`w-24 h-24 mx-auto mb-6 rounded-full flex items-center justify-center ${
                    passed
                      ? 'bg-gradient-to-r from-green-500 to-emerald-500'
                      : 'bg-gradient-to-r from-yellow-500 to-orange-500'
                  }`}
                >
                  <CheckCircle className="w-12 h-12" />
                </div>
                <h1 className="text-4xl font-bold mb-4">测评完成</h1>
                <div className="text-6xl font-bold gradient-text mb-4">
                  {totalScore.toFixed(1)}分
                </div>
                <p className="text-xl text-gray-400">
                  {passed
                    ? '您具备成为职业交易员的基本素质'
                    : '建议进一步提升交易心理素质'}
                </p>
              </div>

              <div className="space-y-6 mb-12">
                <h3 className="text-2xl font-bold mb-6">各维度得分</h3>
                {dimensions.map((dim) => {
                  const score = calculateDimensionScore(dim.name);
                  const Icon = dim.icon;
                  return (
                    <div key={dim.name} className="glass-hover p-4 rounded-lg">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <Icon className={`w-6 h-6 ${dim.color}`} />
                          <span className="font-semibold">{dim.name}</span>
                        </div>
                        <span className="text-2xl font-bold">{score.toFixed(0)}%</span>
                      </div>
                      <div className="h-2 bg-dark-lighter rounded-full overflow-hidden">
                        <div
                          className={`h-full bg-gradient-to-r ${
                            score >= 70
                              ? 'from-green-500 to-emerald-500'
                              : score >= 50
                              ? 'from-yellow-500 to-orange-500'
                              : 'from-red-500 to-pink-500'
                          } transition-all duration-500`}
                          style={{ width: `${score}%` }}
                        ></div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="text-center">
                <button
                  onClick={() => setShowModal(true)}
                  className="px-8 py-4 bg-gradient-to-r from-accent-blue to-accent-purple rounded-lg font-semibold text-lg hover:shadow-lg hover:shadow-accent-blue/50 transition-all"
                >
                  {passed ? '预约面试' : '了解更多'}
                </button>
              </div>
            </div>
          </div>
        </main>
        <InterviewModal isOpen={showModal} onClose={() => setShowModal(false)} />
      </>
    );
  }

  const progress = ((currentQuestion + 1) / questions.length) * 100;

  return (
    <>
      <DynamicBackground type="particle" />
      <main className="min-h-screen pt-32 pb-20">
        <div className="container-custom max-w-3xl">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">交易员心理测试</h1>
            <p className="text-xl text-gray-400">
              全面评估您的交易心理素质 · 约5-8分钟
            </p>
          </div>

          {/* Progress */}
          <div className="mb-8">
            <div className="flex justify-between text-sm text-gray-400 mb-2">
              <span>
                问题 {currentQuestion + 1} / {questions.length}
              </span>
              <span>{progress.toFixed(0)}%</span>
            </div>
            <div className="h-2 bg-dark-lighter rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-accent-blue to-accent-purple transition-all duration-300"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
          </div>

          {/* Question */}
          <div className="glass p-8 md:p-12 rounded-2xl">
            <div className="mb-6">
              <div className="inline-block px-4 py-2 bg-accent-blue/20 rounded-lg text-accent-blue text-sm font-semibold mb-4">
                {questions[currentQuestion].dimension}
              </div>
              <h2 className="text-2xl md:text-3xl font-bold">
                {questions[currentQuestion].text}
              </h2>
            </div>

            <div className="space-y-3">
              {questions[currentQuestion].options.map((option, index) => (
                <button
                  key={index}
                  onClick={() => handleAnswer(option.value)}
                  className="w-full text-left p-6 glass-hover rounded-xl transition-all duration-200 group"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 rounded-full border-2 border-gray-600 group-hover:border-accent-blue flex items-center justify-center flex-shrink-0 transition-colors">
                      <span className="text-gray-600 group-hover:text-accent-blue font-semibold">
                        {String.fromCharCode(65 + index)}
                      </span>
                    </div>
                    <span className="text-lg text-gray-300 group-hover:text-white transition-colors">
                      {option.text}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Dimensions Info */}
          <div className="mt-12 grid grid-cols-5 gap-4">
            {dimensions.map((dim) => {
              const Icon = dim.icon;
              return (
                <div
                  key={dim.name}
                  className="glass p-4 rounded-lg text-center"
                  title={dim.name}
                >
                  <Icon className={`w-6 h-6 mx-auto ${dim.color}`} />
                  <div className="text-xs text-gray-400 mt-2">{dim.name.slice(0, 2)}</div>
                </div>
              );
            })}
          </div>
        </div>
      </main>
    </>
  );
};

export default AssessmentPage;
